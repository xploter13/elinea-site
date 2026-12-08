<script setup lang="ts">
import EcosystemHero from '~/components/home/EcosystemHero.vue'
import EcosystemBenefitsSection from '~/components/home/EcosystemBenefitsSection.vue'
import EcosystemSolutionsSection from '~/components/home/EcosystemSolutionsSection.vue'
import HomeEcosystemOverview from '~/components/home/HomeEcosystemOverview.vue'
import EcosystemTrustSection from '~/components/home/EcosystemTrustSection.vue'
import EcosystemVisionSection from '~/components/home/EcosystemVisionSection.vue'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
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
  <InstitutionalShell class="home-page">
    <EcosystemHero />
    <div class="home-overview">
      <HomeEcosystemOverview />
      <EcosystemSolutionsSection />
      <EcosystemBenefitsSection />
      <EcosystemTrustSection />
      <EcosystemVisionSection />
    </div>
    <section class="chapter final-cta" aria-labelledby="explorar-produtos">
      <div class="site-container final-cta__inner">
        <h2 id="explorar-produtos" class="site-title">Encontre a solução para sua empresa.</h2>
        <div>
          <MarketingButton variant="primary" href="/solucoes">
            Explorar produtos
            <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
          </MarketingButton>
          <NuxtLink to="/contato">Falar com a Elínea</NuxtLink>
        </div>
      </div>
    </section>
  </InstitutionalShell>
</template>

<style scoped>
.home-page :deep(.premium-header.is-light) {
  background: var(--paper);
}

.home-overview :deep(.home-section) {
  padding-block: clamp(3.75rem, 6vw, 6rem);
}

.home-overview :deep(.home-section__container) {
  max-width: 1220px;
}

.home-overview :deep(.home-section__label) {
  color: var(--home-section-label, #076947);
  margin-bottom: .85rem;
  font-size: .875rem;
  font-weight: 600;
  line-height: 1.4;
}

.home-overview :deep(.home-section__title) {
  font-size: var(--home-section-title-size, clamp(2rem, 3.65vw, 3.75rem));
  font-weight: 700;
  line-height: 1.07;
  letter-spacing: -.04em;
  text-wrap: balance;
}

.home-overview :deep(#produtos) {
  padding-top: 0;
}

.final-cta {
  min-height: auto;
}

.final-cta .site-title {
  max-width: 16ch;
  margin-inline: auto;
  font-size: clamp(2.8rem, 7vw, 6.5rem);
}
</style>
