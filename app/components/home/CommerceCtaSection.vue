<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Compass, Store } from '@lucide/vue'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const startPaths = [
  {
    icon: Store,
    title: 'Comece com autonomia',
    description: 'Escolha o plano online, ative sua loja e configure catálogo e pagamentos no seu ritmo.',
    href: '/e-commerce/contratar-loja',
    action: 'Contratar online',
  },
  {
    icon: Compass,
    title: 'Implantação acompanhada',
    description: 'Alinhe migração, integrações e entrada no ar junto com nossa equipe.',
    href: '/contato',
    action: 'Conversar com a equipe',
  },
]
</script>

<template>
  <section ref="sectionRoot" class="ecom-cta" aria-labelledby="ecom-cta-titulo">
    <div class="site-container ecom-cta__container">
      <div class="ecom-cta__layout">
        <div class="ecom-cta__lead" data-editorial-reveal>
          <h2 id="ecom-cta-titulo" class="ecom-cta__title">
            Seu negócio pode vender melhor.
          </h2>
          <p class="ecom-cta__copy">
            Comece com uma estrutura simples hoje e evolua sem trocar de plataforma amanhã.
          </p>

          <div class="ecom-cta__actions">
            <MarketingButton variant="primary" href="/e-commerce/contratar-loja">
              Contratar loja
              <template #icon>
                <ArrowRight :size="17" aria-hidden="true" />
              </template>
            </MarketingButton>
            <MarketingTextButton tone="light" href="mailto:contato@elinea.com.br">
              Falar com especialista
            </MarketingTextButton>
          </div>
        </div>

        <div class="ecom-cta__paths" data-editorial-stagger>
          <NuxtLink
            v-for="item in startPaths"
            :key="item.title"
            :to="item.href"
            class="ecom-cta__path"
          >
            <div class="ecom-cta__path-top">
              <span class="ecom-cta__path-icon" aria-hidden="true">
                <component :is="item.icon" :size="20" :stroke-width="1.8" />
              </span>
              <ArrowUpRight :size="18" class="ecom-cta__path-arrow" aria-hidden="true" />
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <span class="ecom-cta__path-action">{{ item.action }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecom-cta {
  --cta-heading: clamp(2.4rem, 4.8vw, 4.25rem);
  --cta-body: 1.0625rem;
  --cta-sm: 0.875rem;
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
  padding-block: clamp(5rem, 9.5vw, 8.5rem);
  background: var(--ink);
  color: #f4f7f5;
}

.ecom-cta__container {
  max-width: 1280px;
}

.ecom-cta__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;
}

.ecom-cta__title {
  max-width: 12ch;
  color: #ffffff;
  font-size: var(--cta-heading);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.ecom-cta__copy {
  max-width: 40ch;
  margin-top: 1.4rem;
  color: rgba(244, 247, 245, 0.74);
  font-size: var(--cta-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-cta__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 1.75rem;
  margin-top: 2.25rem;
}

.ecom-cta__paths {
  display: grid;
  gap: 1rem;
}

.ecom-cta__path {
  display: flex;
  flex-direction: column;
  padding: 1.65rem 1.75rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.045);
  color: inherit;
  text-decoration: none;
  transition: background-color 0.24s ease;
}

.ecom-cta__path:hover {
  background: #0d3a2c;
}

.ecom-cta__path:focus-visible {
  outline: 2px solid var(--green-bright);
  outline-offset: 2px;
}

.ecom-cta__path-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.ecom-cta__path-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
  background: rgba(92, 221, 164, 0.12);
  color: var(--green-bright);
  transition: background-color 0.24s ease, color 0.24s ease;
}

.ecom-cta__path:hover .ecom-cta__path-icon {
  background: #067e51;
  color: #ffffff;
}

.ecom-cta__path-arrow {
  color: rgba(244, 247, 245, 0.45);
  transition: color 0.24s ease, transform 0.24s ease;
}

.ecom-cta__path:hover .ecom-cta__path-arrow {
  color: var(--green-bright);
  transform: translate(2px, -2px);
}

.ecom-cta__path h3 {
  margin-top: 1.25rem;
  color: #ffffff;
  font-size: var(--cta-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.ecom-cta__path p {
  margin-top: 0.45rem;
  color: rgba(244, 247, 245, 0.7);
  font-size: var(--cta-sm);
  line-height: 1.56;
  max-width: 40ch;
}

.ecom-cta__path-action {
  margin-top: 1.15rem;
  color: var(--green-bright);
  font-size: var(--cta-sm);
  font-weight: 600;
}

@media (min-width: 960px) {
  .ecom-cta__layout {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: clamp(3rem, 6vw, 5.5rem);
  }
}

@media (max-width: 560px) {
  .ecom-cta__actions {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-cta__path,
  .ecom-cta__path-icon,
  .ecom-cta__path-arrow {
    transition: none;
  }

  .ecom-cta__path:hover .ecom-cta__path-arrow {
    transform: none;
  }
}
</style>
