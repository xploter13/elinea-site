<script setup lang="ts">
import productPhoto from '~/assets/images/elinea-inst-solucoes-ecommerce.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl, hubUrl } } = useRuntimeConfig()
const title = 'Soluções | Elínea'
const description = 'Conheça os módulos do ecossistema Elínea: Elínea E-commerce como primeiro módulo ativo, Elínea Hub na base e Elínea AI em desenvolvimento.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, productPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const ecommercePillars = [
  {
    title: 'Identidade própria',
    description: 'Vitrine estruturada para operar sob a marca da empresa, sem interferência visual de terceiros.',
  },
  {
    title: 'Catálogo e estoque',
    description: 'Gestão organizada de variações, preços e disponibilidade em um ambiente dedicado.',
  },
  {
    title: 'Pedidos e pagamentos',
    description: 'Fluxo de vendas acompanhado da confirmação à expedição sem fragmentar a rotina.',
  },
  {
    title: 'Implantação flexível',
    description: 'Entrada com autonomia da equipe ou com acompanhamento de especialista na preparação inicial.',
  },
]
</script>

<template>
  <InstitutionalShell class="solutions-page">
    <div ref="pageRoot" class="editorial-page">
      <header class="editorial-hero editorial-hero--light">
        <div class="site-container editorial-container editorial-hero__grid">
          <h1 class="editorial-display" data-editorial-reveal>
            Módulos para a estrutura da sua empresa.
          </h1>
          <p class="editorial-hero__lead" data-editorial-reveal data-editorial-delay="0.06">
            A Elínea organiza suas soluções em módulos independentes. Hoje, o Elínea E-commerce é o módulo ativo para contratação, sustentado pela base comum do ecossistema.
          </p>
        </div>
      </header>

      <section class="editorial-section solutions-flagship" aria-labelledby="ecommerce-titulo">
        <div class="site-container editorial-container">
          <div class="solutions-flagship__top">
            <div class="solutions-flagship__copy" data-editorial-reveal>
              <h2 id="ecommerce-titulo" class="editorial-heading">Elínea E-commerce</h2>
              <p class="solutions-flagship__status">Primeiro módulo disponível para contratação</p>
              <p class="solutions-flagship__text">
                Módulo dedicado à operação de vendas online. Reúne vitrine própria, gestão de catálogo, estoque, pedidos e pagamentos em um ambiente independente.
              </p>
              <div class="solutions-flagship__action">
                <MarketingButton variant="primary" href="/e-commerce">
                  Conhecer o E-commerce
                  <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
                </MarketingButton>
              </div>
            </div>

            <figure class="solutions-flagship__media" data-editorial-parallax>
              <img
                class="solutions-flagship__photo"
                :src="productPhoto"
                alt="Fundadora de marca de roupas dobrando peças de linho sobre o balcão ao lado do notebook"
                width="1200"
                height="896"
                fetchpriority="high"
              >
            </figure>
          </div>

          <ul class="solutions-pillars" role="list" data-editorial-stagger>
            <li v-for="item in ecommercePillars" :key="item.title" class="solutions-pillars__item">
              <span class="solutions-pillars__rule" aria-hidden="true" data-editorial-rule />
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </li>
          </ul>
        </div>
      </section>

      <section class="editorial-section solutions-ecosystem" aria-labelledby="base-e-evolucao">
        <div class="site-container editorial-container">
          <div class="solutions-ecosystem__header">
            <h2 id="base-e-evolucao" class="editorial-heading" data-editorial-reveal>
              Estrutura compartilhada e evolução modular.
            </h2>
            <p class="editorial-body" data-editorial-reveal data-editorial-delay="0.06">
              Cada módulo mantém sua operação independente, apoiado por uma fundação comum que centraliza acessos e prepara novas frentes da empresa.
            </p>
          </div>

          <span class="editorial-divider" aria-hidden="true" data-editorial-rule />

          <div class="solutions-ecosystem__grid" data-editorial-stagger>
            <article class="solutions-ecosystem__col">
              <div class="solutions-ecosystem__head">
                <h3>Elínea Hub</h3>
                <p class="solutions-status solutions-status--active">Base para empresas ativas</p>
              </div>
              <p class="editorial-body">
                Camada estrutural que reúne os módulos vinculados à empresa e organiza os acessos da equipe conforme as permissões de cada perfil.
              </p>
              <MarketingTextButton
                v-if="hubUrl"
                class="editorial-link"
                :href="hubUrl"
              >
                Acessar a área do cliente
              </MarketingTextButton>
              <MarketingTextButton
                v-else
                class="editorial-link"
                href="/ecossistema"
              >
                Entender como o ecossistema funciona
              </MarketingTextButton>
            </article>

            <article class="solutions-ecosystem__col solutions-ecosystem__col--second">
              <div class="solutions-ecosystem__head">
                <h3>Elínea AI</h3>
                <p class="solutions-status">Em desenvolvimento</p>
              </div>
              <p class="editorial-body">
                Próximo módulo em construção para apoiar equipes comerciais na pesquisa de empresas, qualificação de oportunidades e preparo de abordagens com revisão humana.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="editorial-section solutions-closing" aria-labelledby="duvidas-solucoes">
        <div class="site-container editorial-container solutions-closing__layout">
          <div data-editorial-reveal>
            <h2 id="duvidas-solucoes" class="editorial-heading">
              Quer avaliar como o ecossistema atende à sua empresa?
            </h2>
            <p class="solutions-closing__text">
              Nossa equipe conversa diretamente sobre o momento da sua operação, o módulo disponível hoje e o formato de implantação mais adequado.
            </p>
          </div>
          <div class="solutions-closing__action" data-editorial-reveal data-editorial-delay="0.08">
            <MarketingTextButton class="editorial-link" href="/contato">
              Falar com a Elínea
            </MarketingTextButton>
          </div>
        </div>
      </section>
    </div>
  </InstitutionalShell>
