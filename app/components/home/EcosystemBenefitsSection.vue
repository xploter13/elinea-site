<template>
  <section id="para-sua-empresa" class="home-section company-benefits" aria-labelledby="empresa-titulo">
    <div class="site-container home-section__container company-benefits__layout">
      <header>
        <p class="home-section__label">Para sua empresa</p>
        <h2 id="empresa-titulo" class="home-section__title">Sua empresa pode começar com um produto</h2>
      </header>

      <div class="company-benefits__story">
        <p>Uma pequena empresa começa com a solução de que precisa hoje. Quando alguém entra na equipe, a empresa organiza no Hub quem pode acessar os produtos vinculados à conta.</p>
        <p>Se surgir outra necessidade, ela pode adotar mais uma solução e ativar as integrações disponíveis que ajudem no trabalho da equipe.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.company-benefits { background: var(--warm-white); }

.company-benefits__layout {
  display: grid;
  gap: 1.25rem;
}

.company-benefits__layout header { max-width: 34rem; }

.company-benefits__story {
  max-width: 49ch;
  font-size: clamp(1.0625rem, 1.7vw, 1.25rem);
  line-height: 1.65;
}

.company-benefits__story p + p {
  margin-top: 1rem;
  color: var(--muted);
}

@media (min-width: 768px) {
  .company-benefits__layout {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: clamp(2.75rem, 8vw, 8rem);
    align-items: start;
  }

  .company-benefits__story { margin-top: clamp(2.5rem, 5vw, 4.5rem); }
}
</style>
