<script setup lang="ts">
import heroPhoto from '~/assets/images/elinea-hero-documental.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl } } = useRuntimeConfig()
const title = 'Sobre a Elínea | Elínea'
const description = 'A Elínea é um ecossistema modular desenvolvido pela Gênios Mídia para sustentar a evolução digital de empresas por etapas.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, heroPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const institutionSpecs = [
  {
    label: 'Arquitetura',
    value: 'Modular e independente',
    note: 'Cada módulo opera com autonomia de regras e dados.',
  },
  {
    label: 'Base compartilhada',
    value: 'Elínea Hub',
    note: 'Organização de empresas, módulos e permissões da equipe.',
  },
  {
    label: 'Módulo ativo',
    value: 'Elínea E-commerce',
    note: 'Operação de vendas online disponível hoje para contratação.',
  },
  {
    label: 'Desenvolvimento',
    value: 'Gênios Mídia',
    note: 'Engenharia proprietária e evolução técnica contínua.',
  },
]

const commitments = [
  {
    title: 'Adoção por etapas',
    description: 'Cada empresa inicia pelo módulo que responde à sua prioridade imediata, sem arcar com estruturas que ainda não fazem parte da operação.',
  },
  {
    title: 'Clareza estrutural no dia a dia',
    description: 'Priorizamos arquitetura limpa, fluxos objetivos e suporte direto em vez de sistemas inchados que exigem camadas extras de gestão.',
  },
  {
    title: 'Continuidade técnica pela Gênios Mídia',
    description: 'A Gênios Mídia desenvolve e mantém a fundação compartilhada do ecossistema, incluindo o Elínea Hub e a evolução dos módulos.',
  },
]

const roadmapStages = [
  {
    code: 'Base contínua',
    name: 'Elínea Hub',
    status: 'Ativo para clientes',
    active: true,
    detail: 'Camada institucional que reúne empresas vinculadas, acessos e governança por perfil.',
  },
  {
    code: 'Módulo 01',
    name: 'Elínea E-commerce',
    status: 'Disponível hoje',
    active: true,
    detail: 'Estrutura dedicada à operação de loja online, catálogo, estoque, pedidos e pagamentos.',
  },
  {
    code: 'Módulo 02',
    name: 'Elínea AI',
    status: 'Em desenvolvimento',
    active: false,
    detail: 'Frente em construção voltada à pesquisa de empresas, qualificação de oportunidades e prospecção comercial com revisão humana.',
  },
]
</script>

<template>
  <InstitutionalShell dark-hero class="about-page">
    <div ref="pageRoot" class="editorial-page">
      <header class="about-opening">
        <div class="site-container editorial-container">
          <div class="about-opening__head">
            <h1 class="about-opening__title" data-editorial-reveal>
              Arquitetura digital para operações reais.
            </h1>
            <p class="about-opening__lead" data-editorial-reveal data-editorial-delay="0.06">
              A Elínea é um ecossistema modular desenvolvido pela Gênios Mídia para sustentar a evolução digital de empresas por etapas.
            </p>
          </div>

          <dl class="about-specs" data-editorial-stagger>
            <div v-for="spec in institutionSpecs" :key="spec.label" class="about-specs__item">
              <span class="about-specs__rule" aria-hidden="true" data-editorial-rule />
              <dt>{{ spec.label }}</dt>
              <dd class="about-specs__value">{{ spec.value }}</dd>
              <dd class="about-specs__note">{{ spec.note }}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section class="editorial-section about-purpose" aria-labelledby="proposito-titulo">
        <div class="site-container editorial-container about-purpose__layout">
          <div class="about-purpose__sticky" data-editorial-reveal>
            <h2 id="proposito-titulo" class="editorial-heading">Nosso propósito.</h2>
          </div>

          <div class="about-purpose__content">
            <div class="about-purpose__prose" data-editorial-reveal data-editorial-delay="0.06">
              <p>
                Construímos a Elínea para que empresas possam estruturar sua operação digital sem depender de pacotes rígidos nem recomeçar a cada nova fase de crescimento. O Elínea E-commerce é o primeiro módulo ativo dessa fundação.
              </p>
              <p>
                A Gênios Mídia desenvolve e mantém a arquitetura que sustenta o ecossistema, assegurando continuidade técnica, governança de acessos por empresa e expansão planejada de novos módulos.
              </p>
            </div>

            <ul class="about-commitments" role="list" data-editorial-stagger>
              <li v-for="item in commitments" :key="item.title" class="about-commitments__item">
                <span class="about-commitments__rule" aria-hidden="true" data-editorial-rule />
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="nossa-visao" class="editorial-section about-vision" aria-labelledby="visao-titulo">
        <div class="site-container editorial-container about-vision__layout">
          <div class="about-vision__copy" data-editorial-reveal>
            <h2 id="visao-titulo" class="editorial-heading">
              Evolução planejada para novas etapas.
            </h2>
            <div class="about-vision__prose">
              <p>
                Nosso objetivo é cobrir mais frentes da rotina empresarial sempre a partir de problemas concretos de venda, prospecção e organização.
              </p>
              <p>
                Com o módulo de E-commerce consolidado em produção, a equipe trabalha na Elínea AI, próximo módulo em desenvolvimento para pesquisa de empresas e apoio comercial com revisão humana.
              </p>
            </div>
            <p class="about-vision__origin">
              Desenvolvido pela Gênios Mídia - Soluções Digitais
            </p>
          </div>

          <figure
            class="about-roadmap"
            aria-label="Linha de evolução do ecossistema Elínea: Elínea Hub como base contínua, Elínea E-commerce ativo e Elínea AI em desenvolvimento"
            data-editorial-reveal
            data-editorial-delay="0.08"
          >
            <div class="about-roadmap__head">
              <span class="about-roadmap__title">Mapa do ecossistema</span>
              <span class="about-roadmap__meta">Frentes da arquitetura</span>
            </div>

            <ol class="about-roadmap__list" role="list" data-editorial-stagger>
              <li
                v-for="stage in roadmapStages"
                :key="stage.name"
                class="about-roadmap__item"
                :class="{ 'is-active': stage.active }"
              >
                <div class="about-roadmap__top">
                  <span class="about-roadmap__code">{{ stage.code }}</span>
                  <span class="about-roadmap__status" :class="{ 'is-active': stage.active }">{{ stage.status }}</span>
                </div>
                <p class="about-roadmap__name">{{ stage.name }}</p>
                <p class="about-roadmap__detail">{{ stage.detail }}</p>
              </li>
            </ol>
          </figure>
        </div>
      </section>

      <section class="editorial-section about-closing" aria-labelledby="conversar-elinea">
        <div class="site-container editorial-container about-closing__layout">
          <div data-editorial-reveal>
            <h2 id="conversar-elinea" class="editorial-heading">
              Converse com quem estrutura a Elínea.
            </h2>
            <p class="about-closing__text">
              Fale diretamente com a nossa equipe para entender a arquitetura do ecossistema e avaliar o momento da sua empresa.
            </p>
          </div>
          <div class="about-closing__action" data-editorial-reveal data-editorial-delay="0.08">
            <MarketingButton variant="primary" href="/contato">
              Falar com a Elínea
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

