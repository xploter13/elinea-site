<script setup lang="ts">
import merchantUrl from '~/assets/images/elinea-merchant-operation.webp'
import platformHeroUrl from '~/assets/images/elinea-platform-hero-documental.webp'
import IntegrationsSection from '~/components/site/IntegrationsSection.vue'
import {MarketingButton, MarketingTextButton} from '@elinea/ui/marketing'
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  CircleUserRound,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
  Store
} from '@lucide/vue'

const pageRoot = ref<HTMLElement | null>(null)
const contentRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(contentRoot)
let destroyMotion: (() => void) | undefined

const capabilities = [
  {
    number: '01',
    icon: Store,
    title: 'Loja virtual',
    text: 'Uma vitrine própria, responsiva e preparada para apresentar sua marca com clareza em qualquer tela.',
    cue: 'Sua marca na frente',
  },
  {
    number: '02',
    icon: Boxes,
    title: 'Catálogo e estoque',
    text: 'Produtos, categorias, variações e disponibilidade organizados para a venda não parar no operacional.',
    cue: 'Tudo no lugar',
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'Pedidos e pagamentos',
    text: 'Acompanhe o pedido da entrada à conclusão e mantenha cada etapa acessível para quem cuida da operação.',
    cue: 'Da venda ao pós-venda',
  },
  {
    number: '04',
    icon: CircleUserRound,
    title: 'Clientes',
    text: 'Histórico e contexto comercial próximos da rotina para atender melhor e construir relacionamento.',
    cue: 'Proximidade com contexto',
  },
  {
    number: '05',
    icon: MessageCircle,
    title: 'WhatsApp e automações',
    text: 'Conecte conversas, eventos de pedidos e jornadas automáticas sem separar atendimento e venda.',
    cue: 'Conversa que continua',
  },
]

const capabilitiesStack = ref<HTMLElement | null>(null)
const activeCapabilityIndex = ref(0)
const capabilitiesProgress = ref(1 / capabilities.length)
const activeCapabilityNumber = computed(() => capabilities[activeCapabilityIndex.value]?.number ?? '01')

const scrollToCapability = (index: number) => {
  const stack = capabilitiesStack.value
  if (!stack) return
  const cards = Array.from(stack.querySelectorAll<HTMLElement>('.platform-capabilities__card'))
  if (!cards.length || index < 0 || index >= cards.length) return

  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  const baseTop = 7.5 * rootFontSize
  const stackGap = parseFloat(getComputedStyle(stack).rowGap) || 0
  const stackPageTop = stack.getBoundingClientRect().top + window.scrollY

  let offset = 0
  for (let j = 0; j < index; j += 1) {
    offset += (cards[j]?.offsetHeight ?? 0) + stackGap
  }

  const stickyTop = window.innerWidth >= 960 ? baseTop + index * 14 : baseTop
  const targetY = Math.max(0, stackPageTop + offset - stickyTop + 4)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' })
}

const workflow = [
  {
    number: '01',
    icon: ShoppingBag,
    label: 'A venda entra',
    text: 'O pedido chega com os dados necessários para a operação começar.',
    outcome: 'Pedido registrado',
  },
  {
    number: '02',
    icon: PackageCheck,
    label: 'A rotina responde',
    text: 'Pagamento, estoque e status avançam em uma sequência organizada.',
    outcome: 'Estoque e pagamento em dia',
  },
  {
    number: '03',
    icon: MessageCircle,
    label: 'O cliente acompanha',
    text: 'A comunicação mantém cada pessoa informada ao longo da jornada.',
    outcome: 'Notificação enviada',
  },
  {
    number: '04',
    icon: BarChart3,
    label: 'Você decide melhor',
    text: 'A operação reunida cria contexto para o próximo movimento.',
    outcome: 'Leitura no painel',
  },
]

const activeWorkflowIndex = ref(0)
const workflowProgress = computed(() => (activeWorkflowIndex.value + 1) / workflow.length)

