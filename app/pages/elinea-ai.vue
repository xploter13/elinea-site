<script setup lang="ts">
import { createBillingClient, type AiBillingCheckout } from '@elinea/sdk/billing'
import { createCoreClient, getApiErrorMessage, parseAccountReference, type CoreCompany } from '@elinea/sdk/core'

const title = 'Elínea AI | Prospecção comercial'
const description = 'Conheça a Elínea AI, em desenvolvimento para pesquisar empresas, qualificar leads e revisar abordagens comerciais.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const route = useRoute()
const { public: { billingApiBase, coreApiBase } } = useRuntimeConfig()
const configured = Boolean(billingApiBase && coreApiBase)
const token = ref('')
const email = ref('')
const password = ref('')
const companies = ref<CoreCompany[]>([])
const company = ref<number>()
const order = ref<AiBillingCheckout>()
const busy = ref(false)
const message = ref('')
const orderId = computed(() => typeof route.query.pedido === 'string'
  && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(route.query.pedido) ? route.query.pedido : undefined)
const core = () => createCoreClient({ baseUrl: coreApiBase, getAccessToken: () => token.value, credentials: 'omit', timeoutMs: 10000 })
const billing = createBillingClient({ baseUrl: billingApiBase, coreBaseUrl: coreApiBase, getAccessToken: () => token.value, timeoutMs: 20000 })
const { data: offer, pending, error, refresh } = useAsyncData('ai-billing-offer', async () => {
  return configured ? (await billing.ai.offer()).data : null
}, { server: false, immediate: configured, default: () => null })

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const paymentMessage = computed(() => {
  switch (order.value?.payment_state) {
    case 'awaiting_payment': return 'Aguardando pagamento no Stripe.'
    case 'payment_processing': return 'O Stripe está processando o pagamento.'
    case 'payment_confirmed':
      return ['canceled', 'unpaid', 'past_due', 'paused'].includes(order.value.subscription_status ?? '')
        ? 'Confira a situação da assinatura de teste com a equipe Elínea.'
        : 'Pagamento de teste confirmado. A ativação do workspace pertence à próxima etapa.'
    case 'payment_failed': return 'O Stripe informou que o pagamento de teste falhou.'
    case 'expired': return 'O checkout de teste expirou. Você pode iniciar outra contratação.'
    default: return ''
  }
})

async function run(action: () => Promise<void>, fallback: string) {
  if (busy.value) return
  busy.value = true
  message.value = ''
  try {
    await action()
  } catch (error) {
    message.value = getApiErrorMessage(error, fallback)
  } finally {
    busy.value = false
  }
}

async function readOrder(id: string) {
  if (!company.value) throw new Error('Selecione a empresa que iniciou a contratação.')
  order.value = (await billing.ai.checkout(company.value, id)).data
}

async function login() {
  await run(async () => {
    const session = await core().session.login(email.value.trim(), password.value)
    token.value = session.data.token
    try {
      companies.value = (await core().companies.list()).data.filter(item => item.role === 'owner')
    } catch (error) {
      token.value = ''
      throw error
    }
    const requested = parseAccountReference(route.query.empresa)
    company.value = companies.value.find(item => String(item.id) === requested)?.id
      ?? (companies.value.length === 1 ? companies.value[0]?.id : undefined)
    if (orderId.value && company.value) await readOrder(orderId.value)
  }, 'Não foi possível acessar a conta Elínea.')
  password.value = ''
}

async function logout() {
  const client = core()
  await run(async () => {
    try { await client.session.logout() } finally {
      token.value = ''
      companies.value = []
      company.value = undefined
      order.value = undefined
    }
  }, 'Não foi possível encerrar a sessão no Core.')
}

function redirectToCheckout(value: string) {
  const url = new URL(value)
  if (url.origin !== 'https://checkout.stripe.com' || url.username || url.password) throw new Error('Checkout inválido.')
  window.location.assign(url.href)
}

async function startCheckout() {
  await run(async () => {
    if (!company.value) return
    order.value = (await billing.ai.start(company.value)).data
    if (order.value.checkout_url) redirectToCheckout(order.value.checkout_url)
  }, 'Não foi possível abrir o checkout.')
}

async function refreshOrder() {
  const id = order.value?.id ?? orderId.value
  if (id) await run(() => readOrder(id), 'Não foi possível consultar o pedido.')
}
</script>

