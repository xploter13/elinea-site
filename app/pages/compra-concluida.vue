<script setup lang="ts">
import { ArrowRight, CircleCheckBig } from '@lucide/vue'
import { MarketingButton } from '@elinea/ui/marketing'

import type { PublicMerchantApplication } from '@elinea/sdk/ecommerce/contracts/public-commerce'
type ApplicationStatus = PublicMerchantApplication['status']

const router = useRouter()
const api = usePublicCommerceApi()
const status = ref<ApplicationStatus | 'checking' | 'unknown'>('checking')
const storeName = ref('')
const ready = ref(false)

// Nuxt restores the checkout query after hydration of the static route.
onNuxtReady(() => { ready.value = true })
watch([ready, () => router.currentRoute.value.query.solicitacao], ([isReady, publicId], _, onCleanup) => {
  if (!isReady) return

  storeName.value = ''
  if (typeof publicId !== 'string' || !/^[0-9a-f-]{36}$/i.test(publicId)) {
    status.value = 'unknown'
    return
  }

  let current = true
  let attempts = 0
  let pollTimer: ReturnType<typeof setTimeout> | undefined
  onCleanup(() => {
    current = false
    clearTimeout(pollTimer)
  })
  status.value = 'checking'

  const checkStatus = async () => {
    try {
      const { data } = await api.implementationCheckouts.get(publicId)
      if (!current) return
      status.value = data.status
      storeName.value = data.store_name
    } catch {
      if (!current) return
      status.value = 'unknown'
    }

    if (status.value !== 'provisioned' && status.value !== 'canceled' && attempts++ < 24) {
      pollTimer = setTimeout(checkStatus, 5000)
    }
  }

  void checkStatus()
})

useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }] })

useSeoMeta({ title: 'Acompanhe sua contratação — Elínea', robots: 'noindex, nofollow' })
</script>

<template>
  <main class="result-page">
    <section aria-live="polite">
      <CircleCheckBig :size="58" aria-hidden="true" />
      <span>Contratação da Elínea</span>
      <template v-if="status === 'provisioned'">
        <h1>Sua loja foi criada.</h1>
        <p>{{ storeName }} está em preparação. Você receberá no e-mail informado um link para criar sua senha e acessar o painel. Confira também a pasta de spam.</p>
      </template>
      <template v-else-if="status === 'canceled'">
        <h1>Essa contratação foi cancelada.</h1>
        <p>Você pode escolher outro plano ou falar com a equipe Elínea.</p>
      </template>
      <template v-else-if="status === 'unknown'">
        <h1>Não conseguimos consultar sua solicitação.</h1>
        <p>Se você concluiu o pagamento, a confirmação será enviada ao e-mail informado. Em caso de dúvida, fale com a equipe Elínea.</p>
      </template>
      <template v-else>
        <h1>Estamos confirmando seu pagamento.</h1>
        <p>A confirmação pode levar alguns instantes. Quando o pagamento for aprovado, criaremos sua loja e enviaremos as instruções de acesso por e-mail.</p>
      </template>
      <MarketingButton class="mt-6" variant="solid" to="/">Voltar ao site<template #icon><ArrowRight :size="18" /></template></MarketingButton>
    </section>
  </main>
</template>