const storefrontPillars = [
  {
    id: 'vitrine',
    label: 'Vitrine',
    frontTitle: 'Identidade própria em qualquer tela.',
    frontCopy: 'Seu cliente navega por uma loja limpa, rápida e alinhada à marca no celular ou no computador.',
    frontPoints: [
      'Visual com a cara da sua empresa',
      'Navegação direta por categorias e busca',
      'Experiência fluida no celular e no desktop',
    ],
    backTitle: 'Base leve e simples de manter.',
    backCopy: 'Organize banners, páginas e estrutura comercial sem depender de ajustes técnicos a cada campanha.',
    backPoints: [
      'Domínio próprio e URLs organizadas',
      'Estrutura preparada para SEO e performance',
      'Atualizações rápidas diretamente pelo painel',
    ],
  },
  {
    id: 'catalogo',
    label: 'Catálogo e estoque',
    frontTitle: 'Disponibilidade real antes do clique.',
    frontCopy: 'Fotos, opções, preços e informações aparecem com clareza para evitar dúvidas na hora da compra.',
    frontPoints: [
      'Variações de tamanho, cor e modelo sem ruído',
      'Preços e condições exibidos com transparência',
      'Produtos disponíveis refletidos em tempo real',
    ],
    backTitle: 'Catálogo e saldo em sincronia.',
    backCopy: 'Cada venda ou ajuste mantém o estoque coerente sem planilhas paralelas ou retrabalho manual.',
    backPoints: [
      'Controle centralizado por produto e variação',
      'Atualização automática conforme os pedidos entram',
      'Organização pronta para crescer com o mix',
    ],
  },
  {
    id: 'pedidos',
    label: 'Pedidos',
    frontTitle: 'Compra simples, do carrinho à entrega.',
    frontCopy: 'O cliente conclui o pagamento sem etapas confusas e acompanha o andamento da encomenda com clareza.',
    frontPoints: [
      'Checkout objetivo e sem distrações',
      'Confirmação clara do pedido e do pagamento',
      'Acompanhamento transparente até a entrega',
    ],
    backTitle: 'Operação organizada de ponta a ponta.',
    backCopy: 'Pagamento, separação, envio e histórico permanecem conectados em uma única rotina de gestão.',
    backPoints: [
      'Status centralizados da entrada à expedição',
      'Integração direta com meios de pagamento',
      'Histórico vinculado ao cliente para pós-venda',
    ],
  },
]

const activePillarId = ref<string>(storefrontPillars[0]!.id)
const activePillar = computed(() => storefrontPillars.find(p => p.id === activePillarId.value) ?? storefrontPillars[0]!)

const scalePillars = [
  {
    number: '01',
    title: 'Planos para diferentes momentos',
    text: 'Comece enxuto e amplie recursos no ritmo real das suas vendas, sem precisar migrar de plataforma.',
  },
  {
    number: '02',
    title: 'Processos conectados',
    text: 'Catálogo, loja, pagamentos e atendimento continuam falando a mesma língua conforme a operação ganha volume.',
  },
  {
    number: '03',
    title: 'Suporte próximo',
    text: 'Acompanhamento humano e direto para tirar dúvidas e manter a rotina andando sem travar no técnico.',
  },
]

useSeoMeta({
  title: 'Plataforma | Elínea E-commerce',
  description: 'Conheça a plataforma Elínea para criar sua loja virtual e centralizar catálogo, pedidos, clientes, pagamentos e WhatsApp.',
  ogTitle: 'Plataforma Elínea',
  ogDescription: 'Sua operação digital conectada do catálogo ao relacionamento com o cliente.',
})

const attachCapabilitiesScroll = (stack: HTMLElement) => {
  let rafId = 0

  const updateCapabilitiesScroll = () => {
    rafId = 0
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('.platform-capabilities__card'))
    if (!cards.length) return

    const isDesktop = window.innerWidth >= 960
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    const baseTop = 7.5 * rootFontSize

    if (!isDesktop) {
      const viewportMark = window.innerHeight * 0.42
      let nextActive = 0
      cards.forEach((card, index) => {
        if (card.getBoundingClientRect().top <= viewportMark) {
          nextActive = index
        }
      })
      activeCapabilityIndex.value = nextActive
      capabilitiesProgress.value = (nextActive + 1) / cards.length
      return
    }

    let nextActive = 0
    cards.forEach((card, index) => {
      const stickyTop = baseTop + index * 14
      const activationOffset = Math.min(220, Math.max(150, card.offsetHeight * 0.55))
      if (card.getBoundingClientRect().top <= stickyTop + activationOffset) {
        nextActive = index
      }
    })
    activeCapabilityIndex.value = nextActive

    const stackRect = stack.getBoundingClientRect()
    const lastCardHeight = cards[cards.length - 1]?.offsetHeight ?? 300
    const stackOffset = (cards.length - 1) * 14
    const runway = Math.max(1, stackRect.height - lastCardHeight - stackOffset)
    const traveled = Math.min(Math.max(baseTop - stackRect.top, 0), runway)
    const minProgress = 1 / cards.length
    capabilitiesProgress.value = minProgress + (traveled / runway) * (1 - minProgress)
  }

  const scheduleCapabilitiesUpdate = () => {
    if (rafId) return
    rafId = window.requestAnimationFrame(updateCapabilitiesScroll)
  }

  window.addEventListener('scroll', scheduleCapabilitiesUpdate, { passive: true, capture: true })
  window.addEventListener('resize', scheduleCapabilitiesUpdate, { passive: true })

  let resizeObserver: ResizeObserver | undefined
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleCapabilitiesUpdate)
    resizeObserver.observe(stack)
  }

  updateCapabilitiesScroll()

  return () => {
    window.removeEventListener('scroll', scheduleCapabilitiesUpdate, { capture: true })
    window.removeEventListener('resize', scheduleCapabilitiesUpdate)
    resizeObserver?.disconnect()
    if (rafId) {
      window.cancelAnimationFrame(rafId)
    }
  }
}

