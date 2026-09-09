import type { MetadataRoute } from 'next'

const SITE_URL = 'https://emitemax.com.br'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/recursos/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/precos/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/nfse-nacional/`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sobre/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contato/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/cadastro/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/termos/`,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacidade/`,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    { url: `${SITE_URL}/emissor-nfe/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/emissor-nfce/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/emissor-nota-fiscal-mei/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/sistema-para-comercio-varejista/`, changeFrequency: 'monthly', priority: 0.9 },
  ]
}
