<script setup lang="ts">
import { ArrowUpRight, Bot, CircleCheck, Store } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

const solutions = [
  {
    number: '01',
    icon: Store,
    name: 'Elínea E-commerce',
    status: 'Disponível para contratar',
    description: 'Sua loja online, catálogo, pedidos e pagamentos em uma operação simples de acompanhar.',
    href: '/e-commerce',
    action: 'Conhecer E-commerce',
    className: 'is-ready',
  },
  {
    number: '02',
    icon: Bot,
    name: 'Elínea AI',
    status: 'Em desenvolvimento',
    description: 'Uma nova frente para pesquisa e prospecção comercial, construída para apoiar decisões com revisão humana.',
    href: '/elinea-ai',
    action: 'Acompanhar a solução',
    className: 'is-building',
  },
]
</script>

<template>
  <section id="produtos" class="ecosystem-solutions" aria-labelledby="ecosystem-solutions-heading">
    <div class="site-container ecosystem-solutions__layout">
      <div class="ecosystem-solutions__intro reveal-copy">
        <p class="site-label">Uma base. Diferentes caminhos.</p>
        <h2 id="ecosystem-solutions-heading" class="site-title">Escolha o próximo movimento.</h2>
        <p class="site-copy">Cada solução resolve uma parte importante do negócio. Juntas, elas formam uma experiência mais conectada — sem obrigar você a mudar tudo de uma vez.</p>
        <div class="ecosystem-solutions__foundation">
          <CircleCheck :size="18" aria-hidden="true" />
          <span><strong>Elínea Hub</strong> organiza o acesso e mantém o ecossistema próximo de você.</span>
        </div>
      </div>

      <div class="ecosystem-solutions__list">
        <article v-for="solution in solutions" :key="solution.name" class="ecosystem-solution" :class="solution.className">
          <div class="ecosystem-solution__number">{{ solution.number }}</div>
          <div class="ecosystem-solution__icon"><component :is="solution.icon" :size="24" aria-hidden="true" /></div>
          <div class="ecosystem-solution__body">
            <div class="ecosystem-solution__heading">
              <h3>{{ solution.name }}</h3>
              <span>{{ solution.status }}</span>
            </div>
            <p>{{ solution.description }}</p>
            <MarketingTextButton :href="solution.href" tone="dark">
              {{ solution.action }}
              <template #icon><ArrowUpRight :size="16" aria-hidden="true" /></template>
            </MarketingTextButton>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecosystem-solutions {
  background: var(--green-light);
  padding-block: clamp(5.5rem, 10vw, 9rem);
}

.ecosystem-solutions__layout {
  display: grid;
  grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr);
  gap: clamp(3rem, 9vw, 9rem);
  align-items: start;
}

.ecosystem-solutions__intro {
  position: sticky;
  top: 7rem;
}

.ecosystem-solutions__intro .site-title {
  max-width: 8ch;
  font-size: clamp(3.2rem, 6vw, 6rem);
}

.ecosystem-solutions__foundation {
  display: flex;
  max-width: 28rem;
  align-items: flex-start;
  gap: .7rem;
  margin-top: 2.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
  color: var(--ink-2);
  font-size: .9rem;
  line-height: 1.55;
}

.ecosystem-solutions__foundation svg { flex: 0 0 auto; color: var(--green); }

.ecosystem-solutions__list {
  border-top: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
}

.ecosystem-solution {
  display: grid;
  grid-template-columns: 2.5rem 3.5rem minmax(0, 1fr);
  gap: 1.25rem;
  padding-block: 2rem 2.25rem;
  border-bottom: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
}

.ecosystem-solution__number,
.ecosystem-solution__heading span {
  color: var(--muted);
  font-size: .76rem;
  font-weight: 600;
  letter-spacing: .02em;
}

.ecosystem-solution__icon {
  display: grid;
  width: 3.25rem;
  height: 3.25rem;
  place-items: center;
  border-radius: .85rem;
  background: var(--ink);
  color: var(--green-bright);
}

.is-building .ecosystem-solution__icon {
  background: rgba(255, 255, 255, .55);
  color: var(--ink);
}

.ecosystem-solution__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .65rem 1rem;
}

.ecosystem-solution h3 {
  font-size: clamp(1.35rem, 2vw, 2rem);
  letter-spacing: -.035em;
}

.ecosystem-solution p {
  max-width: 43rem;
  margin-top: .65rem;
  color: var(--muted);
  line-height: 1.65;
}

.ecosystem-solution :deep(.marketing-text-button) { margin-top: 1.15rem; }

@media (max-width: 900px) {
  .ecosystem-solutions__layout { grid-template-columns: 1fr; gap: 3.5rem; }
  .ecosystem-solutions__intro { position: static; max-width: 42rem; }
  .ecosystem-solutions__intro .site-title { max-width: 10ch; }
}

@media (max-width: 560px) {
  .ecosystem-solution { grid-template-columns: 2rem 3.25rem minmax(0, 1fr); gap: .75rem; }
  .ecosystem-solution__icon { width: 3rem; height: 3rem; }
  .ecosystem-solution__number { padding-top: .15rem; }
}
</style>