watch(
  capabilitiesStack,
  (stack, _, onCleanup) => {
    if (!import.meta.client || !stack) return
    const stop = attachCapabilitiesScroll(stack)
    onCleanup(stop)
  },
  { immediate: true, flush: 'post' },
)

onMounted(async () => {
  const [{default: gsap}] = await Promise.all([import('gsap')])
  if (!pageRoot.value) return
  const mm = gsap.matchMedia()
  const context = gsap.context(() => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({defaults: {ease: 'power3.out'}})
          .from('[data-header]', {y: -20, opacity: 0, duration: .6})
          .from('.platform-hero__eyebrow, .platform-hero__title span, .platform-hero__bottom, .platform-hero__scope', {
            y: 28,
            opacity: 0,
            duration: .65,
            stagger: .08
          }, '-=.2')
    })
  }, pageRoot.value)
  destroyMotion = () => {
    mm.revert()
    context.revert()
  }
})

onBeforeUnmount(() => {
  destroyMotion?.()
})
</script>

<template>
  <div ref="pageRoot" class="page-shell platform-page">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader/>

    <main id="conteudo">
      <section class="platform-hero">
        <img class="platform-hero__photo" :src="platformHeroUrl" alt="Comerciante conferindo pedidos no celular enquanto prepara uma encomenda" fetchpriority="high" width="1672" height="941">
        <div class="platform-hero__overlay"></div>
        <div class="site-container platform-hero__layout">
          <div class="platform-hero__content">
            <p class="platform-hero__eyebrow"><span></span>Uma base para toda a sua operação</p>
            <h1 class="platform-hero__title">
              <span>Venda com simplicidade.</span><span>Cresça com estrutura.</span></h1>
            <div class="platform-hero__bottom">
              <p class="platform-hero__copy">Crie sua loja, organize produtos, acompanhe pedidos e mantenha clientes e
                conversas no mesmo ecossistema.</p>
              <div class="platform-hero__actions">
                <MarketingButton variant="primary" href="/e-commerce/contratar-loja">Contratar loja
                  <template #icon>
                    <ArrowRight :size="17"/>
                  </template>
                </MarketingButton>
                <MarketingTextButton tone="light" href="mailto:contato@elinea.com.br">Falar com consultores</MarketingTextButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div ref="contentRoot" class="platform-editorial">
        <section class="platform-section platform-storefront" aria-labelledby="platform-storefront-title">
          <div class="site-container platform-container">
            <header class="platform-split-head">
              <h2 id="platform-storefront-title" class="platform-heading" data-editorial-reveal>
                Sua marca na frente. A estrutura por trás.
              </h2>
              <div data-editorial-reveal data-editorial-delay="0.06">
                <p class="platform-body">
                  A experiência de compra permanece simples para o cliente enquanto catálogo, estoque e pedidos trabalham juntos nos bastidores.
                </p>
                <MarketingTextButton class="platform-link" href="/e-commerce/contratar-loja">
                  Contratar loja
                </MarketingTextButton>
              </div>
            </header>

            <div class="platform-duality" data-editorial-reveal data-editorial-delay="0.08">
              <div class="platform-duality__tabs" role="tablist" aria-label="Pilares da loja">
                <button
                  v-for="pillar in storefrontPillars"
                  :key="pillar.id"
                  type="button"
                  role="tab"
                  class="platform-duality__tab"
                  :class="{ 'is-active': activePillarId === pillar.id }"
                  :aria-selected="activePillarId === pillar.id"
                  @click="activePillarId = pillar.id"
                >
                  {{ pillar.label }}
                </button>
              </div>

              <Transition name="duality-swap" mode="out-in">
                <div :key="activePillar.id" class="platform-duality__stage" aria-live="polite">
                  <article class="platform-duality__panel platform-duality__panel--front">
                    <p class="platform-duality__tag">Na frente</p>
                    <h3>{{ activePillar.frontTitle }}</h3>
                    <p>{{ activePillar.frontCopy }}</p>
                    <ul class="platform-duality__points" role="list">
                      <li v-for="point in activePillar.frontPoints" :key="point">
                        <Check :size="16" aria-hidden="true" />
                        <span>{{ point }}</span>
                      </li>
                    </ul>
                  </article>

                  <article class="platform-duality__panel platform-duality__panel--back">
                    <p class="platform-duality__tag platform-duality__tag--dark">Por trás</p>
                    <h3>{{ activePillar.backTitle }}</h3>
                    <p>{{ activePillar.backCopy }}</p>
                    <ul class="platform-duality__points platform-duality__points--dark" role="list">
                      <li v-for="point in activePillar.backPoints" :key="point">
                        <Check :size="16" aria-hidden="true" />
                        <span>{{ point }}</span>
                      </li>
                    </ul>
                  </article>
                </div>
              </Transition>
            </div>
          </div>
        </section>

        <section class="platform-section platform-workflow" aria-labelledby="platform-workflow-title">
          <div class="site-container platform-container">
            <header class="platform-split-head">
              <h2 id="platform-workflow-title" class="platform-heading platform-heading--light" data-editorial-reveal>
                Um pedido entra. O restante se organiza.
              </h2>
              <p class="platform-body platform-body--light" data-editorial-reveal data-editorial-delay="0.06">
                Cada etapa compartilha contexto com a próxima. Menos retrabalho para você, mais clareza para quem compra.
              </p>
            </header>

            <div class="platform-workflow__rail" aria-hidden="true" data-editorial-reveal>
              <span
                class="platform-workflow__rail-fill"
                :style="{ transform: `scaleX(${workflowProgress})` }"
              />
            </div>

            <ol class="platform-workflow__track" role="list" data-editorial-stagger>
              <li v-for="(item, index) in workflow" :key="item.label" class="platform-workflow__step">
                <button
                  type="button"
                  class="platform-workflow__card"
                  :class="{
                    'is-active': activeWorkflowIndex === index,
                    'is-passed': index < activeWorkflowIndex,
                  }"
                  :aria-pressed="activeWorkflowIndex === index"
                  @mouseenter="activeWorkflowIndex = index"
                  @focus="activeWorkflowIndex = index"
                  @click="activeWorkflowIndex = index"
                >
                  <div class="platform-workflow__meta">
                    <span class="platform-workflow__num">{{ item.number }}</span>
                    <span class="platform-workflow__icon" aria-hidden="true">
                      <component :is="item.icon" :size="19" :stroke-width="1.8" />
                    </span>
                  </div>
                  <h3>{{ item.label }}</h3>
                  <p>{{ item.text }}</p>
                  <span class="platform-workflow__outcome">{{ item.outcome }}</span>
                </button>
              </li>
            </ol>
          </div>
        </section>

        <section id="recursos" class="platform-section platform-capabilities" aria-labelledby="platform-capabilities-title">
          <div class="site-container platform-container platform-capabilities__layout">
            <div class="platform-capabilities__intro">
              <div class="platform-capabilities__intro-inner" data-editorial-reveal>
                <h2 id="platform-capabilities-title" class="platform-heading">
                  Uma plataforma. Muitos movimentos.
                </h2>
                <p class="platform-body">
                  Comece com o que o seu negócio precisa agora e mantenha uma base preparada para o próximo passo.
                </p>

                <div class="platform-capabilities__tracker">
                  <div class="platform-capabilities__progress-head">
                    <span class="platform-capabilities__counter">
                      {{ activeCapabilityNumber }} / 0{{ capabilities.length }}
                    </span>
                    <div class="platform-capabilities__rail" aria-hidden="true">
                      <span
                        class="platform-capabilities__rail-fill"
                        :style="{ transform: `scaleX(${capabilitiesProgress})` }"
                      />
                    </div>
                  </div>

                  <ol class="platform-capabilities__nav" role="list" aria-label="Recursos da plataforma">
                    <li v-for="(item, index) in capabilities" :key="item.title">
                      <button
                        type="button"
                        class="platform-capabilities__nav-btn"
                        :class="{
                          'is-active': activeCapabilityIndex === index,
                          'is-passed': index < activeCapabilityIndex,
                        }"
                        :aria-current="activeCapabilityIndex === index ? 'step' : undefined"
                        @click="scrollToCapability(index)"
                      >
                        <span class="platform-capabilities__nav-num">{{ item.number }}</span>
                        <span class="platform-capabilities__nav-label">{{ item.title }}</span>
                      </button>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            <div ref="capabilitiesStack" class="platform-capabilities__stack">
              <article
                v-for="(item, index) in capabilities"
                :key="item.title"
                class="platform-capabilities__card"
                :class="{
                  'is-active': activeCapabilityIndex === index,
                  'is-stacked': index < activeCapabilityIndex,
                }"
                :style="{
                  '--cap-index': index,
                  '--stack-depth': Math.max(0, activeCapabilityIndex - index),
                }"
              >
                <div class="platform-capabilities__card-top">
                  <span class="platform-capabilities__icon" aria-hidden="true">
                    <component :is="item.icon" :size="20" :stroke-width="1.8" />
                  </span>
                  <span class="platform-capabilities__num">{{ item.number }}</span>
                </div>
                <h3>{{ item.title }}</h3>
                <p class="platform-capabilities__desc">{{ item.text }}</p>
                <p class="platform-capabilities__cue">{{ item.cue }}</p>
              </article>
            </div>
          </div>
        </section>

        <section class="platform-section platform-scale" aria-labelledby="platform-scale-title">
          <div class="site-container platform-container">
            <div class="platform-scale__lead">
              <figure class="platform-scale__image" data-editorial-reveal>
                <img :src="merchantUrl" alt="Comerciante conferindo pedidos em um tablet entre as embalagens da loja" loading="lazy" width="2400" height="1602">
              </figure>

              <div class="platform-scale__copy" data-editorial-reveal data-editorial-delay="0.06">
                <h2 id="platform-scale-title" class="platform-heading platform-heading--light">
                  Comece simples. Evolua com continuidade.
                </h2>
                <p class="platform-body platform-body--light">
                  Da primeira organização do catálogo a uma operação com loja, pagamentos, automações e atendimento, a Elínea cresce junto com a sua rotina.
                </p>
                <MarketingTextButton class="platform-link" tone="light" href="/e-commerce/precos#planos">
                  Conhecer os planos
                </MarketingTextButton>
              </div>
            </div>

            <ol class="platform-scale__pillars" role="list" data-editorial-stagger>
              <li v-for="pillar in scalePillars" :key="pillar.title" class="platform-scale__card">
                <span class="platform-scale__num">{{ pillar.number }}</span>
                <h3>{{ pillar.title }}</h3>
                <p>{{ pillar.text }}</p>
              </li>
            </ol>
          </div>
        </section>

        <IntegrationsSection/>

        <section class="platform-section platform-final" aria-labelledby="platform-final-title">
          <div class="site-container platform-container platform-final__layout" data-editorial-reveal>
            <div>
              <h2 id="platform-final-title" class="platform-heading platform-heading--light">
                Uma plataforma. Seu negócio em movimento.
              </h2>
              <p class="platform-body platform-body--light">
                Venda com uma base organizada hoje e continue evoluindo amanhã.
              </p>
            </div>
            <div class="platform-final__actions">
              <MarketingButton variant="primary" href="/e-commerce/contratar-loja">
                Contratar loja
                <template #icon>
                  <ArrowRight :size="18" aria-hidden="true" />
                </template>
              </MarketingButton>
              <a class="platform-final__link" href="mailto:contato@elinea.com.br">Falar com especialista</a>
            </div>
          </div>
        </section>
      </div>
    </main>
    <SiteFooter/>
  </div>
