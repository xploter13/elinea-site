<script setup lang="ts">
import { Check, CreditCard, MessageCircle, Package, ShoppingBag } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

const sectionRoot = ref<HTMLElement | null>(null)
const timelineRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)

useHomeEditorialMotion(sectionRoot)

const steps = [
  {
    number: '01',
    icon: ShoppingBag,
    label: 'Pedido realizado',
    detail: 'A vitrine registra itens, entrega e condições comerciais no mesmo momento.',
    value: 'R$ 129,90',
    done: false,
  },
  {
    number: '02',
    icon: CreditCard,
    label: 'Pagamento aprovado',
    detail: 'A confirmação do meio escolhido libera automaticamente a próxima etapa.',
    value: 'Pix aprovado',
    done: false,
  },
  {
    number: '03',
    icon: Package,
    label: 'Estoque atualizado',
    detail: 'A disponibilidade do catálogo se ajusta sem retrabalho ou planilhas paralelas.',
    value: '-1 unidade',
    done: false,
  },
  {
    number: '04',
    icon: MessageCircle,
    label: 'Cliente notificado',
    detail: 'O comprador acompanha a evolução do pedido com comunicação clara.',
    value: 'Mensagem enviada',
    done: false,
  },
  {
    number: '05',
    icon: Check,
    label: 'Venda concluída',
    detail: 'O histórico fica salvo no relacionamento para novas compras e atendimento.',
    value: 'Concluída',
    done: true,
  },
]

let stopRailTracking: (() => void) | undefined

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    scrollProgress.value = 1
    return
  }

  let rafId = 0

  const measure = () => {
    rafId = 0
    const el = timelineRef.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight || 1
    const startY = vh * 0.78
    const endY = vh * 0.52 - rect.height
    const distance = Math.max(1, startY - endY)
    const raw = (startY - rect.top) / distance
    scrollProgress.value = Math.min(1, Math.max(0, raw))
  }

  const scheduleMeasure = () => {
    if (rafId) return
    rafId = window.requestAnimationFrame(measure)
  }

  measure()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure, { passive: true })

  const resizeObserver = 'ResizeObserver' in window && timelineRef.value
    ? new ResizeObserver(scheduleMeasure)
    : undefined
  if (timelineRef.value) resizeObserver?.observe(timelineRef.value)

  stopRailTracking = () => {
    if (rafId) window.cancelAnimationFrame(rafId)
    window.removeEventListener('scroll', scheduleMeasure)
    window.removeEventListener('resize', scheduleMeasure)
    resizeObserver?.disconnect()
  }
})

onBeforeUnmount(() => {
  stopRailTracking?.()
})

function isStepReached(index: number) {
  const threshold = index === 0 ? 0.04 : (index / steps.length) + 0.04
  return scrollProgress.value >= threshold
}
</script>

