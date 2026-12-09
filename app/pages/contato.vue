<script setup lang="ts">
import heroPhoto from '~/assets/images/elinea-hero-documental.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { whatsappContactUrl } from '~/data/contact'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowRight, Check, Copy } from '@lucide/vue'

const { public: { siteUrl, hubUrl } } = useRuntimeConfig()
const title = 'Contato | Elínea'
const description = 'Converse diretamente com a equipe da Elínea pelo WhatsApp comercial ou e-mail sobre o ecossistema, módulos disponíveis e implantação.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, heroPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const topics = [
  {
    id: 'ecossistema-ecommerce',
    label: 'Conhecer o ecossistema e o módulo de E-commerce',
    detail: 'Entender a estrutura da Elínea e como iniciar pelo módulo ativo de vendas online.',
    message: 'Olá! Quero conhecer o ecossistema Elínea e o módulo Elínea E-commerce para minha empresa.',
  },
  {
    id: 'planos-implantacao',
    label: 'Avaliar planos e formatos de implantação',
    detail: 'Comparar as opções Com autonomia, Com especialista ou escopo sob consulta.',
    message: 'Olá! Gostaria de avaliar os planos e formatos de implantação disponíveis na Elínea.',
  },
  {
    id: 'institucional',
    label: 'Assunto institucional ou parceria',
    detail: 'Tratar de parcerias, arquitetura do ecossistema ou projetos com a Gênios Mídia.',
    message: 'Olá! Gostaria de tratar de um assunto institucional ou parceria com a Elínea.',
  },
] as const

const attendanceFlow = [
  {
    step: '01',
    title: 'Entendimento do cenário',
    detail: 'Leitura direta do momento operacional da empresa e das prioridades imediatas.',
  },
  {
    step: '02',
    title: 'Definição do formato',
    detail: 'Indicação clara entre entrada autônoma, implantação assistida ou escopo sob consulta.',
  },
  {
    step: '03',
    title: 'Encaminhamento sem intermediários',
    detail: 'Continuidade com a mesma equipe que estrutura e acompanha os módulos da plataforma.',
  },
]

const selectedTopicId = ref<string>(topics[0].id)
const selectedTopic = computed(() => topics.find(item => item.id === selectedTopicId.value) ?? topics[0])
const whatsappUrl = computed(() => whatsappContactUrl(selectedTopic.value.message))

