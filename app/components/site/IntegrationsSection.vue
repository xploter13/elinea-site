<script setup lang="ts">
import { ArrowRight, BarChart3, CreditCard, MessageCircle, Radio, Share2 } from '@lucide/vue'

interface IntegrationItem {
  id: string
  icon: Component
  name: string
  category: string
  summary: string
  detail: string
  status: string
  available: boolean
  flow: [string, string, string]
}

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const integrations: IntegrationItem[] = [
  {
    id: 'gateways',
    icon: Radio,
    name: 'Gateways',
    category: 'Checkout e pagamentos',
    summary: 'Meios de pagamento integrados ao checkout e aos pedidos.',
    detail: 'Receba via Pix, cartão e provedores homologados dentro do mesmo fluxo operacional, sem conciliação manual entre sistemas.',
    status: 'Disponível',
    available: true,
    flow: ['Checkout da loja', 'Confirmação do pagamento', 'Pedido liberado'],
  },
  {
    id: 'google-analytics',
    icon: BarChart3,
    name: 'Google Analytics',
    category: 'Medição e dados',
    summary: 'Visitas, eventos e comportamento de compra na loja.',
    detail: 'Acompanhe a jornada de navegação e a conversão de cada etapa para orientar investimento em aquisição e ajustes de vitrine.',
    status: 'Disponível',
    available: true,
    flow: ['Visita na vitrine', 'Eventos de compra', 'Leitura de conversão'],
  },
  {
    id: 'meta',
    icon: Share2,
    name: 'Meta',
    category: 'Catálogo e campanhas',
    summary: 'Catálogo e eventos conectados para aquisição.',
    detail: 'Mantenha produtos e sinais de conversão alinhados às campanhas para reduzir desperdício de mídia e medir o retorno real.',
    status: 'Disponível',
    available: true,
    flow: ['Catálogo sincronizado', 'Eventos de campanha', 'Retorno mensurado'],
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    name: 'WhatsApp',
    category: 'Atendimento e relacionamento',
    summary: 'Notificações e rotinas conectadas ao histórico comercial.',
    detail: 'Leve atualizações de pedidos e conversas comerciais para o canal que o cliente já usa, preservando contexto para toda a equipe.',
    status: 'Em breve',
    available: false,
    flow: ['Evento do pedido', 'Mensagem no canal', 'Histórico unificado'],
  },
  {
    id: 'fiserv',
    icon: CreditCard,
    name: 'Fiserv',
    category: 'Processamento financeiro',
    summary: 'Alternativa adicional de processamento para a operação.',
    detail: 'Amplie as opções de captura e liquidação financeira conforme o volume e a estrutura contratual do negócio evoluem.',
    status: 'Em breve',
    available: false,
    flow: ['Transação capturada', 'Validação financeira', 'Repasse organizado'],
  },
]

const activeId = ref<string>(integrations[0]!.id)
const activeIntegration = computed(() => integrations.find(item => item.id === activeId.value) ?? integrations[0]!)
</script>

