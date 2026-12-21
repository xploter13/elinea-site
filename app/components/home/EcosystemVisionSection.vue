<script setup lang="ts">
import merchantPhoto from '~/assets/images/elinea-merchant-operation.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'

defineProps<{ aboutPage?: boolean }>()
</script>

<template>
  <section v-if="aboutPage" id="nossa-visao" class="institutional-band" aria-labelledby="visao-titulo">
    <div class="site-container institutional-split">
      <div>
        <p class="site-label">Nossa visão</p>
        <h2 id="visao-titulo" class="site-title">Tecnologia que acompanha quem empreende.</h2>
        <p class="site-copy">Queremos resolver mais etapas da rotina de quem empreende. A Elínea AI, voltada à pesquisa e à prospecção comercial, é uma das frentes em desenvolvimento.</p>
      </div>
      <img class="institutional-photo" :src="merchantPhoto" alt="Sapateiro em sua oficina, com um sapato nas mãos" width="2400" height="1602" loading="lazy">
    </div>
  </section>

  <section v-else id="nossa-visao" class="home-section vision-chapter" aria-labelledby="visao-titulo">
    <div class="site-container home-section__container">
      <div class="vision-chapter__header">
        <h2 id="visao-titulo" class="home-section__title" data-editorial-reveal>
          Uma plataforma preparada para o futuro.
        </h2>
        <p class="vision-chapter__intro" data-editorial-reveal data-editorial-delay="0.06">
          O ecossistema começou pelo módulo de vendas online e avança para atender novas etapas da operação empresarial sobre a mesma estrutura.
        </p>
      </div>

      <span class="vision-chapter__rule" aria-hidden="true" data-editorial-rule />

      <div class="vision-chapter__grid" data-editorial-stagger>
        <article class="vision-chapter__col vision-chapter__col--today">
          <div class="vision-chapter__head">
            <h3 class="vision-chapter__name">Elínea E-commerce</h3>
            <p class="vision-chapter__status vision-chapter__status--active">Módulo ativo</p>
          </div>
          <p class="vision-chapter__text">
            Estrutura disponível hoje para empresas operarem vendas online com identidade própria, catálogo, estoque, pedidos e pagamentos em um painel dedicado.
          </p>
          <MarketingTextButton class="vision-chapter__link" href="/sobre">
            Saiba mais sobre a Elínea
          </MarketingTextButton>
        </article>

        <article class="vision-chapter__col vision-chapter__col--future">
          <div class="vision-chapter__head">
            <h3 class="vision-chapter__name">Elínea AI</h3>
            <p class="vision-chapter__status">Em desenvolvimento</p>
          </div>
          <p class="vision-chapter__text">
            Próximo módulo do ecossistema, em construção para apoiar equipes comerciais na pesquisa de empresas, qualificação de oportunidades e preparo de abordagens com revisão humana.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.vision-chapter {
  background: var(--paper);
}

.vision-chapter__header {
  display: grid;
  gap: 1.25rem 3rem;
  align-items: end;
}

.vision-chapter__header .home-section__title {
  max-width: 14ch;
}

.vision-chapter__intro {
  max-width: 46ch;
  color: var(--muted);
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

.vision-chapter__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-top: clamp(2.5rem, 4.5vw, 4rem);
  background: var(--line);
}

.vision-chapter__grid {
  display: grid;
  gap: clamp(2rem, 4vw, 3.5rem);
  padding-top: clamp(2rem, 3.5vw, 3rem);
}

.vision-chapter__col {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 0.9rem;
}

.vision-chapter__col--future {
  padding-top: clamp(2rem, 3.5vw, 2.5rem);
  border-top: 1px solid var(--line);
}

.vision-chapter__head {
  display: grid;
  gap: 0.25rem;
}

.vision-chapter__name {
  color: var(--ink);
  font-size: var(--home-type-body, 1.0625rem);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.vision-chapter__status {
  color: var(--muted);
  font-size: var(--home-type-sm, 0.875rem);
  font-weight: 500;
  line-height: 1.4;
}

.vision-chapter__status--active {
  color: #076947;
  font-weight: 600;
}

.vision-chapter__text {
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--home-type-body, 1.0625rem);
  line-height: 1.62;
}

.vision-chapter__link {
  margin-top: 0.35rem;
  font-size: var(--home-type-sm, 0.875rem);
}

@media (min-width: 900px) {
  .vision-chapter__header {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }

  .vision-chapter__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
  }

  .vision-chapter__col--today {
    padding-right: clamp(2.5rem, 5vw, 5rem);
  }

  .vision-chapter__col--future {
    padding-top: 0;
    padding-left: clamp(2.5rem, 5vw, 5rem);
    border-top: 0;
    border-left: 1px solid var(--line);
  }
}
</style>