</template>

<style scoped>
.solutions-page :deep(.premium-header.is-light) {
  background: var(--paper);
}

.editorial-page {
  --page-type-heading: clamp(2rem, 3.65vw, 3.35rem);
  --page-type-body: 1.0625rem;
  --page-type-sm: 0.875rem;
}

.editorial-container {
  max-width: 1280px;
}

.editorial-section {
  padding-block: clamp(4.5rem, 8vw, 7.5rem);
}

.editorial-display {
  max-width: 14ch;
  color: var(--ink);
  font-size: clamp(2.625rem, 5.8vw, 5.25rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.editorial-heading {
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.editorial-body {
  max-width: 46ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.editorial-link {
  font-size: var(--page-type-sm);
}

.editorial-divider {
  display: block;
  width: 100%;
  height: 1px;
  margin-top: clamp(2.5rem, 4.5vw, 4rem);
  background: var(--line);
}

.editorial-hero--light {
  padding-block: clamp(7.5rem, 12vw, 10.5rem) clamp(3rem, 5.5vw, 4.75rem);
  background: var(--paper);
}

.editorial-hero__grid {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.editorial-hero__lead {
  max-width: 42ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.solutions-flagship {
  --elinea-marketing-text-button-icon: var(--green-bright);
  --elinea-marketing-text-button-focus: var(--green-bright);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.solutions-flagship__top {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;
}

.solutions-flagship__copy {
  min-width: 0;
}

.solutions-flagship__copy .editorial-heading {
  color: var(--white);
}

.solutions-flagship__status {
  margin-top: 0.7rem;
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.4;
}

.solutions-flagship__text {
  max-width: 42ch;
  margin-top: 1.35rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.solutions-flagship__action {
  margin-top: 2rem;
}

.solutions-flagship__media {
  position: relative;
  margin: 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #14221f;
}

.solutions-flagship__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 48% 24%;
  will-change: transform;
}

.solutions-pillars {
  display: grid;
  gap: clamp(1.75rem, 3vw, 2.75rem);
  margin: clamp(3rem, 5.5vw, 5rem) 0 0;
  padding: 0;
  list-style: none;
}

.solutions-pillars__item {
  display: grid;
  align-content: start;
  gap: 0.55rem;
}

.solutions-pillars__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.65rem;
  background: rgba(255, 255, 255, 0.16);
}

.solutions-pillars__item h3 {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.solutions-pillars__item p {
  color: rgba(255, 255, 255, 0.72);
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.solutions-ecosystem {
  background: var(--paper);
}

.solutions-ecosystem__header {
  display: grid;
  gap: 1.25rem 3rem;
  align-items: end;
}

.solutions-ecosystem__header .editorial-heading {
  max-width: 15ch;
}

.solutions-ecosystem__grid {
  display: grid;
  gap: clamp(2rem, 4vw, 3.5rem);
  padding-top: clamp(2rem, 3.5vw, 3rem);
}

.solutions-ecosystem__col {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 0.9rem;
}

.solutions-ecosystem__col--second {
  padding-top: clamp(2rem, 3.5vw, 2.5rem);
  border-top: 1px solid var(--line);
}

.solutions-ecosystem__head {
  display: grid;
  gap: 0.25rem;
}

.solutions-ecosystem__head h3 {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.solutions-status {
  color: var(--muted);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.4;
}

.solutions-status--active {
  color: #076947;
  font-weight: 600;
}

.solutions-closing {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.solutions-closing__layout {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.solutions-closing__layout .editorial-heading {
  max-width: 18ch;
}

.solutions-closing__text {
  max-width: 48ch;
  margin-top: 1rem;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

@media (min-width: 768px) {
  .solutions-pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .editorial-hero__grid {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  }

  .solutions-ecosystem__header {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }

  .solutions-ecosystem__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
  }

  .solutions-ecosystem__col:first-child {
    padding-right: clamp(2.5rem, 5vw, 5rem);
  }

  .solutions-ecosystem__col--second {
    padding-top: 0;
    padding-left: clamp(2.5rem, 5vw, 5rem);
    border-top: 0;
    border-left: 1px solid var(--line);
  }

  .solutions-closing__layout {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

@media (min-width: 1080px) {
  .solutions-flagship__top {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(3rem, 5.5vw, 6rem);
  }

  .solutions-flagship__media {
    aspect-ratio: 4 / 3;
  }

  .solutions-pillars {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