<template>
  <section id="integracoes" ref="sectionRoot" class="ecom-integrations" aria-labelledby="integracoes-titulo">
    <div class="site-container ecom-integrations__container">
      <header class="ecom-integrations__header">
        <h2 id="integracoes-titulo" class="ecom-integrations__title" data-editorial-reveal>
          Feito para vender. Construído para evoluir.
        </h2>
        <p class="ecom-integrations__copy" data-editorial-reveal data-editorial-delay="0.06">
          Uma base preparada para conectar canais, pagamentos e dados sem fragmentar a operação. Selecione uma integração para ver como ela entra no fluxo da loja.
        </p>
      </header>

      <div class="ecom-integrations__deck" data-editorial-reveal data-editorial-delay="0.08">
        <div
          class="ecom-integrations__stage"
          :class="{ 'is-upcoming': !activeIntegration.available }"
          aria-live="polite"
        >
          <Transition name="stage-swap" mode="out-in">
            <div :key="activeIntegration.id" class="ecom-integrations__stage-body">
              <div class="ecom-integrations__stage-top">
                <span class="ecom-integrations__stage-icon" aria-hidden="true">
                  <component :is="activeIntegration.icon" :size="22" :stroke-width="1.8" />
                </span>
                <span class="ecom-integrations__stage-category">{{ activeIntegration.category }}</span>
                <span class="ecom-integrations__stage-status" :class="{ 'is-live': activeIntegration.available }">
                  {{ activeIntegration.status }}
                </span>
              </div>

              <h3 class="ecom-integrations__stage-title">{{ activeIntegration.name }}</h3>
              <p class="ecom-integrations__stage-detail">{{ activeIntegration.detail }}</p>

              <div class="ecom-integrations__flow" aria-label="Fluxo da integração na operação">
                <ol class="ecom-integrations__flow-steps" role="list">
                  <li v-for="(step, idx) in activeIntegration.flow" :key="step" class="ecom-integrations__flow-step">
                    <span class="ecom-integrations__flow-num">0{{ idx + 1 }}</span>
                    <span class="ecom-integrations__flow-label">{{ step }}</span>
                    <ArrowRight v-if="idx < activeIntegration.flow.length - 1" :size="15" class="ecom-integrations__flow-arrow" aria-hidden="true" />
                  </li>
                </ol>
              </div>
            </div>
          </Transition>
        </div>

        <ul class="ecom-integrations__selector" role="list" aria-label="Mapa de integrações e seus estados">
          <li v-for="item in integrations" :key="item.id">
            <button
              type="button"
              class="ecom-integrations__option"
              :class="{
                'is-active': activeId === item.id,
                'is-available': item.available,
              }"
              :aria-pressed="activeId === item.id"
              @mouseenter="activeId = item.id"
              @focus="activeId = item.id"
              @click="activeId = item.id"
            >
              <span class="ecom-integrations__option-icon" aria-hidden="true">
                <component :is="item.icon" :size="19" :stroke-width="1.8" />
              </span>
              <span class="ecom-integrations__option-text">
                <strong>{{ item.name }}</strong>
                <small>{{ item.summary }}</small>
              </span>
              <span class="ecom-integrations__option-status">{{ item.status }}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecom-integrations {
  --int-heading: clamp(2rem, 3.65vw, 3.35rem);
  --int-body: 1.0625rem;
  --int-sm: 0.875rem;
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: var(--warm-white);
}

.ecom-integrations__container {
  max-width: 1280px;
}

.ecom-integrations__header {
  display: grid;
  gap: 1.25rem 3.5rem;
  align-items: end;
}

