<script setup lang="ts">
import shopPhoto from '~/assets/images/elinea-inst-ecossistema-home.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'

const pillars = [
  {
    step: 'Passo 1',
    title: 'Escolha uma solução',
    description: 'Comece com o produto que atende à necessidade da sua empresa hoje, sem contratar pacotes fechados.',
  },
  {
    step: 'Passo 2',
    title: 'Centralize os acessos no Hub',
    description: 'O Elínea Hub reúne os produtos vinculados à sua empresa em uma área única para você e sua equipe.',
  },
  {
    step: 'Passo 3',
    title: 'Conecte quando precisar',
    description: 'Ative as integrações disponíveis no ritmo da sua operação, preservando a autonomia de cada rotina.',
  },
]
</script>

<template>
  <section id="ecossistema" class="home-section ecosystem-overview" aria-labelledby="ecossistema-titulo">
    <div class="site-container home-section__container">
      <div class="ecosystem-overview__header">
        <h2 id="ecossistema-titulo" class="home-section__title" data-editorial-reveal>
          Soluções independentes, uma base em comum.
        </h2>
        <div class="ecosystem-overview__aside" data-editorial-reveal data-editorial-delay="0.08">
          <p class="home-section__body">
            Cada produto da Elínea funciona sozinho desde o primeiro dia e se conecta aos demais conforme sua empresa cresce.
          </p>
          <MarketingTextButton class="ecosystem-overview__link" href="/ecossistema">
            Conhecer o ecossistema
          </MarketingTextButton>
        </div>
      </div>

      <figure class="ecosystem-overview__stage" data-editorial-parallax>
        <img
          class="ecosystem-overview__photo"
          :src="shopPhoto"
          alt="Empreendedoras preparando pedidos de cerâmica artesanal ao lado do notebook e caixas de envio"
          width="1376"
          height="768"
          loading="lazy"
        >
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

.ecosystem-overview__stage {
  position: relative;
  margin: clamp(2.25rem, 4.5vw, 4rem) 0 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #e6ece9;
}

.ecosystem-overview__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 24%;
  will-change: transform;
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
  .ecosystem-overview__stage {
    aspect-ratio: 21 / 10;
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
}
</style>
