<script setup lang="ts">
import heroPhoto from '~/assets/images/elinea-hero-documental.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl, hubUrl } } = useRuntimeConfig()
const title = 'Nosso ecossistema | Elínea'
const description = 'A Elínea é um ecossistema modular desenvolvido para que empresas adotem cada frente digital no seu ritmo, sobre uma base compartilhada.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, heroPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const layers = [
  {
    role: 'Base compartilhada',
    name: 'Elínea Hub',
    status: 'Área do cliente',
    active: true,
    summary: 'Centraliza empresas vinculadas, acessos aos módulos contratados e permissões de cada perfil da equipe.',
  },
  {
    role: 'Módulo de vendas',
    name: 'Elínea E-commerce',
    status: 'Módulo ativo',
    active: true,
    summary: 'Primeiro módulo disponível do ecossistema, dedicado a vitrine própria, catálogo, estoque, pedidos e pagamentos.',
  },
  {
    role: 'Próximo módulo',
    name: 'Elínea AI',
    status: 'Em desenvolvimento',
    active: false,
    summary: 'Frente em construção para apoiar pesquisa de empresas, qualificação de oportunidades e prospecção comercial com revisão humana.',
  },
]

const architectureStack = [
  {
    tier: 'Camada 03',
    name: 'Integrações opcionais',
    status: 'Ativação por demanda',
    active: false,
    detail: 'Conexões entre módulos habilitadas apenas quando geram ganho operacional concreto.',
  },
  {
    tier: 'Camada 02',
    name: 'Módulos independentes',
    status: 'E-commerce ativo · AI em desenvolvimento',
    active: true,
    detail: 'Cada módulo opera com dados, regras e rotinas próprias, sem depender de pacotes fechados.',
  },
  {
    tier: 'Camada 01',
    name: 'Fundação e governança',
    status: 'Elínea Hub',
    active: true,
    detail: 'Identidade por empresa, gestão centralizada de usuários e continuidade técnica mantida pela Gênios Mídia.',
  },
]

const principles = [
  {
    title: 'Sem pacotes obrigatórios',
    description: 'Sua empresa contrata apenas o módulo que faz sentido hoje, sem arcar com estruturas ociosas.',
  },
  {
    title: 'Autonomia de dados por módulo',
    description: 'Cada módulo mantém suas próprias regras e informações, preservando a previsibilidade de cada rotina.',
  },
]
</script>