<template>
  <section id="jornada" ref="sectionRoot" class="ecom-sale-flow" aria-labelledby="jornada-titulo">
    <div class="site-container ecom-sale-flow__container">
      <div class="ecom-sale-flow__layout">
        <div class="ecom-sale-flow__intro" data-editorial-reveal>
          <h2 id="jornada-titulo" class="ecom-sale-flow__title">
            Uma venda movimenta toda a operação.
          </h2>
          <p class="ecom-sale-flow__copy">
            Cada pedido realizado na loja ativa pagamento, controle de estoque e comunicação com o cliente em uma mesma base.
          </p>
          <MarketingTextButton class="ecom-sale-flow__cta" href="#ecossistema">
            Ver como funciona
          </MarketingTextButton>
        </div>

        <div ref="timelineRef" class="ecom-sale-flow__timeline" aria-label="Fluxo integrado de uma venda">
          <div class="ecom-sale-flow__rail" aria-hidden="true">
            <span
              class="ecom-sale-flow__rail-fill"
              :style="{ transform: `scaleY(${scrollProgress})` }"
            />
          </div>

          <ol class="ecom-sale-flow__list" role="list" data-editorial-stagger>
            <li
              v-for="(step, index) in steps"
              :key="step.label"
              class="ecom-sale-flow__item"
              :class="{
                'is-done': step.done,
                'is-reached': isStepReached(index),
              }"
            >
              <span class="ecom-sale-flow__num">{{ step.number }}</span>
              <div class="ecom-sale-flow__body">
                <div class="ecom-sale-flow__head">
                  <span class="ecom-sale-flow__icon" aria-hidden="true">
                    <component :is="step.icon" :size="18" :stroke-width="1.8" />
                  </span>
                  <h3>{{ step.label }}</h3>
                </div>
                <p>{{ step.detail }}</p>
              </div>
              <strong class="ecom-sale-flow__value">{{ step.value }}</strong>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecom-sale-flow {
  --flow-heading: clamp(2rem, 3.65vw, 3.35rem);
  --flow-body: 1.0625rem;
  --flow-sm: 0.875rem;
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.ecom-sale-flow__container {
  max-width: 1280px;
}

.ecom-sale-flow__layout {
  display: grid;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.ecom-sale-flow__title {
  max-width: 13ch;
  color: var(--ink);
  font-size: var(--flow-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-sale-flow__copy {
  max-width: 42ch;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: var(--flow-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-sale-flow__cta {
  margin-top: 1.75rem;
  font-size: var(--flow-sm);
}

.ecom-sale-flow__timeline {
  position: relative;
  padding-left: clamp(1.25rem, 2.5vw, 2rem);
}

.ecom-sale-flow__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: rgba(13, 23, 21, 0.1);
}

.ecom-sale-flow__rail-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: #067e51;
  transform-origin: top center;
  will-change: transform;
}

.ecom-sale-flow__list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.ecom-sale-flow__item {
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr);
  gap: 0.5rem 1rem;
  align-items: baseline;
  padding-block: clamp(1.25rem, 2.2vw, 1.65rem);
  border-bottom: 1px solid var(--line);
}

.ecom-sale-flow__num {
  color: rgba(13, 23, 21, 0.34);
  font-size: var(--flow-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: color 0.25s ease;
}

.ecom-sale-flow__body {
  min-width: 0;
}

.ecom-sale-flow__head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.ecom-sale-flow__icon {
  display: inline-flex;
  color: rgba(13, 23, 21, 0.36);
  flex: 0 0 auto;
  transition: color 0.25s ease;
}

.ecom-sale-flow__item.is-reached .ecom-sale-flow__num,
.ecom-sale-flow__item.is-reached .ecom-sale-flow__icon {
  color: #067e51;
}

.ecom-sale-flow__item h3 {
  color: var(--ink);
  font-size: var(--flow-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.ecom-sale-flow__item p {
  margin-top: 0.4rem;
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--flow-sm);
  line-height: 1.55;
}

.ecom-sale-flow__value {
  grid-column: 2;
  color: var(--muted);
  font-size: var(--flow-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: color 0.25s ease;
}

.ecom-sale-flow__item.is-reached .ecom-sale-flow__value {
  color: var(--ink);
}

.ecom-sale-flow__item.is-done.is-reached .ecom-sale-flow__value {
  color: #067e51;
}

@media (min-width: 680px) {
  .ecom-sale-flow__item {
    grid-template-columns: 2.5rem minmax(0, 1fr) auto;
    gap: 0.5rem 1.5rem;
  }

  .ecom-sale-flow__value {
    grid-column: auto;
    text-align: right;
    white-space: nowrap;
  }
}

@media (min-width: 960px) {
  .ecom-sale-flow__layout {
    grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
    gap: clamp(3rem, 6vw, 6.5rem);
  }

  .ecom-sale-flow__intro {
    position: sticky;
    top: 7.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-sale-flow__num,
  .ecom-sale-flow__icon,
  .ecom-sale-flow__value {
    transition: none;
  }
}
</style>
