<script setup lang="ts">
import shopPhoto from '~/assets/images/elinea-loja-especializada-documental.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'

const steps = [
  {
    title: 'Escolha uma solução',
    description: 'Comece com o produto que atende à necessidade da sua empresa hoje.',
  },
  {
    title: 'Encontre seus produtos no Hub',
    description: 'O Elínea Hub reúne o acesso aos produtos vinculados à sua empresa.',
  },
  {
    title: 'Conecte quando precisar',
    description: 'Ative as integrações disponíveis que fizerem sentido para a sua operação.',
  },
]

const heading = ref<HTMLElement | null>(null)
const outline = ref<HTMLElement | null>(null)
let stopMotion: (() => void) | undefined

onMounted(async () => {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  if (!heading.value || !outline.value) return

  const trigger = heading.value
  const word = outline.value
  gsap.registerPlugin(ScrollTrigger)
  const motion = gsap.matchMedia()

  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(word, { x: '12vw' }, {
      x: '-12vw',
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  stopMotion = () => motion.revert()
})

onBeforeUnmount(() => stopMotion?.())
</script>

<template>
  <section id="ecossistema" class="home-section ecosystem-overview" aria-labelledby="ecossistema-titulo">
    <div class="site-container home-section__container">
      <header ref="heading" class="ecosystem-overview__intro">
        <span ref="outline" class="ecosystem-overview__outline" aria-hidden="true">Nosso ecossistema</span>
        <div class="ecosystem-overview__headline">
          <h2 id="ecossistema-titulo">Soluções independentes,<br class="ecosystem-overview__break"> uma base em comum</h2>
          <p>Produtos que sua empresa pode usar separadamente e conectar quando precisar.</p>
        </div>
      </header>
    </div>

    <div class="ecosystem-overview__feature">
      <img
        class="ecosystem-overview__photo"
        :src="shopPhoto"
        alt="Comerciante organizando produtos na prateleira"
        width="1675"
        height="939"
        loading="lazy"
      >
      <div class="ecosystem-overview__details">
        <ol class="ecosystem-overview__steps" role="list">
          <li v-for="(step, index) in steps" :key="step.title">
            <span class="ecosystem-overview__number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </li>
        </ol>
        <MarketingTextButton class="ecosystem-overview__link" tone="light" href="/ecossistema">
          Conhecer o ecossistema
        </MarketingTextButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecosystem-overview {
  --ecosystem-guide: color-mix(in srgb, var(--ink-2) 9%, transparent);
  overflow: clip;
  background:
    linear-gradient(var(--ecosystem-guide), var(--ecosystem-guide)) 15% 0 / 1px 100% no-repeat,
    linear-gradient(var(--ecosystem-guide), var(--ecosystem-guide)) 50% 0 / 1px 100% no-repeat,
    linear-gradient(var(--ecosystem-guide), var(--ecosystem-guide)) 85% 0 / 1px 100% no-repeat,
    var(--paper);
}

.ecosystem-overview__intro {
  position: relative;
  isolation: isolate;
  margin-bottom: clamp(2rem, 5vw, 4.5rem);
  padding-top: clamp(3.25rem, 10vw, 10rem);
}

.ecosystem-overview__outline {
  position: absolute;
  z-index: -1;
  top: clamp(1rem, 4vw, 4rem);
  left: -8%;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in srgb, var(--ink-2) 22%, transparent);
  font-size: clamp(2.75rem, 8vw, 8.5rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -.055em;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}

.ecosystem-overview__headline h2 {
  color: var(--ink-2);
  font-size: clamp(2.25rem, 4.8vw, 6rem);
  line-height: 1.04;
  letter-spacing: -.045em;
}

.ecosystem-overview__headline p {
  max-width: 39ch;
  margin-top: clamp(1rem, 2.25vw, 2rem);
  color: var(--ink-2);
  font-size: clamp(1.125rem, 2.1vw, 1.75rem);
  line-height: 1.4;
}

.ecosystem-overview__break { display: none; }

@media (min-width: 1000px) {
  .ecosystem-overview__break { display: initial; }
}

.ecosystem-overview__feature {
  --elinea-marketing-text-button-icon: var(--white);
  --elinea-marketing-text-button-focus: var(--white);
  isolation: isolate;
  position: relative;
  display: grid;
  width: min(100% - 2 * var(--gutter), 1800px);
  margin-inline: auto;
}

.ecosystem-overview__feature::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--green);
}

.ecosystem-overview__photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: 57% center;
}

.ecosystem-overview__details {
  align-self: center;
  padding: clamp(1.25rem, 4vw, 5rem);
  color: var(--white);
}

.ecosystem-overview__steps {
  display: grid;
  gap: clamp(1.5rem, 2.35vw, 2.75rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ecosystem-overview__steps li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(.65rem, 1.5vw, 1.75rem);
}

.ecosystem-overview__number {
  min-width: 1.35em;
  color: transparent;
  -webkit-text-stroke: 1px var(--white);
  font-size: clamp(1.75rem, 3.45vw, 4rem);
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.05em;
}

.ecosystem-overview__steps h3 {
  color: inherit;
  font-size: clamp(1.0625rem, 1.7vw, 2rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -.035em;
}

.ecosystem-overview__steps p {
  max-width: 47ch;
  margin-top: .375rem;
  font-size: clamp(1.0625rem, 1.15vw, 1.25rem);
  line-height: 1.5;
}

.ecosystem-overview__link {
  margin-top: 1.25rem;
  font-size: .9375rem;
}

@media (min-width: 768px) {
  .ecosystem-overview__intro { margin-left: 7%; }
}

@media (min-width: 1000px) {
  .ecosystem-overview__feature {
    grid-template-columns: 14% 32% minmax(0, 1fr);
    align-items: center;
    width: min(95%, 1800px);
  }

  .ecosystem-overview__feature::before { inset-block: clamp(2.25rem, 5vw, 6rem); }

  .ecosystem-overview__photo {
    grid-column: 2;
    aspect-ratio: 5 / 7;
  }

  .ecosystem-overview__details {
    grid-column: 3;
    padding-block: clamp(3.75rem, 7vw, 8rem);
  }
}
</style>
