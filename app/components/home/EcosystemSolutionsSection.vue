<script setup lang="ts">
import shopPhoto from '~/assets/images/elinea-platform-hero-documental.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'
</script>

<template>
  <section id="produtos" class="home-section" aria-labelledby="produtos-titulo">
    <div class="site-container home-section__container">
      <article class="product-feature">
        <div class="product-feature__details">
          <p class="product-feature__status">Disponível para contratação</p>
          <h2 id="produtos-titulo" class="home-section__title">Elínea <span>E-commerce</span></h2>
          <p>Monte uma loja online com a sua marca e acompanhe catálogo, estoque, pedidos e pagamentos no painel da loja.</p>
          <MarketingTextButton class="product-feature__link" href="/e-commerce">Conhecer o E-commerce</MarketingTextButton>
        </div>
        <img
          class="product-feature__photo"
          :src="shopPhoto"
          alt="Comerciante usando um notebook no balcão de uma loja de roupas"
          width="1672"
          height="941"
          loading="lazy"
        >
      </article>
    </div>
  </section>
</template>

<style scoped>
.product-feature {
  --home-section-title-size: clamp(1.875rem, 3vw, 3rem);
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  align-items: stretch;
  overflow: clip;
  border-radius: var(--radius);
  background: var(--green-light);
}

.product-feature h2 span { white-space: nowrap; }

.product-feature__details {
  align-self: center;
  padding: clamp(1.5rem, 4.5vw, 4.25rem);
}

.product-feature__photo {
  width: 100%;
  height: 100%;
  min-height: 0;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 65% center;
}

.product-feature h2 + p {
  max-width: 36ch;
  margin-top: 1rem;
  color: var(--ink-2);
  line-height: 1.65;
}

.product-feature__status {
  margin-bottom: .85rem;
  color: #076947;
  font-size: .875rem;
  font-weight: 600;
}

.product-feature__link { margin-top: 1.25rem; }

@media (max-width: 720px) {
  .product-feature { grid-template-columns: 1fr; }
  .product-feature__photo { aspect-ratio: 16 / 10; }
}
</style>
