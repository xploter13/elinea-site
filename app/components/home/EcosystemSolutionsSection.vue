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
  --home-section-title-size: clamp(2rem, 3.4vw, 3.5rem);
  display: grid;
  isolation: isolate;
}

.product-feature h2 span { white-space: nowrap; }

.product-feature__details {
  z-index: 1;
  min-width: 0;
  padding: clamp(1.5rem, 3.5vw, 3.5rem);
  background: var(--green-light);
}

.product-feature__photo {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: 66% center;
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

@media (min-width: 900px) {
  .product-feature {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    grid-template-rows: minmax(2rem, 1fr) auto clamp(1.25rem, 3vw, 2.75rem);
  }

  .product-feature__details {
    grid-area: 2 / 1 / 4 / 6;
    align-self: end;
  }

  .product-feature__photo {
    grid-area: 1 / 4 / 3 / -1;
    align-self: start;
    aspect-ratio: 16 / 9;
  }
}
</style>
