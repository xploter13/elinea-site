import assert from 'node:assert/strict'
import { test } from 'node:test'
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'
import { computed, ref, reactive, watch, nextTick } from 'vue'
const sdk = fileURLToPath(new URL('../../elinea-sdk/src/', import.meta.url))
const app = fileURLToPath(new URL('../app/', import.meta.url))
const bundle = await build({ stdin: { contents: `export * from './app/composables/usePublicCommerceApi.ts';export * from './app/composables/usePublicPlans.ts';export * from './app/composables/useServiceTerms.ts'`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', alias: { '@elinea/sdk/ecommerce': `${sdk}ecommerce.ts`, '~': app } })
const modules = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`)

test('site composables use the SDK for public plans and uncached versioned terms', async () => {
  const keys = ['useRuntimeConfig', 'usePublicCommerceApi', 'useAsyncData', 'computed', 'fetch']
  const originals = new Map(keys.map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
  const requests = []
  const loaders = []
  let payload = { data: [{ id: 1, name: 'Exemplo', slug: 'example', description: null, features: [], modules: [], is_active: true }], meta: { last_page: 1 } }
  Object.assign(globalThis, {
    useRuntimeConfig: () => ({ public: { apiBase: 'https://api.example.test/api/v1' } }),
    usePublicCommerceApi: modules.usePublicCommerceApi,
    computed,
    useAsyncData: (key, load, options) => { loaders.push({ key, load, options }); return { data: ref(null), pending: ref(false), error: ref(null), refresh: load } },
    fetch: async (url, init) => { requests.push(new Request(url, init)); return Response.json(payload) },
  })
  try {
    modules.usePublicPlans()
    const plans = await loaders[0].load()
    assert.equal(plans[0].name, 'Exemplo')
    assert.equal(plans[0].tone, 'neutral')
    assert.equal(loaders[0].options.server, false)
    assert.equal(new URL(requests[0].url).searchParams.get('per_page'), '100')
    payload.meta.last_page = 2
    await assert.rejects(loaders[0].load, /Há mais planos/)
    const version = ref('1.1')
    modules.useServiceTerms(version)
    await loaders[1].load()
    assert.equal(new URL(requests.at(-1).url).pathname, '/api/v1/service-terms/1.1')
    assert.equal(requests.at(-1).cache, 'no-store')
    version.value = ''
    await loaders[1].load()
    assert.equal(new URL(requests.at(-1).url).pathname, '/api/v1/service-terms')
    assert.ok(requests.every(request => request.credentials === 'omit' && !request.headers.has('Authorization')))
  } finally {
    for (const [key, descriptor] of originals) { if (descriptor) Object.defineProperty(globalThis, key, descriptor); else delete globalThis[key] }
  }
})

function checkoutSetup(refreshChanges = () => {}, failure = null, companyChoice = null) {
  const plan = { id: 2, slug: 'example', monthly_amount: 9990, yearly_amount: 99900, implementation_amount: 0, can_checkout_monthly: true, can_checkout_yearly: true }
  const plans = ref([plan]), terms = ref({ version: '1.1', sha256: 'example-hash' })
  const company = ref(companyChoice)
  const calls = [], redirects = []
  const context = {
    computed, ref, reactive, watch, nextTick,
    useTemplateRef: () => company,
    useRoute: () => ({ query: { plano: 'example', periodo: 'monthly' } }),
    usePublicPlans: () => ({ data: plans, pending: ref(false), error: ref(null), refresh: async () => refreshChanges({ plans, terms, company }) }),
    useServiceTerms: () => ({ document: terms, error: ref(null), refresh: async () => {} }),
    usePublicCommerceApi: () => ({ implementationCheckouts: { create: async body => { calls.push(body); if (failure) throw failure; return { checkout_url: 'https://example.test/pay' } } } }),
    termsAcceptancePayload: (accepted, doc) => ({ terms_accepted: accepted, terms_version: doc.version, terms_sha256: doc.sha256 }),
    isValidCpf: () => true, normalizeCpf: value => value.replace(/\D/g, ''), useSeoMeta: () => {},
    window: { location: { origin: 'https://example.test', assign: url => redirects.push(url) } },
  }
  const source = readFileSync('app/pages/e-commerce/contratar-loja.vue', 'utf8').match(/<script setup lang="ts">([\s\S]*?)<\/script>/)[1]
  const code = stripTypeScriptTypes(source.replace(/^import .*$/gm, ''))
  runInNewContext(code + ';globalThis.page = { submitCheckout, form, termsAccepted, submitting, errors, submitError }', context)
  Object.assign(context.page.form, { owner_name: ' Exemplo ', owner_email: ' example@example.test ', owner_cpf: '529.982.247-25', phone: '', store_name: ' Loja de exemplo ', segment: ' Varejo ' })
  context.page.termsAccepted.value = true
  return { ...context, calls, redirects }
}

test('contracting keeps acceptance, normalized fields and configured return URLs', async () => {
  const { page, calls, redirects } = checkoutSetup()
  await page.submitCheckout()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].owner_cpf, '52998224725')
  assert.equal(calls[0].owner_name, 'Exemplo')
  assert.equal(calls[0].terms_version, '1.1')
  assert.equal(calls[0].terms_sha256, 'example-hash')
  assert.equal('core_provisioning_token' in calls[0], false)
  assert.equal(calls[0].success_url, 'https://example.test/compra-concluida')
  assert.equal(calls[0].cancel_url, 'https://example.test/e-commerce/contratar-loja?plano=example&periodo=monthly')
  assert.deepEqual(redirects, ['https://example.test/pay'])
  assert.equal(page.submitting.value, false)
})

test('checkout sends the selected company authorization only in the request body', async () => {
  const token = 'a'.repeat(64)
  const { page, calls, redirects } = checkoutSetup(
    ({ company }) => { company.value = null },
    undefined,
    { issueToken: async () => token },
  )
  await page.submitCheckout()
  assert.equal(calls[0].core_provisioning_token, token)
  assert.ok([calls[0].success_url, calls[0].cancel_url, ...redirects].every(url => !url.includes(token)))
})

test('changed terms or prices stop contracting before creating a checkout', async () => {
  for (const change of [({ terms }) => { terms.value = { ...terms.value, sha256: 'updated' } }, ({ plans }) => { plans.value = [{ ...plans.value[0], monthly_amount: 14990 }] }]) {
    const { page, calls, redirects } = checkoutSetup(change)
    await page.submitCheckout()
    assert.equal(calls.length, 0)
    assert.deepEqual(redirects, [])
    assert.ok(page.submitError.value || page.errors.terms_accepted)
    assert.equal(page.submitting.value, false)
  }
})

test('SDK-style validation errors stay attached to their fields and do not redirect', async () => {
  const { page, redirects } = checkoutSetup(undefined, { data: { errors: { owner_email: ['Revise o e-mail.'], terms_version: ['Revise os termos.'] } } })
  await page.submitCheckout()
  assert.equal(page.errors.owner_email, 'Revise o e-mail.')
  assert.equal(page.errors.terms_accepted, 'Revise os termos.')
  assert.equal(page.termsAccepted.value, false)
  assert.equal(page.submitting.value, false)
  assert.deepEqual(redirects, [])
})

test('a prerendered checkout confirmation waits for Nuxt to restore the order query', async () => {
  const source = readFileSync('app/pages/compra-concluida.vue', 'utf8').match(/<script setup lang="ts">([\s\S]*?)<\/script>/)[1]
  const order = '3856fb5e-65ee-4fb6-9a7c-aeef59a61431'
  const requests = []
  let ready
  let sync
  const route = { query: {} }
  const context = {
    useRouter: () => ({ currentRoute: { value: route } }),
    usePublicCommerceApi: () => ({ implementationCheckouts: { get: async id => {
      requests.push(id)
      return { data: { status: 'provisioned', store_name: 'Loja de teste' } }
    } } }),
    ref: value => ({ value }),
    watch: (sources, callback) => {
      sync = () => callback(sources.map(source => typeof source === 'function' ? source() : source.value), undefined, () => {})
    },
    onNuxtReady: callback => { ready = callback },
    useHead: () => {},
    useSeoMeta: () => {},
  }
  const code = stripTypeScriptTypes(source.replace(/^import .*$/gm, ''))
  runInNewContext(code + ';globalThis.confirmation = { status, storeName }', context)
  sync()
  assert.deepEqual(requests, [])
  route.query.solicitacao = order
  ready()
  sync()
  await new Promise(resolve => setImmediate(resolve))
  assert.deepEqual(requests, [order])
  assert.equal(context.confirmation.status.value, 'provisioned')
  assert.equal(context.confirmation.storeName.value, 'Loja de teste')
})
