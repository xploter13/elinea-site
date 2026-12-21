<script setup lang="ts">
import { ArrowRight, MessageCircle, X } from '@lucide/vue'
import { whatsappContactUrl } from '~/data/contact'

type FieldKey = 'name' | 'email' | 'phone' | 'company' | 'topic' | 'format'

const route = useRoute()

const topicOptions = [
  'Conhecer o ecossistema e o módulo de E-commerce',
  'Avaliar planos e formatos de implantação',
  'Assunto institucional ou parceria',
] as const

const formatOptions = [
  'Com autonomia',
  'Com especialista',
  'Escopo sob consulta',
  'Ainda estou avaliando',
] as const

const needOptions = [
  'Ecossistema Elínea',
  'Módulo de E-commerce',
  'Planos e valores',
  'Implantação',
  'Parceria ou institucional',
  'Projetos com a Gênios Mídia',
] as const

const isOpen = ref(false)
const widgetRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const nameInputRef = ref<HTMLInputElement | null>(null)
const emailInputRef = ref<HTMLInputElement | null>(null)
const phoneInputRef = ref<HTMLInputElement | null>(null)
const companyInputRef = ref<HTMLInputElement | null>(null)
const topicSelectRef = ref<HTMLSelectElement | null>(null)
const formatSelectRef = ref<HTMLSelectElement | null>(null)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  company: '',
  topic: '',
  format: '',
  needs: [] as string[],
})

const errors = reactive<Partial<Record<FieldKey, string>>>({})

function clearError(field: FieldKey) {
  if (errors[field]) delete errors[field]
}

function toggleNeed(option: string) {
  const index = form.needs.indexOf(option)
  if (index >= 0) {
    form.needs.splice(index, 1)
  } else {
    form.needs.push(option)
  }
}

async function openWidget() {
  isOpen.value = true
  await nextTick()
  nameInputRef.value?.focus()
}

function closeWidget(restoreFocus = false) {
  if (!isOpen.value) return
  isOpen.value = false
  if (restoreFocus) {
    nextTick(() => triggerRef.value?.focus())
  }
}

function toggleWidget() {
  if (isOpen.value) {
    closeWidget(false)
  } else {
    openWidget()
  }
}

function validate(): FieldKey | null {
  const keys: FieldKey[] = ['name', 'email', 'phone', 'company', 'topic', 'format']
  for (const key of keys) delete errors[key]

  const name = form.name.trim()
  const email = form.email.trim()
  const phone = form.phone.trim()
  const company = form.company.trim()

  if (!name) errors.name = 'Informe seu nome.'
  if (!email) {
    errors.email = 'Informe seu e-mail.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Informe um e-mail válido.'
  }
  if (!phone) {
    errors.phone = 'Informe seu telefone ou WhatsApp.'
  } else if (phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Informe um número com DDD.'
  }
  if (!company) errors.company = 'Informe sua empresa.'
  if (!form.topic) errors.topic = 'Selecione um assunto.'
  if (!form.format) errors.format = 'Selecione um formato.'

  return keys.find(key => Boolean(errors[key])) ?? null
}

function focusField(field: FieldKey) {
  const map: Record<FieldKey, HTMLElement | null> = {
    name: nameInputRef.value,
    email: emailInputRef.value,
    phone: phoneInputRef.value,
    company: companyInputRef.value,
    topic: topicSelectRef.value,
    format: formatSelectRef.value,
  }
  map[field]?.focus()
}

function buildMessage() {
  const lines = [
    'Olá! Gostaria de falar com a equipe da Elínea.',
    '',
    `Nome: ${form.name.trim()}`,
    `E-mail: ${form.email.trim()}`,
    `Telefone / WhatsApp: ${form.phone.trim()}`,
    `Empresa: ${form.company.trim()}`,
    `Assunto: ${form.topic}`,
    `Formato de interesse: ${form.format}`,
  ]

  if (form.needs.length > 0) {
    lines.push(`O que precisa: ${form.needs.join(', ')}`)
  }

  return lines.join('\n')
}

function handleSubmit() {
  const firstInvalid = validate()
  if (firstInvalid) {
    focusField(firstInvalid)
    return
  }

  const url = whatsappContactUrl(buildMessage())
  if (import.meta.client) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  closeWidget(true)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    closeWidget(true)
  }
}

function onPointerDown(event: PointerEvent) {
  if (!isOpen.value || !widgetRef.value) return
  if (event.target instanceof Node && !widgetRef.value.contains(event.target)) {
    closeWidget(false)
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('pointerdown', onPointerDown)
})

watch(() => route.fullPath, () => {
  closeWidget(false)
})
</script>

