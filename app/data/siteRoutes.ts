import { footerPages, footerPagePath } from './footerPages.ts'

const commercePages = ['/plataforma', '/recursos', '/precos', '/contratar-loja']
const detailRedirects = footerPages.map(page => [`/${page.section}/${page.slug}`, footerPagePath(page)] as const)

export const siteRedirects: Readonly<Record<string, string>> = Object.fromEntries([
  ...commercePages.map(path => [path, `/e-commerce${path}`] as const),
  ...detailRedirects,
])

export const indexablePaths = [
  '/', '/e-commerce', '/e-commerce/plataforma', '/e-commerce/recursos', '/e-commerce/precos',
  '/ecossistema', '/solucoes', '/sobre', '/contato', '/elinea-ai', '/documentacao', '/termos', '/privacidade', '/cookies',
  ...footerPages.map(footerPagePath),
]

export function sitePageUrl(origin: string, path: string): string {
  return new URL(path, origin).href
}
