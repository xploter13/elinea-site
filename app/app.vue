<script setup lang="ts">
import faviconUrl from '~/assets/images/favicon.png'
import { indexablePaths, sitePageUrl } from '~/data/siteRoutes'

const route = useRoute()
const { public: { siteUrl, facebookUrl, instagramUrl } } = useRuntimeConfig()
const canonical = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  return indexablePaths.includes(path) ? sitePageUrl(siteUrl, path) : undefined
})

const logoUrl = sitePageUrl(siteUrl, '/images/logo-elinea.png')
const organizationSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Elínea',
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: logoUrl,
    width: 199,
    height: 200,
  },
  sameAs: [facebookUrl, instagramUrl].filter(Boolean),
})

useHead(() => ({
  link: [
    { rel: 'icon', type: 'image/png', href: faviconUrl },
    { rel: 'apple-touch-icon', href: faviconUrl },
    ...(canonical.value ? [{ rel: 'canonical' as const, href: canonical.value }] : []),
  ],
  script: [
    { key: 'ld-organization', type: 'application/ld+json', innerHTML: organizationSchema },
  ],
}))
useSeoMeta({ ogSiteName: 'Elínea', ogType: 'website', ogLocale: 'pt_BR', ogUrl: () => canonical.value, ogImage: logoUrl })
</script>

<template><NuxtPage /><SiteWhatsAppButton /><SiteCookieConsent /></template>