<template>
  <div v-if="route.path !== '/apresentacao'" ref="widgetRef" class="contact-widget">
    <Transition name="contact-popover">
      <section
        v-if="isOpen"
        id="contact-widget-dialog"
        class="contact-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="contact-widget-title"
      >
        <header class="contact-panel__head">
          <div>
            <h2 id="contact-widget-title" class="contact-panel__title">Fale conosco</h2>
            <p class="contact-panel__subtitle">Resposta em poucas horas pelo WhatsApp</p>
          </div>
          <button
            type="button"
            class="contact-panel__close"
            aria-label="Fechar formulário de contato"
            @click="closeWidget(true)"
          >
            <X :size="18" aria-hidden="true" />
          </button>
        </header>

        <form class="contact-panel__form" novalidate @submit.prevent="handleSubmit">
          <div class="contact-panel__grid">
            <div class="contact-field">
              <label class="sr-only" for="cw-name">Nome</label>
              <input
                id="cw-name"
                ref="nameInputRef"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Nome *"
                :aria-invalid="Boolean(errors.name)"
                :aria-describedby="errors.name ? 'cw-name-error' : undefined"
                @input="clearError('name')"
              >
              <small v-if="errors.name" id="cw-name-error" class="contact-field__error" role="alert">
                {{ errors.name }}
              </small>
            </div>

            <div class="contact-field">
              <label class="sr-only" for="cw-email">E-mail</label>
              <input
                id="cw-email"
                ref="emailInputRef"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="E-mail *"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'cw-email-error' : undefined"
                @input="clearError('email')"
              >
              <small v-if="errors.email" id="cw-email-error" class="contact-field__error" role="alert">
                {{ errors.email }}
              </small>
            </div>

            <div class="contact-field">
              <label class="sr-only" for="cw-phone">Telefone / WhatsApp</label>
              <input
                id="cw-phone"
                ref="phoneInputRef"
                v-model="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="Telefone / WhatsApp *"
                :aria-invalid="Boolean(errors.phone)"
                :aria-describedby="errors.phone ? 'cw-phone-error' : undefined"
                @input="clearError('phone')"
              >
              <small v-if="errors.phone" id="cw-phone-error" class="contact-field__error" role="alert">
                {{ errors.phone }}
              </small>
            </div>

            <div class="contact-field">
              <label class="sr-only" for="cw-company">Empresa</label>
              <input
                id="cw-company"
                ref="companyInputRef"
                v-model="form.company"
                type="text"
                autocomplete="organization"
                placeholder="Empresa *"
                :aria-invalid="Boolean(errors.company)"
                :aria-describedby="errors.company ? 'cw-company-error' : undefined"
                @input="clearError('company')"
              >
              <small v-if="errors.company" id="cw-company-error" class="contact-field__error" role="alert">
                {{ errors.company }}
              </small>
            </div>
          </div>

          <div class="contact-panel__grid contact-panel__grid--selects">
            <div class="contact-field">
              <label class="contact-field__label" for="cw-topic">Assunto principal *</label>
              <select
                id="cw-topic"
                ref="topicSelectRef"
                v-model="form.topic"
                :class="{ 'is-placeholder': !form.topic }"
                :aria-invalid="Boolean(errors.topic)"
                :aria-describedby="errors.topic ? 'cw-topic-error' : undefined"
                @change="clearError('topic')"
              >
                <option value="" disabled>Selecione</option>
                <option v-for="option in topicOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <small v-if="errors.topic" id="cw-topic-error" class="contact-field__error" role="alert">
                {{ errors.topic }}
              </small>
            </div>

            <div class="contact-field">
              <label class="contact-field__label" for="cw-format">Formato de interesse *</label>
              <select
                id="cw-format"
                ref="formatSelectRef"
                v-model="form.format"
                :class="{ 'is-placeholder': !form.format }"
                :aria-invalid="Boolean(errors.format)"
                :aria-describedby="errors.format ? 'cw-format-error' : undefined"
                @change="clearError('format')"
              >
                <option value="" disabled>Selecione</option>
                <option v-for="option in formatOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <small v-if="errors.format" id="cw-format-error" class="contact-field__error" role="alert">
                {{ errors.format }}
              </small>
            </div>
          </div>

          <fieldset class="contact-needs">
            <legend class="contact-field__label">O que você precisa? (selecione)</legend>
            <div class="contact-needs__list">
              <button
                v-for="option in needOptions"
                :key="option"
                type="button"
                class="contact-chip"
                :class="{ 'is-selected': form.needs.includes(option) }"
                :aria-pressed="form.needs.includes(option)"
                @click="toggleNeed(option)"
              >
                {{ option }}
              </button>
            </div>
          </fieldset>

          <button type="submit" class="contact-panel__submit">
            <span>Falar pelo WhatsApp</span>
            <ArrowRight :size="17" aria-hidden="true" />
          </button>
        </form>
      </section>
    </Transition>

    <button
      ref="triggerRef"
      type="button"
      class="contact-trigger"
      :aria-expanded="isOpen"
      aria-controls="contact-widget-dialog"
      aria-haspopup="dialog"
      @click="toggleWidget"
    >
      <MessageCircle :size="20" :stroke-width="2" aria-hidden="true" />
      <span>Fale conosco</span>
    </button>
  </div>
