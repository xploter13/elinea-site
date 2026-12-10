<script setup lang="ts">
import logoWhiteUrl from '~/assets/images/logo-elinea-white.svg'
import { BarChart3, CreditCard, MessageCircle, Radio, Share2 } from '@lucide/vue'

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const integrations = [
  {
    icon: Radio,
    name: 'Gateways',
    summary: 'Conexão com meios de pagamento integrados ao checkout e aos pedidos.',
    status: 'Disponível',
    available: true,
  },
  {
    icon: BarChart3,
    name: 'Google Analytics',
    summary: 'Acompanhamento de visitas, eventos e comportamento na loja virtual.',
    status: 'Disponível',
    available: true,
  },
  {
    icon: Share2,
    name: 'Meta',
    summary: 'Integração de catálogo e eventos para campanhas e medição de resultados.',
    status: 'Disponível',
    available: true,
  },
  {
    icon: MessageCircle,
    name: 'WhatsApp',
    summary: 'Notificações e rotinas de atendimento conectadas ao histórico comercial.',
    status: 'Em breve',
    available: false,
  },
  {
    icon: CreditCard,
    name: 'Fiserv',
    summary: 'Alternativa adicional de processamento financeiro para a operação.',
    status: 'Em breve',
    available: false,
  },
]
</script>

<template>
  <section id="integracoes" ref="sectionRoot" class="ecom-integrations" aria-labelledby="integracoes-titulo">
    <div class="site-container ecom-integrations__container">
      <div class="ecom-integrations__layout">
        <div class="ecom-integrations__intro" data-editorial-reveal>
          <h2 id="integracoes-titulo" class="ecom-integrations__title">
            Feito para vender. Construído para evoluir.
          </h2>
          <p class="ecom-integrations__copy">
            Uma base preparada para conectar canais, pagamentos e dados sem fragmentar a operação.
          </p>

          <div class="ecom-integrations__core">
            <img :src="logoWhiteUrl" alt="Elínea" width="994" height="272">
            <p>Núcleo preparado para expandir integrações conforme a maturidade da loja.</p>
          </div>
        </div>

        <ul class="ecom-integrations__list" role="list" data-editorial-stagger aria-label="Mapa de integrações e seus estados">
          <li
            v-for="item in integrations"
            :key="item.name"
            class="ecom-integrations__row"
            :class="{ 'is-available': item.available }"
          >
            <div class="ecom-integrations__identity">
              <span class="ecom-integrations__icon" aria-hidden="true">
                <component :is="item.icon" :size="20" :stroke-width="1.8" />
              </span>
              <div class="ecom-integrations__text">
                <h3>{{ item.name }}</h3>
                <p>{{ item.summary }}</p>
              </div>
            </div>
            <span class="ecom-integrations__status">{{ item.status }}</span>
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
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.ecom-integrations__container {
  max-width: 1280px;
}

.ecom-integrations__layout {
  display: grid;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.ecom-integrations__title {
  max-width: 14ch;
  color: var(--ink);
  font-size: var(--int-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-integrations__copy {
  max-width: 42ch;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: var(--int-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-integrations__core {
  display: grid;
  gap: 0.85rem;
  max-width: 24rem;
  margin-top: 2rem;
  padding: 1.35rem 1.5rem;
  border-radius: var(--radius);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.75);
}

.ecom-integrations__core img {
  width: 104px;
  height: auto;
}

.ecom-integrations__core p {
  font-size: var(--int-sm);
  line-height: 1.55;
}

.ecom-integrations__list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.ecom-integrations__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem 1.5rem;
  align-items: baseline;
  padding-block: clamp(1.3rem, 2.2vw, 1.7rem);
  border-bottom: 1px solid var(--line);
}

.ecom-integrations__identity {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  min-width: 0;
}

.ecom-integrations__icon {
  display: inline-flex;
  margin-top: 0.15rem;
  color: var(--muted);
  flex: 0 0 auto;
}

.ecom-integrations__row.is-available .ecom-integrations__icon {
  color: #067e51;
}

.ecom-integrations__text {
  min-width: 0;
}

.ecom-integrations__text h3 {
  color: var(--ink);
  font-size: var(--int-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.ecom-integrations__text p {
  margin-top: 0.35rem;
  max-width: 44ch;
  color: var(--muted);
  font-size: var(--int-sm);
  line-height: 1.55;
}

.ecom-integrations__status {
  padding-left: 2.15rem;
  color: var(--muted);
  font-size: var(--int-sm);
  font-weight: 500;
  white-space: nowrap;
}

.ecom-integrations__row.is-available .ecom-integrations__status {
  color: #067e51;
  font-weight: 600;
}

@media (min-width: 640px) {
  .ecom-integrations__row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .ecom-integrations__status {
    padding-left: 0;
    text-align: right;
  }
}

@media (min-width: 960px) {
  .ecom-integrations__layout {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: clamp(3rem, 6vw, 6.5rem);
  }
}
</style>
