import { indexablePaths, sitePageUrl } from '../../app/data/siteRoutes'
import { defineEventHandler, setHeader } from 'h3'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  const urls = indexablePaths.map(path => `  <url><loc>${sitePageUrl(siteUrl, path)}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n')
})
