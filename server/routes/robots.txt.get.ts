import { sitePageUrl } from '../../app/data/siteRoutes'
import { defineEventHandler, setHeader } from 'h3'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\nSitemap: ${sitePageUrl(siteUrl, '/sitemap.xml')}\n`
})
