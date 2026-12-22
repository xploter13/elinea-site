<script setup lang="ts">
import faviconUrl from '~/assets/images/favicon.png'
import { indexablePaths, sitePageUrl } from '~/data/siteRoutes'

const route = useRoute()
const { public: { siteUrl } } = useRuntimeConfig()
const canonical = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  return indexablePaths.includes(path) ? sitePageUrl(siteUrl, path) : undefined
})

useHead(() => ({
  link: [
    { rel: 'icon', type: 'image/png', href: faviconUrl },
    { rel: 'apple-touch-icon', href: faviconUrl },
    ...(canonical.value ? [{ rel: 'canonical' as const, href: canonical.value }] : []),
  ],
}))
useSeoMeta({ ogSiteName: 'Elínea', ogType: 'website', ogLocale: 'pt_BR', ogUrl: () => canonical.value })
</script>

<template><NuxtPage /><SiteWhatsAppButton /><SiteCookieConsent /></template>
