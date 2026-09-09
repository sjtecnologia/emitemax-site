# Monitoramento SEO automatizado

O robô executa toda segunda-feira às 07:15 no horário de Brasília (10:15 UTC) e também pode ser iniciado manualmente em **Actions → Monitoramento SEO → Run workflow**.

## O que ele analisa

- disponibilidade de cada URL declarada no sitemap;
- tempo de resposta, título, canonical e meta description;
- presença de `robots.txt` e da referência ao sitemap;
- consultas, páginas, cliques, impressões, CTR e posição média do Google Search Console;
- dados do Bing Webmaster quando a integração estiver configurada.

O relatório fica em **Actions → execução → Summary** e também em **Artifacts**, por 90 dias. Não altera o site, não solicita indexação e não muda conteúdo automaticamente.

## Secrets necessários

A auditoria técnica funciona sem segredo. Para ativar os dados dos buscadores, configure em **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Valor |
| --- | --- |
| `GSC_PROPERTY` | `sc-domain:emitemax.com.br` (ou a propriedade de URL exata já verificada no Search Console). |
| `GSC_SERVICE_ACCOUNT_JSON` | Conteúdo integral, em JSON, da chave de uma Service Account do Google Cloud. |
| `BING_WEBMASTER_API_KEY` | Chave de API do Bing Webmaster Tools. Opcional. |

## Google Search Console

1. Crie uma Service Account no projeto do Google Cloud e gere uma chave JSON.
2. No Search Console, abra **Configurações → Usuários e permissões** da propriedade e adicione o e-mail da Service Account com permissão de leitura.
3. Habilite a **Google Search Console API** no mesmo projeto do Google Cloud.
4. Cadastre os dois secrets do Google acima.

Sem a permissão da Service Account na propriedade, o relatório exibirá a mensagem de erro da API; isso é esperado e não significa falha do site.

## Bing Webmaster Tools

1. Adicione e verifique `https://emitemax.com.br/` no Bing Webmaster Tools.
2. Gere uma chave em **Settings → API Access**.
3. Salve-a como `BING_WEBMASTER_API_KEY`.

## Execução local

```bash
node scripts/seo-performance-report.cjs
```

Para consultar o Google localmente, exporte as mesmas variáveis de ambiente, sem gravá-las em arquivos rastreados pelo Git.
