import tailwindcss from '@tailwindcss/vite'
import { createResolver, useNuxt } from '@nuxt/kit'
import { indexablePaths, siteRedirects } from './app/data/siteRoutes'

const runtimeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
const apiBase = runtimeEnv?.NUXT_PUBLIC_API_BASE || (runtimeEnv?.NODE_ENV === 'development' ? 'http://127.0.0.1:8000/api/v1' : 'https://api.elinea.com.br/api/v1')
const coreApiBase = runtimeEnv?.NUXT_PUBLIC_CORE_API_BASE || ''
const billingApiBase = runtimeEnv?.NUXT_PUBLIC_BILLING_API_BASE || ''
const siteUrl = new URL(runtimeEnv?.NUXT_PUBLIC_SITE_URL || 'https://elinea.com.br').origin
const hubUrl = runtimeEnv?.NUXT_PUBLIC_HUB_URL || ''
const facebookUrl = runtimeEnv?.NUXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/genios.midia/'
const instagramUrl = runtimeEnv?.NUXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/genios.midia/'
const { resolve } = createResolver(import.meta.url)
const localPackages = {
  '@elinea/ui/marketing': resolve('../elinea-ui/src/marketing.ts'),
  '@elinea/ui': resolve('../elinea-ui/src/index.ts'),
  '@elinea/sdk/ecommerce/contracts': resolve('../elinea-sdk/src/ecommerce/contracts'),
  '@elinea/sdk/ecommerce': resolve('../elinea-sdk/src/ecommerce.ts'),
  '@elinea/sdk/billing': resolve('../elinea-sdk/src/billing.ts'),
  '@elinea/sdk/core': resolve('../elinea-sdk/src/core.ts'),
  '@elinea/sdk': resolve('../elinea-sdk/src/index.ts'),
}

export default defineNuxtConfig({
  compatibilityDate: '2026-06-10',
  devtools: { enabled: false },
  hooks: {
    'build:before': () => {
      if (useNuxt().options._prepare) return
      const apiUrl = new URL(apiBase)
      const loopback = /^(localhost|.*\.localhost|127\..*|0\.0\.0\.0|\[::1\])$/i.test(apiUrl.hostname)
      if (runtimeEnv?.NODE_ENV === 'production' && (apiUrl.protocol !== 'https:' || loopback)) {
        throw new Error('A API de produção deve usar HTTPS e um endereço público.')
      }
      if (runtimeEnv?.NODE_ENV === 'production' && coreApiBase && new URL(coreApiBase).protocol !== 'https:') {
        throw new Error('A API Core no site de produção deve usar HTTPS.')
      }
      if (runtimeEnv?.NODE_ENV === 'production' && billingApiBase && new URL(billingApiBase).protocol !== 'https:') {
        throw new Error('A API Billing no site de produção deve usar HTTPS.')
      }
      if (hubUrl) {
        const hub = new URL(hubUrl)
        if (hub.username || hub.password || !['http:', 'https:'].includes(hub.protocol)
          || (runtimeEnv?.NODE_ENV === 'production' && hub.protocol !== 'https:')) {
          throw new Error('Configure um endereço público válido para o Hub.')
        }
      }
    },
  },
  alias: localPackages,
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    server: { fs: { allow: [resolve('..')] } },
  },
  runtimeConfig: { public: {
    apiBase, facebookUrl, instagramUrl,
    coreApiBase, billingApiBase, siteUrl, hubUrl,
    privacy: {
      companyName: '', cnpj: '', address: '',
      contactEmail: 'contato@elinea.com.br', officerName: '',
      cpfPurpose: '', providers: '', retention: '', internationalTransfers: '',
    },
  } },
  routeRules: {
    ...Object.fromEntries(Object.entries(siteRedirects).flatMap(([from, to]) =>
      [from, from + '/'].map(path => [path, { redirect: { to, statusCode: 301 }, prerender: false }]),
    )),
    '/apresentacao': { prerender: false },
    '/apresentacao-assets/**': { prerender: false },
  },
  app: { head: { htmlAttrs: { lang: 'pt-BR' }, title: 'Elínea | Plataforma digital para o seu negócio', meta: [
    { name: 'description', content: 'Conheça a Elínea E-commerce e a Elínea AI, soluções da Gênios Mídia.' },
    { name: 'theme-color', content: '#079455' },
    { name: 'referrer', content: 'strict-origin-when-cross-origin' },
  ] } },
  nitro: {
    preset: 'static',
    serverAssets: [{ baseName: 'presentation', dir: resolve('docs/assets/apresentacao') }],
    prerender: { routes: [...indexablePaths, '/e-commerce/contratar-loja', '/compra-concluida', '/sitemap.xml', '/robots.txt'] },
  },
  typescript: {
    strict: true,
    typeCheck: true,
    tsConfig: {
      compilerOptions: {
        paths: Object.fromEntries(Object.entries(localPackages).flatMap(([name, path]) => [
          [name, [path]],
          ...(name.endsWith('/contracts') ? [[`${name}/*`, [`${path}/*`]]] : []),
        ])),
      },
    },
  },
})
