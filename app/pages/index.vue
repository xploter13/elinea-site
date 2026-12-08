<script setup lang="ts">
import EcosystemHero from '~/components/home/EcosystemHero.vue'
import EcosystemSolutionsSection from '~/components/home/EcosystemSolutionsSection.vue'
import EcosystemSection from '~/components/home/EcosystemSection.vue'
import heroPhoto from '~/assets/images/elinea-hero-documental.webp'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl } } = useRuntimeConfig()
const title = 'Elínea | Soluções digitais para o seu negócio'
const description = 'Conheça o ecossistema Elínea: soluções digitais para vender, organizar sua operação e acompanhar o crescimento do seu negócio.'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogImage: sitePageUrl(siteUrl, heroPhoto) })
</script>

<template>
  <div class="page-shell">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader />
    <main id="conteudo">
      <EcosystemHero />
      <EcosystemSolutionsSection />
      <EcosystemSection variant="ecosystem" />
      <section class="chapter final-cta">
        <div class="site-container final-cta__inner reveal-copy">
          <p class="site-label">Pronto para o próximo movimento?</p>
          <h2 class="site-title">Comece pelo que<br>o seu negócio<br>precisa agora.</h2>
          <p>Conheça o E-commerce, acompanhe a evolução da AI e conecte seus próximos passos ao ecossistema Elínea.</p>
          <div>
            <MarketingButton variant="primary" href="/e-commerce">Conhecer o E-commerce
              <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
            </MarketingButton>
            <a href="mailto:contato@elinea.com.br">Falar com a Elínea</a>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
