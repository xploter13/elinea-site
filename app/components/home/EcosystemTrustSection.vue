<script setup lang="ts">
import { MarketingTextButton } from '@elinea/ui/marketing'
</script>

<template>
  <section id="seguranca" class="trust-section" aria-labelledby="seguranca-titulo">
    <div class="site-container home-section__container trust-section__content">
      <h2 id="seguranca-titulo">Segurança e confiabilidade</h2>
      <p>O Hub organiza acessos por empresa e respeita as permissões de cada membro. Cada produto gerencia seus próprios dados.</p>
      <MarketingTextButton href="/privacidade">Política de privacidade</MarketingTextButton>
    </div>
  </section>
</template>

<style scoped>
.trust-section {
  padding-block: clamp(1.5rem, 2.7vw, 2.5rem);
  background: var(--green-light);
}

.trust-section__content {
  display: grid;
  justify-items: start;
  gap: .75rem;
}

.trust-section h2 {
  max-width: 22ch;
  font-size: clamp(1.25rem, 1.7vw, 1.5rem);
  line-height: 1.2;
  letter-spacing: -.025em;
  text-wrap: balance;
}

.trust-section p {
  max-width: 52ch;
  color: var(--ink-2);
  line-height: 1.55;
}

@media (min-width: 900px) {
  .trust-section__content {
    grid-template-columns: minmax(0, .8fr) minmax(0, 1.65fr) auto;
    align-items: center;
    gap: clamp(1.5rem, 4vw, 4rem);
  }
}
</style>
