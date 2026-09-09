#!/usr/bin/env node
/**
 * Monitoramento SEO do EmiteMax.
 * Sem dependências externas: usa as APIs oficiais quando os secrets existem.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const SITE_URL = (process.env.SITE_URL || "https://emitemax.com.br").replace(/\/$/, "");
const SITEMAP_URL = process.env.SITEMAP_URL || `${SITE_URL}/sitemap.xml`;
const DAYS = Math.max(1, Number(process.env.SEO_LOOKBACK_DAYS || 28));
const ua = "EmiteMaxSEOMonitor/1.0 (+https://emitemax.com.br)";

function isoDaysAgo(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}
function escapeMd(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ").trim();
}
function base64url(value) {
  return Buffer.from(value).toString("base64url");
}
async function getText(url, options = {}) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": ua, ...options.headers },
    signal: AbortSignal.timeout(30000),
  });
  return { response, text: await response.text() };
}

async function auditPublicSite() {
  const sitemap = await getText(SITEMAP_URL);
  if (!sitemap.response.ok) {
    throw new Error(`Sitemap respondeu HTTP ${sitemap.response.status}`);
  }

  const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\\/loc>/gi)].map((match) => match[1].trim());
  if (!urls.length) throw new Error("Nenhuma URL foi encontrada no sitemap.");
  const robots = await getText(`${SITE_URL}/robots.txt`);
  const robotsHasSitemap = /sitemap:\\s*https:\\/\\/emitemax\\.com\\.br\\/sitemap\\.xml/i.test(robots.text);

  const pages = await Promise.all(urls.map(async (url) => {
    const startedAt = Date.now();
    try {
      const { response, text } = await getText(url);
      const title = text.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i)?.[1].replace(/\\s+/g, " ").trim() || "";
      const canonical = text.match(/<link[^>]+rel=[\"']canonical[\"'][^>]+href=[\"']([^\"']+)/i)?.[1]
        || text.match(/<link[^>]+href=[\"']([^\"']+)[\"'][^>]+rel=[\"']canonical[\"']/i)?.[1] || "";
      const description = text.match(/<meta[^>]+name=[\"']description[\"'][^>]+content=[\"']([^\"']*)/i)?.[1]
        || text.match(/<meta[^>]+content=[\"']([^\"']*)[\"'][^>]+name=[\"']description/i)?.[1] || "";
      return { url, status: response.status, ms: Date.now() - startedAt, title, canonical, description, error: "" };
    } catch (error) {
      return { url, status: 0, ms: Date.now() - startedAt, title: "", canonical: "", description: "", error: error.message };
    }
  }));

  const errors = pages.filter((page) => page.status !== 200 || !page.title || !page.canonical || !page.description);
  return { urls, pages, errors, robotsStatus: robots.response.status, robotsHasSitemap };
}

function googleAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${header}.${payload}`);
  signer.end();
  return `${header}.${payload}.${signer.sign(serviceAccount.private_key, "base64url")}`;
}
async function googleSearchConsole() {
  if (!process.env.GSC_SERVICE_ACCOUNT_JSON || !process.env.GSC_PROPERTY) {
    return { configured: false, note: "Configure GSC_SERVICE_ACCOUNT_JSON e GSC_PROPERTY para habilitar os dados do Google." };
  }
  const serviceAccount = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON);
  const assertion = googleAccessToken(serviceAccount);
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    signal: AbortSignal.timeout(30000),
  });
  const token = await tokenResponse.json();
  if (!tokenResponse.ok) throw new Error(`Token GSC: ${token.error_description || token.error}`);

  const body = {
    startDate: isoDaysAgo(DAYS),
    endDate: isoDaysAgo(1),
    dimensions: ["page", "query"],
    rowLimit: 100,
  };
  const endpoint = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(process.env.GSC_PROPERTY)}/searchAnalytics/query`;
  const result = await fetch(endpoint, {
    method: "POST",
    headers: { authorization: `Bearer ${token.access_token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  });
  const data = await result.json();
  if (!result.ok) throw new Error(`GSC: ${data.error?.message || result.status}`);
  const rows = data.rows || [];
  return {
    configured: true,
    rows,
    clicks: rows.reduce((sum, row) => sum + (row.clicks || 0), 0),
    impressions: rows.reduce((sum, row) => sum + (row.impressions || 0), 0),
  };
}
async function bingWebmaster() {
  if (!process.env.BING_WEBMASTER_API_KEY) {
    return { configured: false, note: "Configure BING_WEBMASTER_API_KEY para habilitar os dados do Bing." };
  }
  const endpoint = new URL("https://ssl.bing.com/webmaster/api.svc/json/GetQueryStats");
  endpoint.searchParams.set("siteUrl", SITE_URL);
  endpoint.searchParams.set("apikey", process.env.BING_WEBMASTER_API_KEY);
  const { response, text } = await getText(endpoint);
  if (!response.ok) throw new Error(`Bing Webmaster: HTTP ${response.status}`);
  const data = JSON.parse(text);
  return { configured: true, data };
}
function gscSection(gsc) {
  if (!gsc.configured) return `## Google Search Console\n\n${gsc.note}\n`;
  const ctr = gsc.impressions ? ((gsc.clicks / gsc.impressions) * 100).toFixed(2) : "0.00";
  const rows = [...gsc.rows].sort((a, b) => (b.impressions || 0) - (a.impressions || 0)).slice(0, 20);
  const table = rows.length ? rows.map((row) => `| ${escapeMd(row.keys?.[1])} | ${escapeMd(row.keys?.[0])} | ${row.clicks || 0} | ${row.impressions || 0} | ${((row.ctr || 0) * 100).toFixed(2)}% | ${Number(row.position || 0).toFixed(1)} |`).join("\n") : "| Sem dados | - | 0 | 0 | 0% | 0 |";
  return `## Google Search Console — últimos ${DAYS} dias\n\nCliques: **${gsc.clicks}** · Impressões: **${gsc.impressions}** · CTR: **${ctr}%**\n\n| Consulta | Página | Cliques | Impressões | CTR | Posição média |\n| --- | --- | ---: | ---: | ---: | ---: |\n${table}\n`;
}
async function main() {
  const generatedAt = new Date().toISOString();
  const [publicAudit, google, bing] = await Promise.allSettled([auditPublicSite(), googleSearchConsole(), bingWebmaster()]);
  const publicData = publicAudit.status === "fulfilled" ? publicAudit.value : null;
  const googleData = google.status === "fulfilled" ? google.value : { configured: false, note: `Erro na integração: ${google.reason.message}` };
  const bingData = bing.status === "fulfilled" ? bing.value : { configured: false, note: `Erro na integração: ${bing.reason.message}` };

  const lines = [
    "# Relatório de monitoramento SEO — EmiteMax",
    "",
    `Gerado em: ${generatedAt}`,
    `Período de desempenho: últimos ${DAYS} dias.`,
    "",
    "## Auditoria técnica pública",
    "",
  ];
  if (!publicData) {
    lines.push(`Falha ao auditar o site: ${publicAudit.reason.message}`);
  } else {
    lines.push(`Sitemap: ${SITEMAP_URL} · URLs encontradas: **${publicData.urls.length}** · Páginas com alerta: **${publicData.errors.length}**.`);
    lines.push(`Robots.txt: HTTP ${publicData.robotsStatus} · referência ao sitemap: **${publicData.robotsHasSitemap ? "sim" : "não"}**.`, "");
    lines.push("| URL | HTTP | Tempo | Title | Canonical | Description |", "| --- | ---: | ---: | --- | --- | --- |");
    for (const page of publicData.pages) {
      lines.push(`| ${page.url} | ${page.status || "ERRO"} | ${page.ms} ms | ${page.title ? "OK" : "ausente"} | ${page.canonical ? "OK" : "ausente"} | ${page.description ? "OK" : "ausente"} |`);
      if (page.error) lines.push(`> Erro em ${page.url}: ${page.error}`);
    }
  }
  lines.push("", gscSection(googleData), "## Bing Webmaster", "", bingData.configured ? "Integração concluída. A resposta bruta foi registrada no artefato JSON." : bingData.note, "");
  const report = lines.join("\n");
  fs.mkdirSync("reports", { recursive: true });
  fs.writeFileSync(path.join("reports", "seo-performance.md"), report);
  fs.writeFileSync(path.join("reports", "seo-performance.json"), JSON.stringify({
    generatedAt, siteUrl: SITE_URL, publicAudit: publicData, google: googleData, bing: bingData,
  }, null, 2));
  console.log(report);
  if (!publicData || (publicData && publicData.errors.length)) process.exitCode = 1;
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
