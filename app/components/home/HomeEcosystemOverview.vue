<script setup lang="ts">
import { MarketingTextButton } from '@elinea/ui/marketing'

const blueprintModules = [
  {
    code: '01',
    name: 'Elínea E-commerce',
    status: 'Módulo ativo',
    active: true,
    scope: 'Vendas online, vitrine própria, catálogo, estoque e pedidos.',
    mode: 'Operação independente',
  },
  {
    code: '02',
    name: 'Elínea AI',
    status: 'Em desenvolvimento',
    active: false,
    scope: 'Pesquisa de empresas e qualificação comercial com revisão humana.',
    mode: 'Próximo módulo',
  },
  {
    code: '03',
    name: 'Novas frentes',
    status: 'Expansão modular',
    active: false,
    scope: 'Novos módulos preparados para operar sobre a mesma fundação.',
    mode: 'Ativação por etapa',
  },
]

const pillars = [
  {
    step: 'Etapa 1',
    title: 'Ative o módulo necessário',
    description: 'Comece pela estrutura que atende à prioridade da empresa hoje, sem depender de pacotes fechados.',
  },
  {
    step: 'Etapa 2',
    title: 'Centralize acessos no Hub',
    description: 'O Elínea Hub concentra os módulos vinculados à empresa e define o acesso de cada membro da equipe.',
  },
  {
    step: 'Etapa 3',
    title: 'Conecte no ritmo da operação',
    description: 'Ative integrações disponíveis somente quando trouxerem ganho prático, preservando a autonomia de cada frente.',
  },
]
</script>