</template>

<style scoped>
.platform-page {
  overflow: visible;
}

.platform-hero {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  padding: clamp(8rem, 15vh, 11rem) 0 2.25rem;
  background: #071310;
  color: white;
  isolation: isolate;
}

.platform-hero__photo {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.platform-hero__overlay {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: linear-gradient(90deg, rgba(4,17,14,.94) 0%, rgba(4,17,14,.77) 37%, rgba(4,17,14,.28) 68%, rgba(4,17,14,.08) 100%);
}

.platform-hero__layout {
  position: relative;
  display: flex;
  min-height: calc(100svh - clamp(8rem, 15vh, 11rem) - 2.25rem);
  flex-direction: column;
  justify-content: space-between;
}

.platform-hero__content {
  position: relative;
  z-index: 2;
  display: flex;
  min-height: 0;
  padding-block: clamp(2rem, 8vh, 6rem);
  flex: 1;
  flex-direction: column;
  justify-content: center;
}

.platform-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  color: rgba(255, 255, 255, .66);
  font-size: .8rem;
  font-weight: 500;
}

.platform-hero__eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green-bright);
}

.platform-hero__title {
  max-width: min(64vw, 940px);
  margin-top: clamp(2rem, 4.5vh, 3.75rem);
  color: white;
  font-size: clamp(4rem, 5.8vw, 6.4rem);
  font-weight: 700;
  line-height: .98;
  letter-spacing: -.055em;
}

