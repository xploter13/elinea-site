<script setup lang="ts">
const governanceRows = [
  {
    scope: 'Administração',
    module: 'Elínea Hub',
    access: 'Empresas, módulos e usuários',
    active: true,
  },
  {
    scope: 'Operação',
    module: 'Elínea E-commerce',
    access: 'Catálogo, estoque e pedidos',
    active: true,
  },
  {
    scope: 'Expansão',
    module: 'Novos módulos',
    access: 'Ativação por etapa da empresa',
    active: false,
  },
]

const stages = [
  {
    phase: 'Fase 1',
    title: 'Ativa o módulo inicial',
    description: 'A empresa começa pelo Elínea E-commerce e coloca sua operação de vendas online em funcionamento sem depender de outros módulos.',
  },
  {
    phase: 'Fase 2',
    title: 'Organiza acessos pelo Hub',
    description: 'Conforme a equipe cresce, a empresa centraliza usuários e permissões no Elínea Hub, mantendo cada pessoa restrita ao seu escopo.',
  },
  {
    phase: 'Fase 3',
    title: 'Incorpora novas frentes',
    description: 'Novos módulos podem ser adicionados sem interromper a operação ativa, ativando integrações apenas quando houver ganho real.',
  },
]
</script>

<template>
  <section id="para-sua-empresa" class="home-section company-benefits" aria-labelledby="empresa-titulo">
    <div class="site-container home-section__container company-benefits__layout">
      <div class="company-benefits__sticky">
        <h2 id="empresa-titulo" class="home-section__title" data-editorial-reveal>
          Da ativação do primeiro módulo à operação em equipe.
        </h2>
        <p class="company-benefits__intro" data-editorial-reveal data-editorial-delay="0.06">
          A arquitetura da Elínea acompanha o amadurecimento da empresa sem impor migrações ou estruturas ociosas.
        </p>

        <figure
          class="governance-plate"
          aria-label="Estrutura de governança no Elínea Hub: organização por empresa, módulos vinculados e permissões de acesso"
          data-editorial-reveal
          data-editorial-delay="0.1"
        >
          <div class="governance-plate__head">
            <span class="governance-plate__title">Elínea Hub</span>
            <span class="governance-plate__meta">Estrutura por empresa</span>
          </div>

          <dl class="governance-plate__rows">
            <div
              v-for="row in governanceRows"
              :key="row.scope"
              class="governance-plate__row"
            >
              <dt class="governance-plate__scope">
                <span class="governance-plate__dot" :class="{ 'is-active': row.active }" aria-hidden="true" />
                {{ row.scope }}
              </dt>
              <dd class="governance-plate__detail">
                <span class="governance-plate__module">{{ row.module }}</span>
                <span class="governance-plate__access">{{ row.access }}</span>
              </dd>
            </div>
          </dl>

          <p class="governance-plate__foot">
            Dados isolados por módulo · Permissões centralizadas
          </p>
        </figure>
      </div>

      <div class="company-benefits__timeline" data-story-container>
        <div class="company-benefits__rail" aria-hidden="true">
          <span class="company-benefits__rail-fill" data-story-progress />
        </div>
        <ol class="company-benefits__story" role="list" data-editorial-stagger>
          <li v-for="stage in stages" :key="stage.title" class="company-benefits__item">
            <p class="company-benefits__phase">{{ stage.phase }}</p>
            <h3 class="company-benefits__item-title">{{ stage.title }}</h3>
            <p class="company-benefits__item-text">{{ stage.description }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.company-benefits {
  background: var(--warm-white);
}

.company-benefits__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: start;
}

.company-benefits__sticky {
  min-width: 0;
}

.company-benefits__sticky .home-section__title {
  max-width: 14ch;
}

.company-benefits__intro {
  max-width: 44ch;
  margin-top: 1.25rem;
  color: #4e5d57;
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

.governance-plate {
  margin: clamp(1.75rem, 3vw, 2.5rem) 0 0;
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.8);
}

.governance-plate__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.governance-plate__title {
  color: var(--white);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
}

.governance-plate__meta {
  color: var(--green-bright);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
}

.governance-plate__rows {
  display: grid;
  margin: 0;
  padding: 0;
}

.governance-plate__row {
  display: grid;
  gap: 0.35rem 1rem;
  padding-block: 0.95rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.governance-plate__scope {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: rgba(255, 255, 255, 0.64);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 500;
}

.governance-plate__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.28);
  flex-shrink: 0;
}

.governance-plate__dot.is-active {
  background: var(--green-bright);
}

.governance-plate__detail {
  display: grid;
  gap: 0.15rem;
  margin: 0;
}

.governance-plate__module {
  color: var(--white);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  line-height: 1.4;
}

.governance-plate__access {
  color: rgba(255, 255, 255, 0.68);
  font-size: var(--home-type-sm, 0.875rem);
  line-height: 1.45;
}

.governance-plate__foot {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--home-type-sm, 0.875rem);
  line-height: 1.45;
}

.company-benefits__timeline {
  position: relative;
  padding-left: clamp(1.25rem, 2.5vw, 2.25rem);
}

.company-benefits__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: rgba(13, 23, 21, 0.12);
}

.company-benefits__rail-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--green);
  transform-origin: top center;
  will-change: transform;
}

.company-benefits__story {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.company-benefits__item {
  padding-block: clamp(1.75rem, 3.2vw, 2.75rem);
  border-top: 1px solid var(--line);
}

.company-benefits__item:first-child {
  padding-top: 0.25rem;
  border-top: 0;
}

.company-benefits__item:last-child {
  padding-bottom: 0.25rem;
}

.company-benefits__phase {
  color: #076947;
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.company-benefits__item-title {
  margin-top: 0.55rem;
  color: var(--ink);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.company-benefits__item-text {
  max-width: 48ch;
  margin-top: 0.55rem;
  color: #4e5d57;
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

@media (min-width: 560px) {
  .governance-plate__row {
    grid-template-columns: minmax(0, 0.42fr) minmax(0, 0.58fr);
    align-items: baseline;
  }
}

@media (min-width: 1024px) {
  .company-benefits__layout {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    gap: clamp(3.5rem, 6vw, 6.5rem);
  }

  .company-benefits__sticky {
    position: sticky;
    top: 7rem;
  }

  .company-benefits__item {
    padding-block: clamp(2.25rem, 4vw, 3.5rem);
  }
}
</style>