<template>
  <InstitutionalShell dark-hero class="ecosystem-page">
    <div ref="pageRoot" class="editorial-page">
      <header class="eco-opening">
        <div class="site-container editorial-container">
          <div class="eco-opening__head">
            <h1 class="eco-opening__title" data-editorial-reveal>
              Módulos independentes. Uma base estruturada.
            </h1>
            <p class="eco-opening__lead" data-editorial-reveal data-editorial-delay="0.06">
              A Elínea é um ecossistema modular desenvolvido para que empresas adotem cada frente digital no seu ritmo e conectem módulos apenas quando a operação pedir.
            </p>
          </div>

          <div class="eco-layers" data-editorial-stagger>
            <article v-for="layer in layers" :key="layer.name" class="eco-layer">
              <span class="eco-layer__rule" aria-hidden="true" data-editorial-rule />
              <h2 class="eco-layer__name">{{ layer.name }}</h2>
              <div class="eco-layer__meta">
                <p class="eco-layer__status" :class="{ 'is-active': layer.active }">{{ layer.status }}</p>
                <p class="eco-layer__role">{{ layer.role }}</p>
              </div>
              <p class="eco-layer__summary">{{ layer.summary }}</p>
            </article>
          </div>
        </div>
      </header>

      <section class="editorial-section eco-how" aria-labelledby="como-funciona">
        <div class="site-container editorial-container eco-how__layout">
          <div class="eco-how__sticky" data-editorial-reveal>
            <h2 id="como-funciona" class="editorial-heading">Como a estrutura funciona.</h2>
            <p class="editorial-body eco-how__intro">
              Cada empresa define por qual etapa iniciar. Os módulos operam de forma independente e compartilham a governança do ecossistema.
            </p>
            <MarketingTextButton class="editorial-link eco-how__cta" href="/solucoes">
              Ver módulos do ecossistema
            </MarketingTextButton>
          </div>

          <div class="eco-timeline" data-story-container>
            <div class="eco-timeline__rail" aria-hidden="true">
              <span class="eco-timeline__fill" data-story-progress />
            </div>
            <ol class="eco-steps" role="list" data-editorial-stagger>
              <li class="eco-step">
                <p class="eco-step__tag">Operação independente</p>
                <h3>Módulos com ambiente próprio</h3>
                <p>
                  Hoje, a porta de entrada ativa é o Elínea E-commerce, com estrutura completa para vitrine própria, catálogo, estoque, pedidos e pagamentos.
                </p>
              </li>

              <li class="eco-step">
                <p class="eco-step__tag">Governança por empresa</p>
                <h3>Elínea Hub</h3>
                <p>
                  A área do cliente reúne os módulos vinculados à empresa e organiza os acessos da equipe conforme a responsabilidade de cada perfil.
                </p>
                <MarketingTextButton
                  v-if="hubUrl"
                  class="editorial-link eco-step__link"
                  :href="hubUrl"
                >
                  Acessar a área do cliente
                </MarketingTextButton>
              </li>

              <li class="eco-step">
                <p class="eco-step__tag">Evolução gradual</p>
                <h3>Integrações opcionais</h3>
                <p>
                  As conexões entre módulos são ativadas sob demanda. Cada frente preserva suas regras de negócio, dados e permissões sem acoplamento forçado.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section class="editorial-section eco-growth" aria-labelledby="cresca-por-etapas">
        <div class="site-container editorial-container eco-growth__layout">
          <figure
            class="eco-stack-plate"
            aria-label="Arquitetura em camadas da Elínea: Fundação no Elínea Hub, Módulos independentes e Integrações opcionais"
            data-editorial-reveal
          >
            <div class="eco-stack-plate__head">
              <span class="eco-stack-plate__title">Arquitetura em camadas</span>
              <span class="eco-stack-plate__meta">Evolução contínua</span>
            </div>

            <ol class="eco-stack-plate__tiers" role="list" data-editorial-stagger>
              <li
                v-for="item in architectureStack"
                :key="item.tier"
                class="eco-stack-plate__tier"
                :class="{ 'is-active': item.active }"
              >
                <div class="eco-stack-plate__tier-top">
                  <span class="eco-stack-plate__code">{{ item.tier }}</span>
                  <span class="eco-stack-plate__status" :class="{ 'is-active': item.active }">{{ item.status }}</span>
                </div>
                <p class="eco-stack-plate__name">{{ item.name }}</p>
                <p class="eco-stack-plate__detail">{{ item.detail }}</p>
              </li>
            </ol>
          </figure>

          <div class="eco-growth__copy">
            <h2 id="cresca-por-etapas" class="editorial-heading" data-editorial-reveal>
              Cresça por etapas, sem precisar recomeçar.
            </h2>
            <p class="eco-growth__text" data-editorial-reveal data-editorial-delay="0.06">
              Em vez de impor trocas de plataforma quando a operação amadurece, a Elínea mantém uma fundação única para que novos módulos se somem ao que já está em produção.
            </p>

            <dl class="eco-principles" data-editorial-stagger>
              <div v-for="item in principles" :key="item.title" class="eco-principles__row">
                <dt>{{ item.title }}</dt>
                <dd>{{ item.description }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section class="editorial-section eco-closing" aria-labelledby="comecar-ecossistema">
        <div class="site-container editorial-container eco-closing__layout">
          <div data-editorial-reveal>
            <h2 id="comecar-ecossistema" class="editorial-heading">
              Conheça o primeiro módulo ativo do ecossistema.
            </h2>
            <p class="editorial-body eco-closing__text">
              O Elínea E-commerce já está disponível para estruturar a operação de vendas online da sua empresa com autonomia ou apoio de especialista.
            </p>
          </div>
          <div class="eco-closing__action" data-editorial-reveal data-editorial-delay="0.08">
            <MarketingButton variant="primary" href="/e-commerce">
              Conhecer o E-commerce
              <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
            </MarketingButton>
          </div>
        </div>
      </section>
    </div>
  </InstitutionalShell>
</template>

<style scoped>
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

.eco-opening {
  padding-top: clamp(7.5rem, 12vw, 10.5rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.eco-opening__head {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.eco-opening__title {
  max-width: 14ch;
  color: var(--paper);
  font-size: clamp(2.625rem, 5.8vw, 5.25rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.eco-opening__lead {
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.78);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-layers {
  display: grid;
  gap: clamp(2rem, 3.5vw, 3rem);
  margin-top: clamp(3rem, 5.5vw, 5rem);
}

.eco-layer {
  display: grid;
  align-content: start;
  gap: 0.65rem;
}

.eco-layer__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.75rem;
  background: rgba(255, 255, 255, 0.16);
}

.eco-layer__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
}

.eco-layer__role {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.4;
}

.eco-layer__status {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.4;
}

.eco-layer__status.is-active {
  color: var(--green-bright);
  font-weight: 600;
}

.eco-layer__name {
  color: var(--paper);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-layer__summary {
  max-width: 38ch;
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.eco-how {
  background: var(--paper);
}

.eco-how__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: start;
}

.eco-how__sticky .editorial-heading {
  max-width: 13ch;
}

.eco-how__intro {
  margin-top: 1.25rem;
}

.eco-how__cta {
  margin-top: 1.5rem;
}

.eco-timeline {
  position: relative;
  padding-left: clamp(1.25rem, 2.5vw, 2.25rem);
}

.eco-timeline__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: rgba(13, 23, 21, 0.12);
}

.eco-timeline__fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--green);
  transform-origin: top center;
  will-change: transform;
}

.eco-steps {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.eco-step {
  padding-block: clamp(1.75rem, 3.2vw, 2.75rem);
  border-top: 1px solid var(--line);
}

.eco-step:first-child {
  padding-top: 0.25rem;
  border-top: 0;
}

.eco-step:last-child {
  padding-bottom: 0.25rem;
}

.eco-step__tag {
  color: #076947;
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.4;
}

.eco-step h3 {
  margin-top: 0.5rem;
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-step h3 + p {
  max-width: 48ch;
  margin-top: 0.55rem;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-step__link {
  margin-top: 0.85rem;
}

.eco-growth {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.eco-growth__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: center;
}

.eco-stack-plate {
  margin: 0;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--ink);
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 28px 28px;
  color: rgba(255, 255, 255, 0.8);
}

.eco-stack-plate__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.eco-stack-plate__title {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.eco-stack-plate__meta {
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
}

.eco-stack-plate__tiers {
  display: grid;
  gap: 0.85rem;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.eco-stack-plate__tier {
  display: grid;
  gap: 0.45rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(13, 23, 21, 0.86);
}

.eco-stack-plate__tier.is-active {
  border-color: rgba(92, 221, 164, 0.42);
  background: #10261f;
}

.eco-stack-plate__tier-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1rem;
}

.eco-stack-plate__code {
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.eco-stack-plate__status {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
}

.eco-stack-plate__status.is-active {
  color: var(--green-bright);
  font-weight: 600;
}

.eco-stack-plate__name {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.eco-stack-plate__detail {
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-sm);
  line-height: 1.55;
}

.eco-growth__copy .editorial-heading {
  max-width: 15ch;
}

.eco-growth__text {
  max-width: 46ch;
  margin-top: 1.25rem;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-principles {
  margin: clamp(2rem, 3.5vw, 2.75rem) 0 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.eco-principles__row {
  display: grid;
  gap: 0.35rem;
  padding-block: 1.15rem;
  border-bottom: 1px solid var(--line);
}

.eco-principles__row dt {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-principles__row dd {
  margin: 0;
  max-width: 46ch;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.eco-closing {
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.eco-closing__layout {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.eco-closing__layout .editorial-heading {
  max-width: 18ch;
}

.eco-closing__text {
  margin-top: 1rem;
}

@media (min-width: 768px) {
  .eco-layers {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .eco-opening__head {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  }

  .eco-how__layout {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(3.5rem, 6vw, 6.5rem);
  }

  .eco-how__sticky {
    position: sticky;
    top: 7.5rem;
  }

  .eco-growth__layout {
    grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  }

  .eco-closing__layout {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