<template>
  <section id="ecossistema" class="home-section ecosystem-overview" aria-labelledby="ecossistema-titulo">
    <div class="site-container home-section__container">
      <div class="ecosystem-overview__header">
        <h2 id="ecossistema-titulo" class="home-section__title" data-editorial-reveal>
          Módulos independentes, uma estrutura em comum.
        </h2>
        <div class="ecosystem-overview__aside" data-editorial-reveal data-editorial-delay="0.08">
          <p class="home-section__body">
            A Elínea organiza soluções digitais em módulos que funcionam de forma autônoma e compartilham a mesma base institucional.
          </p>
          <MarketingTextButton class="ecosystem-overview__link" href="/ecossistema">
            Conhecer o ecossistema
          </MarketingTextButton>
        </div>
      </div>

      <figure
        class="ecosystem-blueprint"
        aria-label="Arquitetura modular da Elínea: Elínea Hub como base compartilhada conectado ao módulo ativo Elínea E-commerce, ao módulo em desenvolvimento Elínea AI e a futuras frentes"
        data-editorial-reveal
      >
        <div class="ecosystem-blueprint__core">
          <div class="ecosystem-blueprint__core-main">
            <p class="ecosystem-blueprint__core-label">Base compartilhada</p>
            <p class="ecosystem-blueprint__core-name">Elínea Hub</p>
          </div>
          <dl class="ecosystem-blueprint__core-specs">
            <div class="ecosystem-blueprint__spec">
              <dt>Organização</dt>
              <dd>Ambientes por empresa</dd>
            </div>
            <div class="ecosystem-blueprint__spec">
              <dt>Governança</dt>
              <dd>Perfis e permissões</dd>
            </div>
            <div class="ecosystem-blueprint__spec">
              <dt>Integração</dt>
              <dd>Ativação opcional</dd>
            </div>
          </dl>
        </div>

        <svg class="ecosystem-blueprint__bus" viewBox="0 0 1200 44" preserveAspectRatio="none" aria-hidden="true">
          <line x1="200" y1="0" x2="200" y2="22" stroke="#5cdda4" stroke-width="1.5" />
          <line x1="200" y1="22" x2="1000" y2="22" stroke="rgba(255, 255, 255, 0.22)" stroke-width="1" />
          <line x1="200" y1="22" x2="200" y2="44" stroke="#5cdda4" stroke-width="1.5" />
          <line x1="600" y1="22" x2="600" y2="44" stroke="rgba(255, 255, 255, 0.24)" stroke-width="1" stroke-dasharray="4 4" />
          <line x1="1000" y1="22" x2="1000" y2="44" stroke="rgba(255, 255, 255, 0.24)" stroke-width="1" stroke-dasharray="4 4" />
        </svg>

        <ol class="ecosystem-blueprint__modules" role="list" data-editorial-stagger>
          <li
            v-for="mod in blueprintModules"
            :key="mod.code"
            class="ecosystem-blueprint__module"
            :class="{ 'is-active': mod.active }"
          >
            <div class="ecosystem-blueprint__module-top">
              <span class="ecosystem-blueprint__code">{{ mod.code }}</span>
              <span class="ecosystem-blueprint__status" :class="{ 'is-active': mod.active }">{{ mod.status }}</span>
            </div>
            <p class="ecosystem-blueprint__module-name">{{ mod.name }}</p>
            <p class="ecosystem-blueprint__module-scope">{{ mod.scope }}</p>
            <p class="ecosystem-blueprint__module-mode">{{ mod.mode }}</p>
          </li>
        </ol>
      </figure>

      <ol class="ecosystem-overview__pillars" role="list" data-editorial-stagger>
        <li v-for="item in pillars" :key="item.title" class="ecosystem-overview__pillar">
          <span class="ecosystem-overview__rule" aria-hidden="true" data-editorial-rule />
          <p class="ecosystem-overview__step">{{ item.step }}</p>
          <h3 class="ecosystem-overview__pillar-title">{{ item.title }}</h3>
          <p class="ecosystem-overview__pillar-text">{{ item.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.ecosystem-overview {
  background: var(--paper);
}

.ecosystem-overview__header {
  display: grid;
  gap: 1.5rem 3rem;
  align-items: end;
}

.ecosystem-overview__header .home-section__title {
  max-width: 15ch;
}

.ecosystem-overview__aside {
  display: grid;
  justify-items: start;
  gap: 1rem;
  max-width: 40ch;
}

.ecosystem-overview__link {
  font-size: var(--home-type-sm, 0.875rem);
}

.ecosystem-blueprint {
  margin: clamp(2.5rem, 4.5vw, 4rem) 0 0;
  padding: clamp(1.5rem, 3.2vw, 2.75rem);
  background: var(--ink);
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 32px 32px;
  color: rgba(255, 255, 255, 0.78);
}

.ecosystem-blueprint__core {
  display: grid;
  gap: 1.25rem 2.5rem;
  align-items: center;
  padding: clamp(1.25rem, 2.2vw, 1.75rem);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(20, 34, 31, 0.92);
}

.ecosystem-blueprint__core-main {
  display: grid;
  gap: 0.2rem;
}

.ecosystem-blueprint__core-label {
  color: var(--green-bright);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  line-height: 1.4;
}

.ecosystem-blueprint__core-name {
  color: var(--white);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.ecosystem-blueprint__core-specs {
  display: grid;
  gap: 1rem 2rem;
  margin: 0;
  padding: 0;
}

.ecosystem-blueprint__spec {
  display: grid;
  gap: 0.15rem;
}

.ecosystem-blueprint__spec dt {
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 500;
  line-height: 1.4;
}

.ecosystem-blueprint__spec dd {
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 500;
  line-height: 1.45;
}

.ecosystem-blueprint__bus {
  display: none;
  width: 100%;
  height: 44px;
}

.ecosystem-blueprint__modules {
  display: grid;
  gap: 1rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.ecosystem-blueprint__module {
  display: grid;
  align-content: start;
  gap: 0.65rem;
  padding: clamp(1.25rem, 2.2vw, 1.6rem);
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(13, 23, 21, 0.86);
}

.ecosystem-blueprint__module.is-active {
  border-color: rgba(92, 221, 164, 0.48);
  background: #10261f;
}

.ecosystem-blueprint__module-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.ecosystem-blueprint__code {
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ecosystem-blueprint__status {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 500;
}

.ecosystem-blueprint__status.is-active {
  color: var(--green-bright);
  font-weight: 600;
}

.ecosystem-blueprint__module-name {
  color: var(--white);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.ecosystem-blueprint__module-scope {
  color: rgba(255, 255, 255, 0.76);
  font-size: var(--home-type-sm, 0.875rem);
  line-height: 1.55;
}

.ecosystem-blueprint__module-mode {
  margin-top: 0.35rem;
  padding-top: 0.65rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--home-type-sm, 0.875rem);
  line-height: 1.4;
}

.ecosystem-overview__pillars {
  display: grid;
  gap: clamp(2rem, 3.5vw, 3rem);
  margin: clamp(2.5rem, 4.5vw, 4rem) 0 0;
  padding: 0;
  list-style: none;
}

.ecosystem-overview__pillar {
  display: grid;
  align-content: start;
  gap: 0.65rem;
}

.ecosystem-overview__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.75rem;
  background: var(--line);
}

.ecosystem-overview__step {
  color: #076947;
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.ecosystem-overview__pillar-title {
  color: var(--ink);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.ecosystem-overview__pillar-text {
  max-width: 38ch;
  color: var(--muted);
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

@media (min-width: 768px) {
  .ecosystem-blueprint__core-specs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .ecosystem-blueprint__bus {
    display: block;
  }

  .ecosystem-blueprint__modules {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
    margin-top: 0;
  }

  .ecosystem-overview__pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(2rem, 3.5vw, 3.5rem);
  }
}

@media (min-width: 1024px) {
  .ecosystem-overview__header {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
  }

  .ecosystem-blueprint__core {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
  }
}
</style>