.platform-hero__title span {
  display: block;
  text-wrap: balance;
}

.platform-hero__title span:last-child {
  color: #a8edc4;
}

.platform-hero__bottom {
  display: grid;
  max-width: min(60vw, 780px);
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2vw, 2rem);
  align-items: start;
  margin-top: clamp(2.5rem, 6vh, 4.5rem);
}

.platform-hero__copy {
  max-width: 36rem;
  color: rgba(255, 255, 255, .72);
  font-size: clamp(1rem, 1.18vw, 1.18rem);
  line-height: 1.65;
}

.platform-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(1rem, 2vw, 2rem);
}

.platform-hero__scope {
  position: relative;
  display: flex;
  margin: 0;
  padding: 1.35rem 0 0;
  flex-wrap: wrap;
  gap: .65rem clamp(1.5rem, 5vw, 5rem);
  border-top: 1px solid rgba(255, 255, 255, .22);
  color: rgba(255, 255, 255, .62);
  font-size: .78rem;
  font-weight: 500;
  list-style: none;
}

.platform-hero__scope li::before {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: .7rem;
  border-radius: 50%;
  background: var(--green-bright);
  vertical-align: middle;
  content: '';
}

.platform-editorial {
  --page-type-heading: clamp(2rem, 3.65vw, 3.35rem);
  --page-type-body: 1.0625rem;
  --page-type-sm: 0.875rem;
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
}

