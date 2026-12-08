<template>
  <section id="para-sua-empresa" class="home-section company-benefits" aria-labelledby="empresa-titulo">
    <div class="site-container home-section__container company-benefits__layout">
      <header>
        <p class="home-section__label">Para sua empresa</p>
        <h2 id="empresa-titulo" class="home-section__title">Da primeira solução à rotina em equipe</h2>
        <p class="company-benefits__intro">Imagine uma marca de produtos artesanais que quer vender online. Veja como ela pode usar a Elínea conforme a operação cresce.</p>
      </header>

      <ol class="company-benefits__story" role="list">
        <li>
          <p class="company-benefits__phase">Ao começar</p>
          <div>
            <h3>Coloca a loja no ar</h3>
            <p>A empresa contrata o Elínea E-commerce para começar a vender online. Pode usar esse produto sozinho.</p>
          </div>
        </li>
        <li>
          <p class="company-benefits__phase">Com a equipe crescendo</p>
          <div>
            <h3>Organiza os acessos pelo Hub</h3>
            <p>Quando alguém entra na equipe, a empresa adiciona essa pessoa como membro no Hub. Ali, a equipe encontra os produtos vinculados à empresa.</p>
          </div>
        </li>
        <li>
          <p class="company-benefits__phase">Quando surge outra necessidade</p>
          <div>
            <h3>Acrescenta uma solução</h3>
            <p>A empresa pode continuar usando a loja enquanto adota outro produto. Se houver uma integração útil entre as soluções, pode ativá-la.</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.company-benefits { background: var(--warm-white); }

.company-benefits__layout {
  display: grid;
  gap: clamp(2rem, 5vw, 4.25rem) 0;
}

.company-benefits__intro {
  max-width: 48ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.35vw, 1.1875rem);
  line-height: 1.65;
}

.company-benefits__story {
  display: grid;
  gap: clamp(1.75rem, 4vw, 3rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.company-benefits__story li {
  display: grid;
  align-items: start;
  gap: .35rem 1.75rem;
}

.company-benefits__phase {
  color: #076947;
  font-size: .875rem;
  font-weight: 600;
  line-height: 1.45;
}

.company-benefits__story h3 {
  font-size: clamp(1.25rem, 1.8vw, 1.625rem);
  line-height: 1.2;
  letter-spacing: -.025em;
}

.company-benefits__story h3 + p {
  max-width: 49ch;
  margin-top: .5rem;
  color: var(--muted);
  line-height: 1.6;
}

@media (min-width: 768px) {
  .company-benefits__story li {
    grid-template-columns: minmax(8.5rem, 1fr) minmax(0, 3.2fr);
    align-items: baseline;
  }
}

@media (min-width: 1024px) {
  .company-benefits__layout {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .company-benefits__layout header { grid-column: 1 / 8; }
  .company-benefits__story { grid-column: 4 / -1; }
}
</style>
