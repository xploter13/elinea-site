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
const title = 'Elínea | Ecossistema de módulos digitais para empresas'
const description = 'Conheça o ecossistema Elínea: módulos digitais independentes sobre uma base estruturada para acompanhar o crescimento da sua empresa.'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogImage: sitePageUrl(siteUrl, heroPhoto) })

const homeBody = ref<HTMLElement | null>(null)
useHomeEditorialMotion(homeBody)
</script>

<template>
  <InstitutionalShell class="home-page">
    <EcosystemHero />
    <div ref="homeBody" class="home-overview">
      <HomeEcosystemOverview />
      <EcosystemSolutionsSection />
      <EcosystemBenefitsSection />
      <EcosystemTrustSection />
      <EcosystemVisionSection />

      <section class="home-section home-closing" aria-labelledby="explorar-produtos">
        <div class="site-container home-section__container home-closing__layout">
          <div class="home-closing__primary" data-editorial-reveal>
            <h2 id="explorar-produtos" class="home-section__title">
              Conheça os módulos do ecossistema.
            </h2>
            <div class="home-closing__action">
              <MarketingButton variant="primary" href="/solucoes">
                Explorar soluções
                <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
              </MarketingButton>
            </div>
          </div>

          <div class="home-closing__attribution" data-editorial-reveal data-editorial-delay="0.08">
            <h3 id="assinatura-elinea" class="home-closing__attribution-title">
              Desenvolvido pela Gênios Mídia
            </h3>
            <p class="home-closing__attribution-text">
              A Elínea estrutura módulos independentes para que cada empresa adote tecnologia por etapas, com continuidade técnica e base unificada.
            </p>
          </div>
        </div>
      </section>
    </div>
  </InstitutionalShell>
</template>

<style scoped>
.home-page :deep(.premium-header.is-light) {
  background: var(--paper);
}

.home-overview {
  --home-type-heading: clamp(2.125rem, 3.85vw, 3.5rem);
  --home-type-body: 1.0625rem;
  --home-type-sm: 0.875rem;
}

.home-overview :deep(.home-section) {
  padding-block: clamp(4.5rem, 8vw, 7.5rem);
}

.home-overview :deep(.home-section__container) {
  max-width: 1280px;
}

.home-overview :deep(.home-section__title) {
  font-size: var(--home-type-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.home-overview :deep(.home-section__body) {
  color: var(--muted);
  font-size: var(--home-type-body);
  line-height: 1.62;
}

.home-closing {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.home-closing__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: end;
}

.home-closing__primary .home-section__title {
  max-width: 15ch;
}

.home-closing__action {
  margin-top: clamp(1.75rem, 3vw, 2.5rem);
}

.home-closing__attribution {
  padding-top: 1.75rem;
  border-top: 1px solid var(--line);
}

.home-closing__attribution-title {
  color: var(--ink);
  font-size: var(--home-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.home-closing__attribution-text {
  max-width: 42ch;
  margin-top: 0.65rem;
  color: #4e5d57;
  font-size: var(--home-type-body);
  line-height: 1.62;
  text-wrap: pretty;
}

@media (min-width: 960px) {
  .home-closing__layout {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    gap: clamp(3rem, 6vw, 6.5rem);
  }

  .home-closing__attribution {
    padding-top: 0;
    padding-left: clamp(2rem, 4vw, 3.5rem);
    border-top: 0;
    border-left: 1px solid var(--line);
  }
}
</style>