.platform-container {
  max-width: 1280px;
}

.platform-section {
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
}

.platform-heading {
  max-width: 15ch;
  color: var(--ink);
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.platform-heading--light {
  color: var(--paper);
}

.platform-body {
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.platform-body--light {
  color: rgba(255, 255, 255, 0.72);
}

.platform-link {
  margin-top: 1.5rem;
  font-size: var(--page-type-sm);
}

.platform-split-head {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.platform-storefront {
  background: var(--warm-white);
}

.platform-duality {
  margin-top: clamp(2.5rem, 4.5vw, 3.75rem);
}

.platform-duality__tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 0.35rem;
  border-radius: 12px;
  background: rgba(15, 31, 26, 0.05);
}

.platform-duality__tab {
  padding: 0.65rem 1.2rem;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: var(--page-type-sm);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.platform-duality__tab:hover {
  color: var(--ink);
}

.platform-duality__tab.is-active {
  background: #ffffff;
  color: var(--ink);
  box-shadow: 0 4px 12px -6px rgba(10, 21, 18, 0.22);
}

.platform-duality__tab:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 2px;
}

.platform-duality__stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin-top: 1.5rem;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 44px -36px rgba(10, 21, 18, 0.26);
}

.platform-duality__panel {
  display: flex;
  flex-direction: column;
  padding: clamp(2rem, 4.2vw, 3.5rem);
}

.platform-duality__panel--front {
  background: #ffffff;
  color: var(--ink);
}

.platform-duality__panel--back {
  background: var(--ink);
  color: #f4f7f5;
}

.platform-duality__tag {
  color: #067e51;
  font-size: var(--page-type-sm);
  font-weight: 600;
}

.platform-duality__tag--dark {
  color: var(--green-bright);
}

.platform-duality__panel h3 {
  margin-top: 1.1rem;
  font-size: clamp(1.5rem, 2.3vw, 2rem);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.platform-duality__panel--front h3 {
  color: var(--ink);
}

.platform-duality__panel--back h3 {
  color: #ffffff;
}

.platform-duality__panel > p:not(.platform-duality__tag) {
  max-width: 42ch;
  margin-top: 0.8rem;
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.platform-duality__panel--front > p:not(.platform-duality__tag) {
  color: var(--muted);
}

.platform-duality__panel--back > p:not(.platform-duality__tag) {
  color: rgba(244, 247, 245, 0.74);
}

.platform-duality__points {
  display: grid;
  gap: 0.85rem;
  margin: auto 0 0;
  padding: 2rem 0 0;
  list-style: none;
}

.platform-duality__points li {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  color: var(--ink);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.5;
}

.platform-duality__points li svg {
  flex: none;
  margin-top: 0.16rem;
  color: #067e51;
}

.platform-duality__points--dark li {
  color: rgba(255, 255, 255, 0.88);
}

.platform-duality__points--dark li svg {
  color: var(--green-bright);
}

.duality-swap-enter-active,
.duality-swap-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.duality-swap-enter-from {
  opacity: 0;
  transform: translateY(5px);
}

.duality-swap-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

.platform-workflow {
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.platform-workflow__rail {
  width: 100%;
  height: 2px;
  margin-top: clamp(2.75rem, 5vw, 4.25rem);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.platform-workflow__rail-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--green-bright);
  transform-origin: left center;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.platform-workflow__track {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
}

.platform-workflow__step {
  min-width: 0;
}

.platform-workflow__card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 1.65rem 1.6rem;
  border: 0;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.032);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.24s ease;
}

.platform-workflow__card:hover {
  background: rgba(255, 255, 255, 0.06);
}

.platform-workflow__card.is-passed {
  background: rgba(92, 221, 164, 0.065);
}

.platform-workflow__card.is-active {
  background: #0d3a2c;
}

.platform-workflow__card:focus-visible {
  outline: 2px solid var(--green-bright);
  outline-offset: 2px;
}

.platform-workflow__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.platform-workflow__num {
  color: rgba(255, 255, 255, 0.38);
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: color 0.24s ease;
}

.platform-workflow__card.is-passed .platform-workflow__num,
.platform-workflow__card.is-active .platform-workflow__num {
  color: var(--green-bright);
}

.platform-workflow__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.65);
  transition: background-color 0.24s ease, color 0.24s ease;
}