const copiedEmail = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  if (!import.meta.client || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText('contato@elinea.com.br')
    copiedEmail.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedEmail.value = false
    }, 2400)
  } catch {
    copiedEmail.value = false
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <InstitutionalShell class="contact-page">
    <div ref="pageRoot" class="editorial-page">
      <section class="contact-directory" aria-labelledby="contato-titulo">
        <div class="site-container editorial-container">
          <header class="contact-directory__head">
            <h1 id="contato-titulo" class="editorial-display" data-editorial-reveal>
              Fale com a Elínea.
            </h1>
            <p class="contact-directory__lead" data-editorial-reveal data-editorial-delay="0.06">
              Selecione o assunto para iniciar o atendimento direto com a equipe ou acesse os canais para empresas que já operam no ecossistema.
            </p>
          </header>

          <span class="editorial-divider" aria-hidden="true" data-editorial-rule />

          <div class="contact-directory__grid">
            <div class="contact-whatsapp" data-editorial-reveal>
              <div class="contact-whatsapp__top">
                <h2 class="contact-channel-title">WhatsApp comercial</h2>
                <p class="contact-phone">(24) 99816-4753</p>
              </div>
              <p class="editorial-body">
                Selecione o tema da conversa para abrir o atendimento já direcionado ao assunto.
              </p>

              <fieldset class="topic-selector">
                <legend class="sr-only">Assunto da conversa no WhatsApp</legend>
                <label
                  v-for="topic in topics"
                  :key="topic.id"
                  class="topic-option"
                  :class="{ 'is-selected': selectedTopicId === topic.id }"
                >
                  <input
                    v-model="selectedTopicId"
                    class="topic-option__input"
                    type="radio"
                    name="contato-assunto"
                    :value="topic.id"
                  >
                  <span class="topic-option__marker" aria-hidden="true" />
                  <span class="topic-option__copy">
                    <span class="topic-option__label">{{ topic.label }}</span>
                    <span class="topic-option__detail">{{ topic.detail }}</span>
                  </span>
                </label>
              </fieldset>

              <div class="contact-whatsapp__action">
                <MarketingButton
                  variant="primary"
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conversar pelo WhatsApp
                  <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
                </MarketingButton>
              </div>
            </div>

            <aside class="contact-channels" aria-label="Outros canais de atendimento" data-editorial-stagger>
              <article class="contact-channel-block">
                <h2 class="contact-channel-title">E-mail institucional</h2>
                <p class="editorial-body">
                  Para assuntos corporativos, propostas de parceria ou envio de informações detalhadas sobre o cenário da sua empresa.
                </p>
                <div class="contact-email-row">
                  <MarketingTextButton class="editorial-link" href="mailto:contato@elinea.com.br">
                    contato@elinea.com.br
                  </MarketingTextButton>
                  <button
                    class="copy-email-btn"
                    type="button"
                    @click="copyEmail"
                  >
                    <Check v-if="copiedEmail" :size="15" aria-hidden="true" />
                    <Copy v-else :size="15" aria-hidden="true" />
                    <span>{{ copiedEmail ? 'Copiado' : 'Copiar' }}</span>
                  </button>
                </div>
                <span class="sr-only" aria-live="polite">
                  {{ copiedEmail ? 'Endereço contato@elinea.com.br copiado.' : '' }}
                </span>
              </article>

              <article class="contact-channel-block contact-channel-block--bordered">
                <h2 class="contact-channel-title">Já utiliza a Elínea?</h2>
                <p class="editorial-body">
                  Consulte a documentação técnica de domínio e DNS ou acesse os módulos vinculados à sua empresa pelo Hub.
                </p>
                <ul class="contact-links" role="list">
                  <li>
                    <MarketingTextButton class="editorial-link" href="/documentacao">
                      Consultar a documentação de domínios
                    </MarketingTextButton>
                  </li>
                  <li v-if="hubUrl">
                    <MarketingTextButton class="editorial-link" :href="hubUrl">
                      Acessar a área do cliente no Hub
                    </MarketingTextButton>
                  </li>
                </ul>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <section class="editorial-section contact-approach" aria-labelledby="atendimento-direto">
        <div class="site-container editorial-container contact-approach__layout">
          <div class="contact-approach__copy" data-editorial-reveal>
            <h2 id="atendimento-direto" class="editorial-heading">
              Atendimento direto, alinhado à estrutura da sua empresa.
            </h2>
            <p class="contact-approach__text">
              A mesma equipe que conhece a arquitetura dos módulos e da implantação conversa com você para indicar o formato de entrada mais coerente com a sua operação.
            </p>
            <MarketingTextButton class="editorial-link contact-approach__link" href="/solucoes">
              Conhecer os módulos da Elínea
            </MarketingTextButton>
          </div>

          <figure
            class="contact-flow-plate"
            aria-label="Fluxo de atendimento institucional da Elínea em três etapas: entendimento do cenário, definição do formato e encaminhamento direto"
            data-editorial-reveal
            data-editorial-delay="0.08"
          >
            <div class="contact-flow-plate__head">
              <span class="contact-flow-plate__title">Como conduzimos a conversa</span>
              <span class="contact-flow-plate__meta">Equipe Elínea</span>
            </div>

            <ol class="contact-flow-plate__steps" role="list" data-editorial-stagger>
              <li v-for="item in attendanceFlow" :key="item.step" class="contact-flow-plate__step">
                <span class="contact-flow-plate__code">{{ item.step }}</span>
                <div class="contact-flow-plate__copy">
                  <p class="contact-flow-plate__name">{{ item.title }}</p>
                  <p class="contact-flow-plate__detail">{{ item.detail }}</p>
                </div>
              </li>
            </ol>

            <p class="contact-flow-plate__foot">
              Gênios Mídia - Soluções Digitais · (24) 99816-4753
            </p>
          </figure>
        </div>
      </section>
    </div>
  </InstitutionalShell>
</template>

<style scoped>
.contact-page :deep(.premium-header.is-light) {
  background: var(--paper);
}

.editorial-page {
  --page-type-heading: clamp(2rem, 3.65vw, 3.35rem);
  --page-type-body: 1.0625rem;
  --page-type-sm: 0.875rem;
}

.editorial-container {
  max-width: 1280px;
}

.editorial-section {
  padding-block: clamp(4.5rem, 8vw, 7.5rem);
}

.editorial-display {
  max-width: 12ch;
  color: var(--ink);
  font-size: clamp(2.625rem, 5.8vw, 5.25rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.editorial-heading {
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.editorial-body {
  max-width: 46ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.editorial-link {
  font-size: var(--page-type-sm);
}

.editorial-divider {
  display: block;
  width: 100%;
  height: 1px;
  margin-top: clamp(2.25rem, 4vw, 3.5rem);
  background: var(--line);
}

.contact-directory {
  padding-block: clamp(7.25rem, 11vw, 9.75rem) clamp(4.5rem, 8vw, 7rem);
  background: var(--paper);
}

.contact-directory__head {
  display: grid;
  gap: 1.25rem 3.5rem;
  align-items: end;
}

.contact-directory__lead {
  max-width: 42ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.contact-directory__grid {
  display: grid;
  gap: clamp(3rem, 5.5vw, 5rem);
  padding-top: clamp(2.25rem, 4vw, 3.5rem);
}

.contact-whatsapp {
  min-width: 0;
}

.contact-whatsapp__top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-bottom: 0.75rem;
}

.contact-channel-title {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.contact-phone {
  color: #076947;
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.topic-selector {
  display: grid;
  margin: 1.75rem 0 0;
  padding: 0;
  border: 0;
  border-top: 1px solid var(--line);
}

.topic-option {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.9rem;
  align-items: start;
  padding: 1.15rem 1rem 1.15rem 0.75rem;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  transition: background-color 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.topic-option:hover {
  background: rgba(7, 148, 94, 0.04);
}

.topic-option.is-selected {
  background: var(--warm-white);
}

.topic-option__input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.topic-option__marker {
  position: relative;
  width: 18px;
  height: 18px;
  margin-top: 0.2rem;
  border: 1.5px solid rgba(13, 23, 21, 0.35);
  border-radius: 50%;
  transition: border-color 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.topic-option__marker::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--green);
  transform: scale(0);
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.topic-option.is-selected .topic-option__marker {
  border-color: var(--green);
}

.topic-option.is-selected .topic-option__marker::after {
  transform: scale(1);
}

.topic-option__input:focus-visible + .topic-option__marker {
  outline: 3px solid color-mix(in srgb, var(--green) 40%, transparent);
  outline-offset: 3px;
}

.topic-option__copy {
  display: grid;
  gap: 0.25rem;
}

.topic-option__label {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.topic-option__detail {
  color: var(--muted);
  font-size: var(--page-type-sm);
  line-height: 1.5;
}

.contact-whatsapp__action {
  margin-top: 2rem;
}

.contact-channels {
  display: grid;
  align-content: start;
  gap: 2.5rem;
}

.contact-channel-block {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
}

.contact-channel-block--bordered {
  padding-top: 2.25rem;
  border-top: 1px solid var(--line);
}

.contact-email-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
}

.copy-email-btn {
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  gap: 0.4rem;
  padding: 0 0.75rem;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: var(--white);
  color: var(--ink-2);
  font-size: var(--page-type-sm);
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.18s cubic-bezier(0.22, 1, 0.36, 1), color 0.18s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.copy-email-btn:hover {
  border-color: rgba(7, 148, 94, 0.45);
  color: #076947;
  background: var(--warm-white);
}

.contact-links {
  display: grid;
  justify-items: start;
  gap: 0.25rem;
  margin: 0.25rem 0 0;
  padding: 0;
  list-style: none;
}

.contact-approach {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.contact-approach__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: center;
}

.contact-approach__copy {
  display: grid;
  justify-items: start;
  gap: 1.25rem;
}

.contact-approach__copy .editorial-heading {
  max-width: 15ch;
}

.contact-approach__text {
  max-width: 46ch;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.contact-approach__link {
  margin-top: 0.25rem;
}

.contact-flow-plate {
  margin: 0;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--ink);
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 28px 28px;
  color: rgba(255, 255, 255, 0.8);
}

.contact-flow-plate__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.contact-flow-plate__title {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.contact-flow-plate__meta {
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
}

.contact-flow-plate__steps {
  display: grid;
  margin: 0.25rem 0 0;
  padding: 0;
  list-style: none;
}

.contact-flow-plate__step {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.35rem 1.15rem;
  align-items: baseline;
  padding-block: 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.contact-flow-plate__code {
  color: var(--green-bright);
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.contact-flow-plate__copy {
  display: grid;
  gap: 0.3rem;
}

.contact-flow-plate__name {
  color: var(--white);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
}

.contact-flow-plate__detail {
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-sm);
  line-height: 1.55;
}

.contact-flow-plate__foot {
  margin-top: 1.15rem;
  color: rgba(255, 255, 255, 0.56);
  font-size: var(--page-type-sm);
  font-variant-numeric: tabular-nums;
  line-height: 1.45;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (min-width: 960px) {
  .contact-directory__head {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }

  .contact-directory__grid {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 0;
  }

  .contact-whatsapp {
    padding-right: clamp(2.5rem, 5vw, 5rem);
  }

  .contact-channels {
    padding-left: clamp(2.5rem, 5vw, 5rem);
    border-left: 1px solid var(--line);
  }

  .contact-approach__layout {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .topic-option,
  .topic-option__marker,
  .topic-option__marker::after,
  .copy-email-btn {
    transition-duration: 0.01ms;
  }
}
</style>