</template>

<style scoped>
.contact-widget {
  position: fixed;
  z-index: 40;
  right: max(1.5rem, env(safe-area-inset-right));
  bottom: max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem), var(--cookie-banner-height, 0px));
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
}

.contact-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  height: 52px;
  padding: 0 1.35rem;
  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: 999px;
  background: var(--green);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 10px 28px -8px rgb(7 17 15 / 38%);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.contact-trigger:hover {
  background: #067c4f;
  transform: translateY(-2px);
  box-shadow: 0 14px 32px -10px rgb(7 17 15 / 44%);
}

.contact-trigger:focus-visible {
  outline: 3px solid var(--green-bright);
  outline-offset: 4px;
}

.contact-panel {
  width: min(416px, calc(100vw - 2rem));
  max-height: min(640px, calc(100svh - 7.5rem - var(--cookie-banner-height, 0px)));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 1.125rem;
  background: var(--white);
  box-shadow: 0 24px 60px -18px rgb(7 17 15 / 32%);
}

.contact-panel__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.25rem;
  background: var(--green);
  color: var(--white);
}

.contact-panel__title {
  color: var(--white);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.contact-panel__subtitle {
  margin-top: 0.2rem;
  color: rgb(255 255 255 / 88%);
  font-size: 0.84rem;
  font-weight: 400;
  line-height: 1.35;
}

.contact-panel__close {
  display: grid;
  flex: 0 0 auto;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 18%);
  color: var(--white);
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.contact-panel__close:hover {
  background: rgb(255 255 255 / 28%);
}

.contact-panel__close:focus-visible {
  outline: 2px solid var(--white);
  outline-offset: 2px;
}

.contact-panel__form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.2rem 1.25rem 1.25rem;
  overflow-y: auto;
}

.contact-panel__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.contact-field__label {
  color: var(--ink-2);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.3;
}

.contact-field input,
.contact-field select {
  width: 100%;
  height: 42px;
  padding: 0 0.8rem;
  border: 1px solid rgb(13 23 21 / 16%);
  border-radius: 0.65rem;
  background: var(--white);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.3;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.contact-field input::placeholder {
  color: var(--muted);
}

.contact-field select {
  padding-right: 2rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2314221f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.65rem center;
  background-size: 15px;
  text-overflow: ellipsis;
}

.contact-field select.is-placeholder {
  color: var(--muted);
}

.contact-field input:focus,
.contact-field select:focus {
  outline: none;
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgb(7 148 94 / 16%);
}

.contact-field input[aria-invalid='true'],
.contact-field select[aria-invalid='true'] {
  border-color: #c93636;
  box-shadow: 0 0 0 3px rgb(201 54 54 / 12%);
}

.contact-field__error {
  color: #b42318;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.3;
}

.contact-needs {
  margin: 0.1rem 0 0;
  padding: 0;
  border: 0;
}

.contact-needs__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.5rem;
}

.contact-chip {
  padding: 0.45rem 0.85rem;
  border: 1px solid rgb(13 23 21 / 14%);
  border-radius: 999px;
  background: var(--white);
  color: var(--ink-2);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.25;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
}

.contact-chip:hover {
  border-color: var(--green);
  color: var(--ink);
}

.contact-chip.is-selected {
  border-color: var(--green);
  background: var(--green-light);
  color: #073d2a;
  font-weight: 600;
}

.contact-chip:focus-visible {
  outline: 2px solid var(--green);
  outline-offset: 2px;
}

.contact-panel__submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 48px;
  margin-top: 0.25rem;
  padding: 0 1.25rem;
  border: 0;
  border-radius: 999px;
  background: var(--green);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.contact-panel__submit:hover {
  background: #067c4f;
}

.contact-panel__submit:focus-visible {
  outline: 3px solid var(--green-bright);
  outline-offset: 3px;
}

.contact-popover-enter-active,
.contact-popover-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
  transform-origin: bottom right;
}

.contact-popover-enter-from,
.contact-popover-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}

@media (max-width: 767px) {
  .contact-widget {
    right: max(1rem, env(safe-area-inset-right));
  }

  .contact-panel {
    width: calc(100vw - 2rem);
  }
}

@media (max-width: 420px) {
  .contact-panel__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-trigger,
  .contact-panel__close,
  .contact-field input,
  .contact-field select,
  .contact-chip,
  .contact-panel__submit,
  .contact-popover-enter-active,
  .contact-popover-leave-active {
    transition: none;
  }

  .contact-trigger:hover {
    transform: none;
  }
}

@media print {
  .contact-widget {
    display: none;
  }
}
</style>
