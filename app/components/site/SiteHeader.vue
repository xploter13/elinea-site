<script setup lang="ts">
import logoUrl from '~/assets/images/logo-elinea-dark.svg'
import logoWhiteUrl from '~/assets/images/logo-elinea-white.svg'
import {MarketingButton} from '@elinea/ui/marketing'
import {ArrowRight, Menu, X, User} from '@lucide/vue'

const route = useRoute()
defineProps<{ light?: boolean }>()
const mobileMenuOpen = ref(false)
const headerScrolled = ref(false)
const updateHeader = () => {
  headerScrolled.value = window.scrollY > 24
}

watch(() => route.fullPath, () => {
  mobileMenuOpen.value = false
})
onMounted(() => {
  updateHeader()
  window.addEventListener('scroll', updateHeader, {passive: true})
})
onBeforeUnmount(() => window.removeEventListener('scroll', updateHeader))

const { hubUrl } = useRuntimeConfig().public
const ecommerce = computed(() => route.path === '/e-commerce' || route.path.startsWith('/e-commerce/'))
const commerceNavigation = [
  { label: 'E-commerce', to: '/e-commerce' },
  { label: 'Plataforma', to: '/e-commerce/plataforma' },
  { label: 'Preços', to: '/e-commerce/precos' },
  { label: 'Recursos', to: '/e-commerce/recursos' },
]
const ecosystemNavigation = [
  { label: 'Ecossistema', to: '/ecossistema' },
  { label: 'Soluções', to: '/solucoes' },
  { label: 'Sobre a Elínea', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]
const navigation = computed(() => ecommerce.value ? commerceNavigation : ecosystemNavigation)
const accountUrl = computed(() => ecommerce.value ? 'https://admin.elinea.com.br' : hubUrl)
const accountLabel = computed(() => ecommerce.value ? 'Entrar' : 'Área do cliente')
const action = computed(() => ecommerce.value
  ? { label: 'Contratar loja', to: '/e-commerce/contratar-loja' }
  : { label: 'Conhecer o E-commerce', to: '/e-commerce' })
</script>

<template>
  <header data-header class="premium-header" :class="{ 'is-scrolled': headerScrolled, 'is-light': light }">
    <div class="site-container header-inner">
      <NuxtLink to="/" class="site-logo" aria-label="Elínea — início">
        <img class="logo-white" :src="logoWhiteUrl" alt="">
        <img class="logo-color" :src="logoUrl" alt="">
      </NuxtLink>
      <nav class="desktop-nav" aria-label="Navegação principal">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      </nav>
      <a v-if="accountUrl" class="login-link" :href="accountUrl"><User :size="15" aria-hidden="true" />{{ accountLabel }}</a>
      <MarketingButton class="header-cta" variant="solid" :href="action.to">{{ action.label }}
        <template #icon>
          <ArrowRight :size="15"/>
        </template>
      </MarketingButton>
      <button class="menu-toggle" type="button" aria-label="Alternar menu" :aria-expanded="mobileMenuOpen"
              aria-controls="menu-mobile" @click="mobileMenuOpen = !mobileMenuOpen">
        <X v-if="mobileMenuOpen" :size="23"/>
        <Menu v-else :size="23"/>
      </button>
    </div>
    <nav v-if="mobileMenuOpen" id="menu-mobile" class="mobile-nav" aria-label="Navegação móvel">
      <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      <NuxtLink :to="action.to">{{ action.label }}</NuxtLink>
      <a v-if="accountUrl" class="mobile-login-link" :href="accountUrl"><User :size="16" aria-hidden="true" />{{ accountLabel }}</a>
    </nav>
  </header>
</template>
