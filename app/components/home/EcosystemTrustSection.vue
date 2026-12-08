<script setup lang="ts">
import { MarketingTextButton } from '@elinea/ui/marketing'
</script>

<template>
  <section id="seguranca" class="trust-section" aria-labelledby="seguranca-titulo">
    <div class="site-container home-section__container">
      <div class="trust-section__panel">
        <header class="trust-section__header">
          <h2 id="seguranca-titulo">Segurança e confiabilidade</h2>
          <MarketingTextButton href="/privacidade">Política de privacidade</MarketingTextButton>
        </header>
        <div class="trust-section__details">
          <article>
            <h3>Acesso por empresa</h3>
            <p>O Hub organiza os acessos por empresa e respeita as permissões de cada membro da equipe.</p>
          </article>
          <article>
            <h3>Dados sob responsabilidade de cada produto</h3>
            <p>Cada solução gerencia seus dados. As integrações seguem as permissões dos produtos envolvidos.</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-section {
  padding-block: 0 clamp(2rem, 4vw, 3.5rem);
  background: var(--warm-white);
}

.trust-section__panel {
  padding: clamp(1.5rem, 3.5vw, 3rem);
  border-radius: var(--radius);
  background: var(--green-light);
}

.trust-section__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 1.5rem;
}

.trust-section h2 {
  font-size: clamp(1.5rem, 2.6vw, 2.125rem);
  line-height: 1.15;
  letter-spacing: -.035em;
}

.trust-section__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem clamp(2rem, 7vw, 6rem);
  margin-top: 1.5rem;
}

.trust-section__details h3 { font-size: 1.0625rem; line-height: 1.35; }
.trust-section__details p { max-width: 46ch; margin-top: .5rem; color: var(--ink-2); line-height: 1.6; }

@media (max-width: 640px) {
  .trust-section__details { grid-template-columns: 1fr; }
}
</style>
