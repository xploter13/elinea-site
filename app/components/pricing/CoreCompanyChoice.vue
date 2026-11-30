<script setup lang="ts">
import { createCoreClient, getApiErrorMessage, parseAccountReference, type CoreCompany } from '@elinea/sdk/core'

defineProps<{ disabled?: boolean }>()
const baseUrl = useRuntimeConfig().public.coreApiBase
const route = useRoute()
const requestedCompany = computed(() => parseAccountReference(route.query.empresa))
const email = ref('')
const password = ref('')
const bearer = ref('')
const companies = ref<CoreCompany[]>([])
const company = ref<number>()
const pending = ref(false)
const message = ref('')
const inputId = useId()
const client = () => createCoreClient({
  baseUrl, getAccessToken: () => bearer.value, credentials: 'omit', timeoutMs: 10000,
})

async function login() {
  if (pending.value) return
  message.value = ''
  if (!email.value.trim() || !password.value) {
    message.value = 'Informe o e-mail e a senha da sua conta Elínea.'
    return
  }
  pending.value = true
  try {
    const core = client()
    const session = await core.session.login(email.value.trim(), password.value)
    bearer.value = session.data.token
    companies.value = (await core.companies.list()).data.filter(item => item.role === 'owner')
    const requested = companies.value.find(item => String(item.id) === requestedCompany.value)
    if (requested) company.value = requested.id
    else if (requestedCompany.value && companies.value.length) {
      message.value = 'Escolha uma das empresas que sua conta pode administrar.'
    } else if (companies.value.length === 1) company.value = companies.value[0]?.id
    if (!companies.value.length) message.value = 'Esta conta ainda não é proprietária de uma empresa Elínea.'
  } catch (error) {
    message.value = getApiErrorMessage(error, 'Não foi possível acessar a conta Elínea.')
    await disconnect()
  } finally {
    password.value = ''
    pending.value = false
  }
}

async function disconnect() {
  const token = bearer.value
  bearer.value = ''
  companies.value = []
  company.value = undefined
  if (token) await createCoreClient({ baseUrl, getAccessToken: () => token, credentials: 'omit', timeoutMs: 2500 })
    .session.logout().catch(() => {})
}

async function issueToken(): Promise<string | undefined> {
  if (!baseUrl) return
  try {
    if (pending.value) throw new Error('Aguarde a verificação da conta Elínea.')
    if (!bearer.value) return
    if (!company.value) throw new Error('Selecione a empresa que receberá a loja.')
    const { data } = await client().companies.issueProvisioningIntent(company.value, 'ecommerce')
    message.value = ''
    return data.token
  } catch (error) {
    message.value = getApiErrorMessage(error, error instanceof Error ? error.message : 'Não foi possível vincular a empresa.')
    throw error
  }
}

defineExpose({ issueToken })
</script>

<template>
  <details v-if="baseUrl" class="company-choice" :open="requestedCompany ? true : undefined">
    <summary>Já tem uma empresa Elínea?</summary>
    <div v-if="!bearer" class="company-choice__fields">
      <label>
        E-mail da conta Elínea
        <input v-model="email" type="email" autocomplete="username" :disabled="disabled || pending" @keydown.enter.prevent="login">
      </label>
      <label>
        Senha da conta Elínea
        <input v-model="password" type="password" autocomplete="current-password" :disabled="disabled || pending" @keydown.enter.prevent="login">
      </label>
      <button type="button" :disabled="disabled || pending" @click="login">{{ pending ? 'Verificando…' : 'Entrar para vincular' }}</button>
    </div>
    <div v-else class="company-choice__fields">
      <label v-if="companies.length" :for="inputId">Empresa que receberá a loja</label>
      <select v-if="companies.length" :id="inputId" v-model="company" :disabled="disabled">
        <option :value="undefined">Selecione a empresa</option>
        <option v-for="item in companies" :key="item.id" :value="item.id">{{ item.name }}</option>
      </select>
      <button type="button" :disabled="disabled" @click="message = ''; disconnect()">Desconectar conta Elínea</button>
    </div>
    <p v-if="message" role="alert">{{ message }}</p>
  </details>
</template>

<style scoped>
.company-choice { border: 1px solid #dce6e0; border-radius: .65rem; padding: .8rem 1rem; color: var(--ink); }
.company-choice summary { cursor: pointer; font-weight: 600; }
.company-choice__fields { display: grid; gap: .7rem; margin-top: .8rem; }
.company-choice__fields label { display: grid; gap: .3rem; }
.company-choice__fields input, .company-choice__fields select { width: 100%; min-height: 2.75rem; padding: .45rem .65rem; border: 1px solid #afc4ba; border-radius: .4rem; background: white; }
.company-choice__fields button { justify-self: start; font-weight: 600; text-decoration: underline; padding: .35rem 0; }
.company-choice p { margin: .6rem 0 0; font-size: .9rem; color: #9c211a; }
</style>