.ecom-integrations__title {
  max-width: 15ch;
  color: var(--ink);
  font-size: var(--int-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-integrations__copy {
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--int-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-integrations__deck {
  display: grid;
  gap: clamp(1.25rem, 2.5vw, 2rem);
  margin-top: clamp(2.75rem, 5vw, 4.25rem);
  align-items: stretch;
}

.ecom-integrations__stage {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(2rem, 4vw, 3.25rem);
  border-radius: 20px;
  background: var(--ink);
  color: #f4f7f5;
  min-height: 25rem;
}

.ecom-integrations__stage-body {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.ecom-integrations__stage-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.ecom-integrations__stage-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 11px;
  background: #067e51;
  color: #ffffff;
  transition: background-color 0.25s ease;
}

.ecom-integrations__stage.is-upcoming .ecom-integrations__stage-icon {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.78);
}

.ecom-integrations__stage-category {
  color: rgba(244, 247, 245, 0.64);
  font-size: var(--int-sm);
  font-weight: 500;
}

.ecom-integrations__stage-status {
  margin-left: auto;
  color: rgba(244, 247, 245, 0.62);
  font-size: var(--int-sm);
  font-weight: 500;
}

.ecom-integrations__stage-status.is-live {
  color: var(--green-bright);
  font-weight: 600;
}

.ecom-integrations__stage-title {
  margin-top: clamp(1.75rem, 3.5vw, 2.75rem);
  color: #ffffff;
  font-size: clamp(1.9rem, 3.1vw, 2.75rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.03em;
}

.ecom-integrations__stage-detail {
  max-width: 44ch;
  margin-top: 1rem;
  color: rgba(244, 247, 245, 0.76);
  font-size: var(--int-body);
  line-height: 1.62;
}

.ecom-integrations__flow {
  margin-top: auto;
  padding-top: clamp(2rem, 4vw, 3rem);
}

.ecom-integrations__flow-steps {
  display: grid;
  gap: 0.85rem;
  margin: 0;
  padding: 1.25rem 1.4rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  list-style: none;
}

.ecom-integrations__flow-step {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.ecom-integrations__flow-num {
  color: var(--green-bright);
  font-size: 0.8125rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex: none;
}

.ecom-integrations__stage.is-upcoming .ecom-integrations__flow-num {
  color: rgba(244, 247, 245, 0.56);
}

.ecom-integrations__flow-label {
  color: rgba(255, 255, 255, 0.9);
  font-size: var(--int-sm);
  font-weight: 500;
  line-height: 1.35;
}

.ecom-integrations__flow-arrow {
  display: none;
  margin-left: auto;
  color: rgba(255, 255, 255, 0.34);
  flex: none;
}

.ecom-integrations__selector {
  display: grid;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ecom-integrations__option {
  display: grid;
  grid-template-columns: 2.4rem minmax(0, 1fr) auto;
  gap: 0.85rem 1rem;
  align-items: center;
  width: 100%;
  padding: 1.05rem 1.25rem;
  border: 0;
  border-radius: 14px;
  background: rgba(15, 31, 26, 0.03);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.22s ease, box-shadow 0.22s ease;
}

.ecom-integrations__option:hover {
  background: rgba(255, 255, 255, 0.85);
}

.ecom-integrations__option.is-active {
  background: #ffffff;
  box-shadow: 0 12px 28px -22px rgba(10, 21, 18, 0.32);
}

.ecom-integrations__option:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 2px;
}

.ecom-integrations__option-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 9px;
  background: rgba(15, 31, 26, 0.05);
  color: var(--muted);
  transition: background-color 0.22s ease, color 0.22s ease;
}

.ecom-integrations__option.is-available .ecom-integrations__option-icon {
  color: #067e51;
  background: rgba(6, 126, 81, 0.09);
}

.ecom-integrations__option.is-active .ecom-integrations__option-icon {
  background: #067e51;
  color: #ffffff;
}

.ecom-integrations__option-text {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
}

.ecom-integrations__option-text strong {
  color: var(--ink);
  font-size: var(--int-body);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}

.ecom-integrations__option-text small {
  color: var(--muted);
  font-size: var(--int-sm);
  line-height: 1.4;
}

.ecom-integrations__option-status {
  color: var(--muted);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
}

.ecom-integrations__option.is-available .ecom-integrations__option-status {
  color: #067e51;
  font-weight: 600;
}

.stage-swap-enter-active,
.stage-swap-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.stage-swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.stage-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (min-width: 680px) {
  .ecom-integrations__flow-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    align-items: center;
  }

  .ecom-integrations__flow-arrow {
    display: inline-block;
  }
}

@media (min-width: 960px) {
  .ecom-integrations__header {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }

  .ecom-integrations__deck {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(1.5rem, 3vw, 2.25rem);
  }
}

@media (max-width: 560px) {
  .ecom-integrations__option {
    grid-template-columns: 2.25rem minmax(0, 1fr);
    gap: 0.5rem 0.85rem;
  }

  .ecom-integrations__option-status {
    grid-column: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-integrations__stage-icon,
  .ecom-integrations__option,
  .ecom-integrations__option-icon,
  .stage-swap-enter-active,
  .stage-swap-leave-active {
    transition: none;
  }
}
</style>