<template>
  <main class="ai-offer">
    <div class="ai-offer__shell">
      <div class="ai-offer__intro">
        <NuxtLink to="/#produtos">Ecossistema Elínea</NuxtLink>
        <h1>Elínea AI</h1>
        <p>Pesquise empresas, avalie os leads pelo perfil da sua campanha e prepare abordagens para sua equipe revisar.</p>
        <ul>
          <li>Campanhas por segmento e localidade</li>
          <li>Qualificação pelo perfil de cliente ideal</li>
          <li>Rascunhos com revisão humana</li>
        </ul>
      </div>

      <section class="ai-offer__checkout" aria-labelledby="ai-checkout-title">
        <h2 id="ai-checkout-title">Assinatura mensal</h2>
        <p v-if="offer" class="ai-offer__price">{{ money.format(offer.amount / 100) }} <span>por mês</span></p>
        <p v-if="configured && (offer || orderId)">Ambiente de teste. Use os dados de teste do Stripe.</p>
        <p v-if="configured && pending" role="status">Consultando a oferta…</p>
        <div v-else-if="configured && error">
          <p role="alert">Não foi possível consultar a oferta.</p>
          <button class="ai-offer__secondary" type="button" @click="refresh()">Tentar novamente</button>
        </div>
        <p v-else-if="!offer && !orderId">Contratação indisponível neste ambiente.</p>

        <template v-if="configured && (offer || orderId)">
          <form v-if="!token" class="ai-offer__form" @submit.prevent="login">
            <p>{{ orderId ? 'Entre como proprietário para acompanhar o pedido.' : 'Entre como proprietário da empresa que receberá o workspace.' }}</p>
            <label>E-mail da conta Elínea
              <input v-model="email" type="email" autocomplete="username" maxlength="254" required :disabled="busy">
            </label>
            <label>Senha da conta Elínea
              <input v-model="password" type="password" autocomplete="current-password" maxlength="255" required :disabled="busy">
            </label>
            <button class="ai-offer__primary" type="submit" :disabled="busy">{{ busy ? 'Entrando…' : 'Entrar na conta Elínea' }}</button>
          </form>
          <div v-else class="ai-offer__form">
            <div v-if="order" class="ai-offer__status" role="status">{{ paymentMessage }}</div>
            <button v-if="order || orderId" class="ai-offer__secondary" type="button" :disabled="busy" @click="refreshOrder">Atualizar situação</button>
            <template v-if="offer && companies.length && (!order || order.payment_state === 'expired')">
              <label>Empresa
                <select v-model="company" :disabled="busy">
                  <option :value="undefined">Selecione a empresa</option>
                  <option v-for="item in companies" :key="item.id" :value="item.id">{{ item.name }}</option>
                </select>
              </label>
              <button class="ai-offer__primary" type="button" :disabled="busy || !company" @click="startCheckout">
                {{ busy ? 'Abrindo checkout…' : 'Abrir checkout de teste' }}
              </button>
            </template>
            <button v-if="order?.checkout_url" class="ai-offer__primary" type="button" :disabled="busy" @click="startCheckout">Continuar no Stripe</button>
            <p v-if="!companies.length">Sua conta precisa ser proprietária de uma empresa Elínea para contratar.</p>
            <button class="ai-offer__secondary" type="button" :disabled="busy" @click="logout">Sair da conta</button>
          </div>
          <p v-if="message" class="ai-offer__error" role="alert">{{ message }}</p>
        </template>
      </section>
    </div>
  </main>
</template>

<style scoped>
.ai-offer { padding: clamp(2.5rem, 7vw, 6rem) 1.25rem; background: #f1f8f4; color: #183329; }
.ai-offer__shell { max-width: 68rem; margin: 0 auto; display: grid; align-items: start; gap: clamp(2rem, 6vw, 5rem); }
.ai-offer__intro { padding-top: .6rem; }
.ai-offer__intro a, .ai-offer__secondary { color: #126346; font-weight: 650; text-decoration: underline; text-underline-offset: .2em; }
.ai-offer h1 { margin: .75rem 0; font-size: clamp(3rem, 8vw, 5.75rem); font-weight: 720; line-height: 1.02; letter-spacing: -.055em; }
.ai-offer__intro p { max-width: 38ch; font-size: 1.2rem; line-height: 1.55; }
.ai-offer__intro ul { border-top: 1px solid #afc8bc; margin-top: 1.75rem; padding-top: 1rem; display: grid; gap: .5rem; list-style: disc inside; }
.ai-offer__checkout { background: white; padding: clamp(1.25rem, 4vw, 2rem); border: 1px solid #afc8bc; border-radius: .75rem; }
.ai-offer__checkout h2 { font-size: 1.4rem; font-weight: 700; }
.ai-offer__checkout p { margin-top: .65rem; }
.ai-offer__price { font-size: 1.9rem; font-weight: 720; }
.ai-offer__price span { font-size: 1rem; font-weight: 500; }
.ai-offer__form { display: grid; gap: .85rem; margin-top: 1.25rem; }
.ai-offer__form label { display: grid; gap: .3rem; font-weight: 600; }
.ai-offer__form input, .ai-offer__form select { width: 100%; min-height: 2.8rem; border: 1px solid #8ba799; border-radius: .4rem; padding: .45rem .75rem; background: white; }
.ai-offer__primary { min-height: 2.85rem; background: #126346; color: white; font-weight: 700; border-radius: .4rem; padding: .55rem .9rem; }
.ai-offer__primary:disabled { opacity: .55; cursor: not-allowed; }
.ai-offer__secondary { justify-self: start; min-height: 2.5rem; }
.ai-offer__status { border-left: .2rem solid #126346; background: #f1f8f4; padding: .65rem .85rem; }
.ai-offer__error { color: #9c211a; }
@media (min-width: 50rem) { .ai-offer__shell { grid-template-columns: minmax(0, 1fr) minmax(0, 26rem); } }
</style>
