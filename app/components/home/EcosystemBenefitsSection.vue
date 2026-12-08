<script setup lang="ts">
import retailPhoto from '~/assets/images/elinea-inst-equipe-home.webp'

const stages = [
  {
    phase: 'Ao começar',
    title: 'Coloca a loja no ar',
    description: 'A empresa contrata o Elínea E-commerce para iniciar as vendas online. Pode operar com esse produto de forma independente, sem depender de módulos extras.',
  },
  {
    phase: 'Com a equipe crescendo',
    title: 'Organiza os acessos pelo Hub',
    description: 'Quando novas pessoas entram na operação, a empresa adiciona cada membro no Elínea Hub. Ali, a equipe encontra apenas os produtos e permissões vinculados ao seu trabalho.',
  },
  {
    phase: 'Quando surge outra necessidade',
    title: 'Acrescenta uma nova solução',
    description: 'A operação da loja continua rodando normalmente enquanto a empresa adota outro produto. Sempre que houver uma integração útil, basta ativá-la no momento certo.',
  },
]
</script>

<template>
  <section id="para-sua-empresa" class="home-section company-benefits" aria-labelledby="empresa-titulo">
    <div class="site-container home-section__container company-benefits__layout">
      <div class="company-benefits__sticky">
        <h2 id="empresa-titulo" class="home-section__title" data-editorial-reveal>
          Da primeira solução à rotina em equipe.
        </h2>
        <p class="company-benefits__intro" data-editorial-reveal data-editorial-delay="0.06">
          Imagine uma marca própria que começa vendendo pela internet. Veja como a estrutura acompanha cada fase da operação.
        </p>
        <figure class="company-benefits__media" data-editorial-parallax>
          <img
            class="company-benefits__photo"
            :src="retailPhoto"
            alt="Duas integrantes da equipe conferindo pedidos e embalando acessórios artesanais na bancada"
            width="1376"
            height="768"
            loading="lazy"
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
  position: relative;
  margin: clamp(1.75rem, 3vw, 2.75rem) 0 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #e5ebe8;
}

.company-benefits__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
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