.platform-workflow__card.is-passed .platform-workflow__icon {
  background: rgba(92, 221, 164, 0.12);
  color: var(--green-bright);
}

.platform-workflow__card.is-active .platform-workflow__icon {
  background: #067e51;
  color: #ffffff;
}

.platform-workflow__card h3 {
  margin-top: 1.35rem;
  color: var(--paper);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.platform-workflow__card p {
  margin-top: 0.5rem;
  color: rgba(255, 255, 255, 0.66);
  font-size: var(--page-type-sm);
  line-height: 1.58;
  transition: color 0.24s ease;
}

.platform-workflow__card.is-active p {
  color: rgba(255, 255, 255, 0.84);
}

.platform-workflow__outcome {
  margin-top: auto;
  padding-top: 1.35rem;
  color: rgba(255, 255, 255, 0.48);
  font-size: 0.8125rem;
  font-weight: 500;
  transition: color 0.24s ease;
}

.platform-workflow__card.is-passed .platform-workflow__outcome,
.platform-workflow__card.is-active .platform-workflow__outcome {
  color: var(--green-bright);
}

.platform-capabilities {
  background: var(--warm-white);
}

.platform-capabilities__layout {
  display: grid;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.platform-capabilities__intro .platform-body {
  margin-top: 1.25rem;
}

.platform-capabilities__tracker {
  display: none;
}

.platform-capabilities__progress-head {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.platform-capabilities__counter {
  color: var(--ink);
  font-size: 0.8125rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.platform-capabilities__rail {
  flex: 1;
  max-width: 11rem;
  height: 2px;
  border-radius: 999px;
  background: rgba(15, 31, 26, 0.1);
  overflow: hidden;
}

.platform-capabilities__rail-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: #067e51;
  transform-origin: left center;
  will-change: transform;
}

.platform-capabilities__nav {
  display: grid;
  gap: 0.25rem;
  margin: 1.35rem 0 0;
  padding: 0;
  list-style: none;
}

.platform-capabilities__nav-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  padding: 0.45rem 0;
  border: 0;
  background: transparent;
  color: rgba(15, 31, 26, 0.46);
  font: inherit;
  font-size: var(--page-type-sm);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: color 0.22s ease, transform 0.22s ease;
}

.platform-capabilities__nav-btn:hover {
  color: var(--ink);
}

.platform-capabilities__nav-btn:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 4px;
  border-radius: 4px;
}

.platform-capabilities__nav-btn.is-passed {
  color: rgba(15, 31, 26, 0.66);
}

.platform-capabilities__nav-btn.is-active {
  color: var(--ink);
  font-weight: 600;
  transform: translateX(4px);
}

.platform-capabilities__nav-num {
  color: rgba(15, 31, 26, 0.34);
  font-size: 0.75rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: color 0.22s ease;
}

.platform-capabilities__nav-btn.is-passed .platform-capabilities__nav-num {
  color: rgba(6, 126, 81, 0.58);
}

.platform-capabilities__nav-btn.is-active .platform-capabilities__nav-num {
  color: #067e51;
}

.platform-capabilities__stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.platform-capabilities__card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(1.75rem, 3.4vw, 2.75rem);
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 20px 44px -32px rgba(10, 21, 18, 0.2), 0 0 0 1px rgba(15, 31, 26, 0.045);
  transform-origin: center top;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease, box-shadow 0.35s ease;
}

.platform-capabilities__card.is-active {
  box-shadow: 0 28px 56px -32px rgba(10, 21, 18, 0.25), 0 0 0 1px rgba(6, 126, 81, 0.08);
}

.platform-capabilities__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.platform-capabilities__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 12px;
  background: #edf5f1;
  color: #067e51;
  flex: 0 0 auto;
  transition: background-color 0.28s ease, color 0.28s ease;
}

.platform-capabilities__card.is-active .platform-capabilities__icon {
  background: #067e51;
  color: #ffffff;
}

.platform-capabilities__num {
  color: rgba(15, 31, 26, 0.3);
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: color 0.28s ease;
}

.platform-capabilities__card.is-active .platform-capabilities__num {
  color: #067e51;
}

