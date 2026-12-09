<script setup lang="ts">
import teamWorkspacePhoto from '~/assets/images/elinea-inst-equipe-home.webp'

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

        <figure class="company-benefits__media" data-editorial-parallax>
          <img
            :src="teamWorkspacePhoto"
            alt="Sala corporativa estruturada com mesa ampla, cadeiras alinhadas e parede arquitetônica de madeira"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
          >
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

.company-benefits__media {
  margin: clamp(1.75rem, 3vw, 2.5rem) 0 0;
  overflow: hidden;
  background: var(--ink);
  aspect-ratio: 16 / 10;
}

.company-benefits__media img {
  width: 100%;
  height: 112%;
  object-fit: cover;
  object-position: center 52%;
  will-change: transform;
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
