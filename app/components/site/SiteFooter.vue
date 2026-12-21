<script setup lang="ts">
import logoWhiteUrl from '~/assets/images/logo-elinea-white.svg'
import { Mail } from '@lucide/vue'

const props = defineProps<{ institutional?: boolean }>()

const route = useRoute()
const config = useRuntimeConfig()
const { openPreferences } = useCookieConsent()

const isEcommerce = computed(() => !props.institutional && (route.path === '/e-commerce' || route.path.startsWith('/e-commerce/')))
const isInstitutional = computed(() => !isEcommerce.value)
const tagline = computed(() => isInstitutional.value
  ? 'Ecossistema de módulos digitais para empresas.'
  : 'Plataforma de e-commerce para vender com estrutura.')

const defaultInstagramUrl = 'https://www.instagram.com/genios.midia/'
const defaultFacebookUrl = 'https://www.facebook.com/genios.midia/'

const instagramUrl = computed(() => {
  const url = config.public.instagramUrl?.trim()
  return !url || /^https?:\/\/(www\.)?instagram\.com\/?$/i.test(url) ? defaultInstagramUrl : url
})

const facebookUrl = computed(() => {
  const url = config.public.facebookUrl?.trim()
  return !url || /^https?:\/\/(www\.)?facebook\.com\/?$/i.test(url) ? defaultFacebookUrl : url
})
</script>

<template>
  <footer id="rodape" class="site-footer">
    <div class="footer-container">
      <div class="footer-main">
        <div class="footer-brand">
          <NuxtLink to="/" class="footer-logo" aria-label="Elínea, início">
            <img :src="logoWhiteUrl" alt="">
          </NuxtLink>
          <p class="footer-brand__tagline">{{ tagline }}</p>
          <a class="footer-contact" href="mailto:contato@elinea.com.br">contato@elinea.com.br</a>
          <div class="footer-social" role="group" aria-label="Redes sociais da Elínea">
            <h2>Redes Sociais</h2>
            <div>
              <a :href="instagramUrl" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Elínea">
                <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" aria-label="Facebook da Elínea">
                <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
                  <path d="M14.2 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.2v2.2H8.5V13H11v8h3.2Z" />
                </svg>
              </a>
              <a href="mailto:contato@elinea.com.br" aria-label="E-mail da Elínea">
                <Mail :size="23" :stroke-width="1.8" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <nav
          class="footer-links"
          :class="isInstitutional ? 'footer-links--three' : 'footer-links--four'"
          aria-label="Navegação do rodapé"
        >
          <template v-if="isInstitutional">
            <div class="footer-links__group">
              <h2>Elínea</h2>
              <NuxtLink to="/">Início</NuxtLink>
              <NuxtLink to="/ecossistema">Nosso ecossistema</NuxtLink>
              <NuxtLink to="/solucoes">Soluções</NuxtLink>
              <NuxtLink to="/sobre">Sobre a Elínea</NuxtLink>
            </div>
            <div class="footer-links__group">
              <h2>Módulos</h2>
              <NuxtLink to="/e-commerce">Elínea E-commerce</NuxtLink>
              <NuxtLink to="/elinea-ai">Elínea AI</NuxtLink>
              <a v-if="config.public.hubUrl" :href="config.public.hubUrl">Área do cliente</a>
            </div>
            <div class="footer-links__group">
              <h2>Atendimento</h2>
              <NuxtLink to="/contato">Fale com a Elínea</NuxtLink>
              <NuxtLink to="/documentacao">Documentação</NuxtLink>
            </div>
          </template>

          <template v-else>
            <div class="footer-links__group">
              <h2>E-commerce</h2>
              <NuxtLink to="/e-commerce">Visão geral</NuxtLink>
              <NuxtLink to="/e-commerce/plataforma">Plataforma</NuxtLink>
              <NuxtLink to="/e-commerce/recursos">Recursos</NuxtLink>
              <NuxtLink to="/e-commerce/precos">Preços</NuxtLink>
              <NuxtLink to="/e-commerce/contratar-loja">Contratar loja</NuxtLink>
            </div>
            <div class="footer-links__group">
              <h2>Operação</h2>
              <NuxtLink to="/e-commerce/operacao/pagamentos">Pagamentos</NuxtLink>
              <NuxtLink to="/e-commerce/operacao/frete-e-logistica">Frete e logística</NuxtLink>
              <NuxtLink to="/e-commerce/operacao/gestao-e-erp">Gestão e ERP</NuxtLink>
              <NuxtLink to="/e-commerce/operacao/whatsapp">WhatsApp</NuxtLink>
              <NuxtLink to="/e-commerce/operacao/dados-e-crescimento">Dados e crescimento</NuxtLink>
            </div>
            <div class="footer-links__group">
              <h2>Ecossistema</h2>
              <NuxtLink to="/e-commerce/ecossistema/integracoes">Integrações</NuxtLink>
              <NuxtLink to="/e-commerce/ecossistema/migracao">Migração</NuxtLink>
              <NuxtLink to="/ecossistema">Ecossistema Elínea</NuxtLink>
              <NuxtLink to="/elinea-ai">Elínea AI</NuxtLink>
            </div>
            <div class="footer-links__group">
              <h2>Atendimento</h2>
              <NuxtLink to="/documentacao">Documentação</NuxtLink>
              <NuxtLink to="/contato">Fale com a Elínea</NuxtLink>
              <a href="https://admin.elinea.com.br">Painel da loja</a>
            </div>
          </template>
        </nav>
      </div>

      <div class="footer-bottom">
        <nav class="footer-privacy" aria-label="Privacidade e cookies">
          <NuxtLink to="/termos">Termos de uso e contratação</NuxtLink>
          <NuxtLink to="/privacidade">Política de privacidade</NuxtLink>
          <NuxtLink to="/cookies">Política de cookies</NuxtLink>
          <button class="footer-privacy-button" type="button" @click="openPreferences">Gerenciar cookies</button>
        </nav>
      </div>
      <div class="footer-credits">
        <p class="footer-meta__legal">© 2026 Elínea. Todos os direitos reservados.</p>
        <p class="footer-meta__owner">Powered by <strong>Gênios Mídia - Soluções Digitais</strong></p>
      </div>
    </div>
  </footer>
</template>