.about-opening {
  padding-top: clamp(7.5rem, 12vw, 10.5rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);
  background: #073D2A;
  color: var(--paper);
}

.about-opening__head {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.about-opening__title {
  max-width: 13ch;
  color: var(--paper);
  font-size: clamp(2.625rem, 6vw, 5.5rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.about-opening__lead {
  max-width: 42ch;
  color: #d9e8e0;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-specs {
  display: grid;
  gap: clamp(1.75rem, 3vw, 2.75rem);
  margin: clamp(3rem, 5.5vw, 5rem) 0 0;
  padding: 0;
}

.about-specs__item {
  display: grid;
  align-content: start;
  gap: 0.45rem;
}

.about-specs__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.7rem;
  background: rgba(255, 255, 255, 0.22);
}

.about-specs__item dt {
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.4;
}

.about-specs__value {
  margin: 0;
  color: var(--paper);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.about-specs__note {
  margin: 0;
  color: #cfe3d8;
  font-size: var(--page-type-sm);
  line-height: 1.55;
}

.about-purpose {
  background: var(--paper);
}

.about-purpose__layout {
  display: grid;
  gap: clamp(2.25rem, 5vw, 5.5rem);
  align-items: start;
}

.about-purpose__sticky .editorial-heading {
  max-width: 12ch;
}

.about-purpose__prose {
  display: grid;
  gap: 1.25rem;
  max-width: 58ch;
  color: var(--ink-2);
  font-size: var(--page-type-body);
  line-height: 1.65;
}

.about-commitments {
  display: grid;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  margin: clamp(2.5rem, 4.5vw, 4rem) 0 0;
  padding: 0;
  list-style: none;
}

.about-commitments__item {
  display: grid;
  gap: 0.55rem;
}

.about-commitments__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.65rem;
  background: var(--line);
}

.about-commitments__item h3 {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.about-commitments__item p {
  max-width: 54ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-vision {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.about-vision__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: center;
}

.about-vision__copy .editorial-heading {
  max-width: 14ch;
}

.about-vision__prose {
  display: grid;
  gap: 1.15rem;
  max-width: 46ch;
  margin-top: 1.5rem;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-vision__origin {
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  color: #076947;
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.45;
}

.about-roadmap {
  margin: 0;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--ink);
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 28px 28px;
  color: rgba(255, 255, 255, 0.8);
}

.about-roadmap__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.about-roadmap__title {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.about-roadmap__meta {
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
}

.about-roadmap__list {
  display: grid;
  gap: 0.85rem;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.about-roadmap__item {
  display: grid;
  gap: 0.45rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(13, 23, 21, 0.86);
}

.about-roadmap__item.is-active {
  border-color: rgba(92, 221, 164, 0.42);
  background: #10261f;
}

.about-roadmap__top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1rem;
}

.about-roadmap__code {
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.about-roadmap__status {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
}

.about-roadmap__status.is-active {
  color: var(--green-bright);
  font-weight: 600;
}

.about-roadmap__name {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.about-roadmap__detail {
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-sm);
  line-height: 1.55;
}

.about-closing {
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.about-closing__layout {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.about-closing__layout .editorial-heading {
  max-width: 17ch;
}

.about-closing__text {
  max-width: 46ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

@media (min-width: 768px) {
  .about-specs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .about-opening__head {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  }

  .about-specs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .about-purpose__layout {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
  }

  .about-purpose__sticky {
    position: sticky;
    top: 7.5rem;
  }

  .about-vision__layout {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }

  .about-closing__layout {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
