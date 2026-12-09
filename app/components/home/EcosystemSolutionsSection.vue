<script setup lang="ts">
import shopPhoto from '~/assets/images/elinea-inst-solucao-home.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'

const highlights = [
  {
    label: 'Papel no ecossistema',
    detail: 'Módulo inaugural disponível para contratação, pronto para operar de forma independente.',
  },
  {
    label: 'Operação centralizada',
    detail: 'Vitrine própria, catálogo, estoque, pedidos e pagamentos reunidos em um único painel.',
  },
  {
    label: 'Formatos de entrada',
    detail: 'Implantação com autonomia da equipe ou com acompanhamento de especialista.',
  },
]
</script>

<template>
  <section id="produtos" class="home-section solutions-chapter" aria-labelledby="produtos-titulo">
    <div class="site-container home-section__container">
      <article class="solutions-diptych">
        <div class="solutions-diptych__copy">
          <h2 id="produtos-titulo" class="home-section__title" data-editorial-reveal>
            Elínea E-commerce
          </h2>
          <p class="solutions-diptych__lead" data-editorial-reveal data-editorial-delay="0.06">
            O primeiro módulo ativo da Elínea. Estrutura dedicada para empresas que precisam operar vendas online com marca própria e gestão organizada.
          </p>

          <dl class="solutions-ledger" data-editorial-stagger>
            <div v-for="item in highlights" :key="item.label" class="solutions-ledger__row">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.detail }}</dd>
            </div>
          </dl>

          <div class="solutions-diptych__action" data-editorial-reveal>
            <MarketingTextButton class="solutions-diptych__link" tone="light" href="/e-commerce">
              Conhecer o E-commerce
            </MarketingTextButton>
          </div>
        </div>

        <figure class="solutions-diptych__media" data-editorial-parallax>
          <img
            class="solutions-diptych__photo"
            :src="shopPhoto"
            alt="Proprietário de torrefação conferindo pedidos online no notebook ao lado de pacotes de café na balança"
            width="1200"
            height="896"
            loading="lazy"
          >
        </figure>
      </article>
    </div>
  </section>
</template>

<style scoped>
.solutions-chapter {
  --elinea-marketing-text-button-icon: var(--green-bright);
  --elinea-marketing-text-button-focus: var(--green-bright);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.solutions-diptych {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;
}

.solutions-diptych__copy {
  min-width: 0;
}

.solutions-diptych__copy .home-section__title {
  color: var(--white);
}

.solutions-diptych__lead {
  max-width: 44ch;
  margin-top: 1.25rem;
  color: rgba(255, 255, 255, 0.78);
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

.solutions-ledger {
  margin: clamp(2rem, 3.5vw, 3rem) 0 0;
  padding: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.solutions-ledger__row {
  display: grid;
  gap: 0.3rem;
  padding-block: 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.solutions-ledger__row dt {
  color: var(--green-bright);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 600;
  line-height: 1.4;
}

.solutions-ledger__row dd {
  margin: 0;
  max-width: 44ch;
  color: rgba(255, 255, 255, 0.82);
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.55;
}

.solutions-diptych__action {
  margin-top: 2rem;
}

.solutions-diptych__link {
  font-size: var(--home-type-sm, 0.875rem);
}

.solutions-diptych__media {
  position: relative;
  margin: 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #14221f;
}

.solutions-diptych__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 56% 26%;
  will-change: transform;
}

@media (min-width: 1024px) {
  .solutions-diptych {
    grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
    gap: clamp(3rem, 5.5vw, 6rem);
  }

  .solutions-diptych__media {
    aspect-ratio: 4 / 3;
  }
}
</style>
