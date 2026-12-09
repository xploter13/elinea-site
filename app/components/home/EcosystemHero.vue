<script setup lang="ts">
import heroPhoto from '~/assets/images/elinea-inst-hero.webp'
import { ArrowRight } from '@lucide/vue'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
</script>

<template>
  <section id="inicio" class="ecosystem-hero" aria-labelledby="hero-titulo">
    <div class="ecosystem-hero__copy">
      <h1 id="hero-titulo">Soluções<br>conectadas.</h1>
      <p>A Elínea reúne produtos digitais que funcionam de forma independente e podem se conectar conforme sua empresa cresce.</p>
      <div class="ecosystem-hero__actions">
        <MarketingButton variant="primary" href="/ecossistema">
          Conhecer o ecossistema
          <template #icon><ArrowRight :size="17" aria-hidden="true" /></template>
        </MarketingButton>
        <MarketingTextButton tone="light" href="/solucoes">Ver soluções</MarketingTextButton>
      </div>
    </div>
    <div class="ecosystem-hero__media">
      <img
        :src="heroPhoto"
        alt="Duas pessoas analisando decisões de negócio com um notebook em um escritório contemporâneo iluminado por luz natural"
        width="1600"
        height="1200"
        fetchpriority="high"
      >
    </div>
  </section>
</template>

<style scoped>
.ecosystem-hero {
  --elinea-marketing-text-button-icon: var(--green-bright);
  --elinea-marketing-text-button-focus: var(--green-bright);
  display: grid;
  padding-top: 68px;
  background: #073D2A;
  color: var(--paper);
}

.ecosystem-hero__copy {
  align-self: center;
  padding: clamp(2.75rem, 7vw, 7rem) var(--gutter);
}

.ecosystem-hero h1 {
  color: inherit;
  font-size: clamp(2.625rem, 12vw, 5.5rem);
  line-height: .96;
  letter-spacing: -.055em;
}

.ecosystem-hero__copy p {
  max-width: 39ch;
  margin-top: clamp(1rem, 2.1vw, 2rem);
  color: #e0ebe5;
  font-size: clamp(1rem, 1.35vw, 1.25rem);
  line-height: 1.6;
}

.ecosystem-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem 1.5rem;
  margin-top: clamp(1.25rem, 2.5vw, 2.5rem);
}

.ecosystem-hero__actions :deep(a:focus-visible) {
  outline: 2px solid var(--green-bright);
  outline-offset: 4px;
}

.ecosystem-hero__media {
  position: relative;
  aspect-ratio: 4 / 3;
}

.ecosystem-hero__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 54% 46%;
}

@media (min-width: 768px) {
  .ecosystem-hero {
    grid-template-columns: minmax(0, 1.06fr) minmax(0, 1fr);
    min-height: 100svh;
    padding-top: 76px;
  }

  .ecosystem-hero h1 { font-size: clamp(3rem, 7vw, 8.75rem); }
  .ecosystem-hero__media { aspect-ratio: auto; }
}

@media (min-width: 1080px) {
  .ecosystem-hero__copy { text-align: right; }
  .ecosystem-hero__copy p { margin-left: auto; }
  .ecosystem-hero__actions { justify-content: flex-end; }
}
</style>
