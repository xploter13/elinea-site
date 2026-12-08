<script setup lang="ts">
import logoWhiteUrl from '~/assets/images/logo-elinea-white.svg'
import { BarChart3, Bot, Building2, CreditCard, MessageCircle, Package, Share2, ShoppingBag, Store, Users } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

const outerModules = [
  { icon: Store, label: 'Loja virtual' },
  { icon: CreditCard, label: 'Pagamentos' },
  { icon: ShoppingBag, label: 'Pedidos' },
  { icon: Users, label: 'Clientes' },
  { icon: MessageCircle, label: 'WhatsApp' },
]

const innerModules = [
  { icon: Package, label: 'Catálogo' },
  { icon: BarChart3, label: 'Relatórios' },
  { icon: Bot, label: 'Automação' },
]

const props = withDefaults(defineProps<{
  variant?: 'commerce' | 'ecosystem'
}>(), {
  variant: 'commerce',
})

const ecosystemOuterModules = [
  { icon: Store, label: 'E-commerce' },
  { icon: Bot, label: 'AI em evolução' },
  { icon: Building2, label: 'Hub' },
  { icon: Share2, label: 'Integrações' },
  { icon: BarChart3, label: 'Crescimento' },
]

const ecosystemInnerModules = [
  { icon: Package, label: 'Produtos' },
  { icon: CreditCard, label: 'Serviços' },
  { icon: Users, label: 'Empresas' },
]

const outerItems = computed(() => props.variant === 'ecosystem' ? ecosystemOuterModules : outerModules)
const innerItems = computed(() => props.variant === 'ecosystem' ? ecosystemInnerModules : innerModules)

const orbitRoot = ref<HTMLElement | null>(null)
const isVisible = ref(false)
const pageIsHidden = ref(false)
const orbitIsPaused = computed(() => !isVisible.value || pageIsHidden.value)

let observer: IntersectionObserver | undefined
const updatePageVisibility = () => { pageIsHidden.value = document.hidden }

onMounted(() => {
  updatePageVisibility()
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => { isVisible.value = Boolean(entry?.isIntersecting) }, { threshold: 0 })
    if (orbitRoot.value) observer.observe(orbitRoot.value)
  } else {
    isVisible.value = true
  }
  document.addEventListener('visibilitychange', updatePageVisibility)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', updatePageVisibility)
})
</script>

<template>
  <section id="ecossistema" class="chapter chapter--dark ecosystem">
    <div class="site-container split-layout">
      <div class="chapter-copy reveal-copy">
        <template v-if="variant === 'ecosystem'">
          <p class="site-label">Nosso ecossistema</p>
          <h2 class="site-title">Produtos independentes, com uma base em comum.</h2>
          <p class="site-copy">Escolha a solução de que precisa. O Elínea Hub reúne o acesso aos produtos vinculados à sua empresa, e as integrações são opcionais.</p>
          <MarketingTextButton class="chapter-text-cta" tone="light" href="/ecossistema">Entender como funciona</MarketingTextButton>
        </template>
        <template v-else>
          <p class="site-label">Um ecossistema, sem limites</p>
          <h2 class="site-title">Tudo o que<br>você precisa,<br>trabalhando<br>junto.</h2>
          <p class="site-copy">Do catálogo ao pós-venda, o Elínea conecta as ferramentas essenciais da sua operação em um só lugar.</p>
          <MarketingTextButton class="chapter-text-cta" tone="light" href="#produto">Explorar a plataforma</MarketingTextButton>
        </template>
      </div>

      <div ref="orbitRoot" class="ecosystem-orbit" :class="{ 'is-paused': orbitIsPaused }" aria-label="Módulos conectados à plataforma Elínea">
        <i class="orbit orbit--outer" aria-hidden="true"></i><i class="orbit orbit--inner" aria-hidden="true"></i>
        <div class="orbit-track orbit-track--outer">
          <div v-for="(module, index) in outerItems" :key="module.label" class="ecosystem-node" :style="{ '--angle': `${index * 72 - 90}deg`, '--angle-negative': `${(index * 72 - 90) * -1}deg` }">
            <div class="ecosystem-module"><component :is="module.icon" :size="24" aria-hidden="true" /><span>{{ module.label }}</span></div>
          </div>
        </div>
        <div class="orbit-track orbit-track--inner">
          <div v-for="(module, index) in innerItems" :key="module.label" class="ecosystem-node" :style="{ '--angle': `${index * 120 - 30}deg`, '--angle-negative': `${(index * 120 - 30) * -1}deg` }">
            <div class="ecosystem-module"><component :is="module.icon" :size="24" aria-hidden="true" /><span>{{ module.label }}</span></div>
          </div>
        </div>
        <div class="ecosystem-core"><img :src="logoWhiteUrl" alt="Elínea" width="994" height="272"><small>{{ variant === 'ecosystem' ? 'Base compartilhada' : 'Operação centralizada' }}</small></div>
      </div>
    </div>
  </section>
</template>
