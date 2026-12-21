<script setup lang="ts">
import { MarketingTextButton } from '@elinea/ui/marketing'

const principles = [
  {
    title: 'Acessos por empresa no Hub',
    description: 'O Elínea Hub organiza os acessos por empresa e respeita as permissões definidas para cada perfil da equipe.',
  },
  {
    title: 'Autonomia de dados por módulo',
    description: 'Cada módulo gerencia seus próprios dados e regras de forma independente, preservando a previsibilidade da operação.',
  },
]
</script>

<template>
  <section id="seguranca" class="home-section trust-chapter" aria-labelledby="seguranca-titulo">
    <div class="site-container home-section__container trust-chapter__layout">
      <div class="trust-chapter__lead" data-editorial-reveal>
        <h2 id="seguranca-titulo" class="home-section__title">Segurança e confiabilidade.</h2>
        <MarketingTextButton class="trust-chapter__link" tone="light" href="/privacidade">
          Política de privacidade
        </MarketingTextButton>
      </div>

      <div class="trust-chapter__principles" data-editorial-stagger>
        <article v-for="item in principles" :key="item.title" class="trust-chapter__item">
          <span class="trust-chapter__rule" aria-hidden="true" data-editorial-rule />
          <h3 class="trust-chapter__item-title">{{ item.title }}</h3>
          <p class="trust-chapter__item-text">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-chapter {
  --elinea-marketing-text-button-icon: var(--green-bright);
  --elinea-marketing-text-button-focus: var(--green-bright);
  background: #073D2A;
  color: #e0ebe5;
}

.trust-chapter__layout {
  display: grid;
  gap: clamp(2.25rem, 4.5vw, 4rem);
  align-items: start;
}

.trust-chapter__lead {
  display: grid;
  justify-items: start;
  gap: 1.5rem;
}

.trust-chapter__lead .home-section__title {
  max-width: 13ch;
  color: var(--paper);
}

.trust-chapter__link {
  font-size: var(--home-type-sm, 0.875rem);
}

.trust-chapter__principles {
  display: grid;
  gap: clamp(1.75rem, 3.5vw, 3rem);
}

.trust-chapter__item {
  display: grid;
  align-content: start;
  gap: 0.65rem;
}

.trust-chapter__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.65rem;
}

.trust-chapter__item-title {
  color: var(--paper);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.trust-chapter__item-text {
  max-width: 38ch;
  color: #d4e6dd;
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

@media (min-width: 768px) {
  .trust-chapter__principles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .trust-chapter__layout {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(3rem, 5.5vw, 6rem);
    align-items: end;
  }
}
</style>