.platform-capabilities__card h3 {
  margin-top: 1.75rem;
  color: var(--ink);
  font-size: clamp(1.45rem, 2.25vw, 1.95rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.platform-capabilities__desc {
  margin-top: 0.75rem;
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.platform-capabilities__cue {
  margin-top: auto;
  padding-top: 1.65rem;
  color: #067e51;
  font-size: 0.8125rem;
  font-weight: 600;
}

.platform-scale {
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.platform-scale__lead {
  display: grid;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
}

.platform-scale__image {
  margin: 0;
  overflow: hidden;
  border-radius: 22px;
  aspect-ratio: 4 / 3;
  box-shadow: 0 28px 60px -34px rgba(0, 0, 0, 0.65);
}

.platform-scale__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% center;
}

.platform-scale__copy .platform-body {
  margin-top: 1.25rem;
}

.platform-scale__pillars {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin: clamp(2.25rem, 4.5vw, 3.5rem) 0 0;
  padding: 0;
  list-style: none;
}

.platform-scale__card {
  display: flex;
  flex-direction: column;
  padding: clamp(1.5rem, 2.5vw, 2rem);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.038);
  transition: background-color 0.24s ease;
}

.platform-scale__card:hover {
  background: rgba(255, 255, 255, 0.064);
}

.platform-scale__num {
  color: var(--green-bright);
  font-size: 0.8125rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.platform-scale__card h3 {
  margin-top: 0.9rem;
  color: var(--paper);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.platform-scale__card p {
  margin-top: 0.55rem;
  color: rgba(255, 255, 255, 0.66);
  font-size: var(--page-type-sm);
  line-height: 1.6;
}

.platform-final {
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.platform-final__layout {
  display: grid;
  gap: 2rem 3.5rem;
  align-items: end;
}

.platform-final__layout .platform-body {
  margin-top: 1.15rem;
}

.platform-final__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 1.75rem;
}

.platform-final__link {
  color: rgba(255, 255, 255, 0.86);
  font-size: var(--page-type-sm);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: .35em;
  transition: color .2s ease;
}

.platform-final__link:hover {
  color: var(--green-bright);
}

@media (min-width: 680px) {
  .platform-workflow__track {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .platform-split-head {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }

  .platform-duality__stage {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .platform-workflow__track {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .platform-capabilities__layout {
    grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
    gap: clamp(3rem, 6vw, 6.5rem);
  }

  .platform-capabilities__intro {
    position: sticky;
    top: 7.5rem;
  }

  .platform-capabilities__tracker {
    display: block;
    margin-top: 2.25rem;
  }

  .platform-capabilities__stack {
    gap: 2.25rem;
    padding-bottom: 1.5rem;
  }

  .platform-capabilities__card {
    position: sticky;
    top: calc(7.5rem + var(--cap-index, 0) * 14px);
    z-index: calc(var(--cap-index, 0) + 1);
    min-height: clamp(275px, 34svh, 330px);
  }

  .platform-capabilities__card.is-stacked {
    background: #f1f5f3;
    transform: scale(calc(1 - var(--stack-depth, 0) * 0.018));
    box-shadow: 0 14px 28px -24px rgba(10, 21, 18, 0.16), 0 0 0 1px rgba(15, 31, 26, 0.04);
  }

  .platform-scale__lead {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: clamp(3rem, 6vw, 6rem);
  }

  .platform-scale__pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .platform-final__layout {
    grid-template-columns: minmax(0, 1.2fr) auto;
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }
}

@media (max-width: 1080px) {
  .platform-hero__title {
    max-width: 68vw;
    font-size: clamp(3.8rem, 7.2vw, 6rem);
  }

  .platform-hero__bottom {
    max-width: 68vw;
  }
}

@media (max-width: 767px) {
  .platform-hero {
    min-height: auto;
    padding: 7.75rem 0 2.4rem;
  }

  .platform-hero__photo { object-position: 78% center; }
  .platform-hero__overlay { background: linear-gradient(180deg, rgba(4,17,14,.9) 0%, rgba(4,17,14,.78) 58%, rgba(4,17,14,.55) 100%); }

  .platform-hero__layout {
    min-height: 0;
  }

  .platform-hero__content {
    padding: 2rem 0 3.5rem;
  }

  .platform-hero__title {
    max-width: 100%;
    margin-top: 2.2rem;
    font-size: clamp(3.1rem, 13.5vw, 5.5rem);
    line-height: .98;
  }

  .platform-hero__bottom {
    max-width: 100%;
    margin-top: 2.5rem;
    gap: 1.7rem;
  }

  .platform-hero__actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .platform-hero__scope {
    gap: .8rem 1.2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .platform-final__link,
  .platform-duality__tab,
  .duality-swap-enter-active,
  .duality-swap-leave-active,
  .platform-workflow__rail-fill,
  .platform-workflow__card,
  .platform-workflow__num,
  .platform-workflow__icon,
  .platform-workflow__card p,
  .platform-workflow__outcome,
  .platform-capabilities__nav-btn,
  .platform-capabilities__nav-num,
  .platform-capabilities__card,
  .platform-capabilities__icon,
  .platform-capabilities__num,
  .platform-scale__card {
    transition: none;
  }

  .platform-capabilities__nav-btn.is-active,
  .platform-capabilities__card.is-stacked {
    transform: none;
  }
}

</style>
