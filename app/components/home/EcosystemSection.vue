<script setup lang="ts">
import { BarChart3, Bot, Building2, CreditCard, MessageCircle, Package, Share2, ShoppingBag, Store, Users } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

interface EcosystemModule {
  id: string
  icon: Component
  label: string
  role: string
  connects: string[]
}

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const props = withDefaults(defineProps<{
  variant?: 'commerce' | 'ecosystem'
}>(), {
  variant: 'commerce',
})

const commerceModules: EcosystemModule[] = [
  {
    id: 'loja',
    icon: Store,
    label: 'Loja virtual',
    role: 'Vitrine própria e responsiva com a identidade da sua marca.',
    connects: ['catalogo', 'pagamentos', 'pedidos'],
  },
  {
    id: 'catalogo',
    icon: Package,
    label: 'Catálogo',
    role: 'Produtos, variações, preços e estoque organizados no mesmo ambiente.',
    connects: ['loja', 'pedidos', 'relatorios'],
  },
  {
    id: 'pagamentos',
    icon: CreditCard,
    label: 'Pagamentos',
    role: 'Pix, cartão e gateways integrados ao fluxo de pedidos.',
    connects: ['loja', 'pedidos', 'relatorios'],
  },
  {
    id: 'pedidos',
    icon: ShoppingBag,
    label: 'Pedidos',
    role: 'Acompanhamento claro da confirmação à expedição.',
    connects: ['catalogo', 'pagamentos', 'whatsapp', 'clientes'],
  },
  {
    id: 'clientes',
    icon: Users,
    label: 'Clientes',
    role: 'Histórico de compras e dados prontos para relacionamento.',
    connects: ['pedidos', 'whatsapp', 'automacao'],
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    role: 'Conversas e notificações conectadas à rotina comercial.',
    connects: ['pedidos', 'clientes', 'automacao'],
  },
  {
    id: 'relatorios',
    icon: BarChart3,
    label: 'Relatórios',
    role: 'Leitura operacional para orientar decisões do dia a dia.',
    connects: ['catalogo', 'pagamentos', 'pedidos'],
  },
  {
    id: 'automacao',
    icon: Bot,
    label: 'Automação',
    role: 'Fluxos preparados para reduzir etapas repetitivas.',
    connects: ['clientes', 'whatsapp', 'pedidos'],
  },
]

const ecosystemModules: EcosystemModule[] = [
  {
    id: 'ecommerce',
    icon: Store,
    label: 'E-commerce',
    role: 'Módulo ativo para vitrine, catálogo, pedidos e pagamentos.',
    connects: ['hub', 'integracoes', 'crescimento'],
  },
  {
    id: 'hub',
    icon: Building2,
    label: 'Hub',
    role: 'Base compartilhada para empresas, acessos e permissões.',
    connects: ['ecommerce', 'ai', 'empresas'],
  },
  {
    id: 'ai',
    icon: Bot,
    label: 'AI em evolução',
    role: 'Pesquisa e qualificação comercial com revisão humana.',
    connects: ['hub', 'integracoes', 'crescimento'],
  },
  {
    id: 'integracoes',
    icon: Share2,
    label: 'Integrações',
    role: 'Conexões ativadas conforme a maturidade da operação.',
    connects: ['ecommerce', 'ai', 'servicos'],
  },
  {
    id: 'produtos',
    icon: Package,
    label: 'Produtos',
    role: 'Estrutura modular para adoção gradual sem recomeçar.',
    connects: ['ecommerce', 'hub', 'crescimento'],
  },
  {
    id: 'servicos',
    icon: CreditCard,
    label: 'Serviços',
    role: 'Apoio técnico para implantação e continuidade.',
    connects: ['integracoes', 'empresas', 'crescimento'],
  },
  {
    id: 'empresas',
    icon: Users,
    label: 'Empresas',
    role: 'Governança organizada por equipe e perfil de acesso.',
    connects: ['hub', 'servicos'],
  },
  {
    id: 'crescimento',
    icon: BarChart3,
    label: 'Crescimento',
    role: 'Evolução contínua sobre a mesma fundação técnica.',
    connects: ['ecommerce', 'ai', 'produtos'],
  },
]

const modules = computed(() => props.variant === 'ecosystem' ? ecosystemModules : commerceModules)
const activeId = ref<string>(modules.value[0]?.id ?? '')

watch(modules, (list) => {
  if (!list.some(item => item.id === activeId.value)) {
    activeId.value = list[0]?.id ?? ''
  }
})

const activeModule = computed(() => modules.value.find(item => item.id === activeId.value) ?? modules.value[0])

const connectedLabels = computed(() => {
  const current = activeModule.value
  if (!current) return ''
  return current.connects
    .map(id => modules.value.find(item => item.id === id)?.label)
    .filter(Boolean)
    .join(', ')
})

function isConnected(id: string) {
  return !!activeModule.value?.connects.includes(id)
}
</script>

<template>
  <section id="ecossistema" ref="sectionRoot" class="ecom-ecosystem" aria-labelledby="ecossistema-titulo">
    <div class="site-container ecom-ecosystem__container">
      <div class="ecom-ecosystem__layout">
        <div class="ecom-ecosystem__intro" data-editorial-reveal>
          <h2 id="ecossistema-titulo" class="ecom-ecosystem__title">
            <template v-if="variant === 'ecosystem'">
              Produtos independentes, com uma base em comum.
            </template>
            <template v-else>
              Tudo o que sua loja precisa, trabalhando junto.
            </template>
          </h2>

          <p v-if="variant === 'ecosystem'" class="ecom-ecosystem__copy">
            Escolha a solução de que precisa. O Elínea Hub reúne o acesso aos produtos vinculados à sua empresa, e as integrações são opcionais.
          </p>
          <p v-else class="ecom-ecosystem__copy">
            Do catálogo ao pós-venda, o Elínea reúne as frentes essenciais da sua operação comercial sobre uma única base estruturada.
          </p>

          <div v-if="activeModule" class="ecom-ecosystem__synergy" aria-live="polite">
            <span class="ecom-ecosystem__synergy-name">{{ activeModule.label }}</span>
            <p class="ecom-ecosystem__synergy-links">
              Trabalha direto com {{ connectedLabels }}.
            </p>
          </div>

          <MarketingTextButton
            class="ecom-ecosystem__cta"
            tone="light"
            :href="variant === 'ecosystem' ? '/ecossistema' : '/e-commerce/plataforma'"
          >
            {{ variant === 'ecosystem' ? 'Entender como funciona' : 'Explorar a plataforma' }}
          </MarketingTextButton>
        </div>

        <ul class="ecom-ecosystem__mosaic" role="list" data-editorial-stagger aria-label="Módulos conectados à plataforma Elínea">
          <li
            v-for="item in modules"
            :key="item.id"
            class="ecom-ecosystem__cell"
          >
            <button
              type="button"
              class="ecom-ecosystem__tile"
              :class="{
                'is-active': activeId === item.id,
                'is-connected': activeId !== item.id && isConnected(item.id),
              }"
              :aria-pressed="activeId === item.id"
              @mouseenter="activeId = item.id"
              @focus="activeId = item.id"
              @click="activeId = item.id"
            >
              <span class="ecom-ecosystem__icon" aria-hidden="true">
                <component :is="item.icon" :size="20" :stroke-width="1.8" />
              </span>
              <h3>{{ item.label }}</h3>
              <p>{{ item.role }}</p>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecom-ecosystem {
  --eco-heading: clamp(2rem, 3.65vw, 3.35rem);
  --eco-body: 1.0625rem;
  --eco-sm: 0.875rem;
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.ecom-ecosystem__container {
  max-width: 1280px;
}

.ecom-ecosystem__layout {
  display: grid;
  gap: clamp(2.75rem, 5vw, 5.5rem);
  align-items: start;
}

.ecom-ecosystem__title {
  max-width: 14ch;
  color: var(--paper);
  font-size: var(--eco-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-ecosystem__copy {
  max-width: 40ch;
  margin-top: 1.4rem;
  color: rgba(255, 255, 255, 0.72);
  font-size: var(--eco-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-ecosystem__synergy {
  margin-top: 2rem;
  padding: 1.15rem 1.35rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.045);
  max-width: 38ch;
}

.ecom-ecosystem__synergy-name {
  display: block;
  color: var(--green-bright);
  font-size: var(--eco-sm);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.ecom-ecosystem__synergy-links {
  margin-top: 0.35rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--eco-sm);
  line-height: 1.55;
}

.ecom-ecosystem__cta {
  margin-top: 2rem;
  font-size: var(--eco-sm);
}

.ecom-ecosystem__mosaic {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ecom-ecosystem__cell {
  min-width: 0;
}

.ecom-ecosystem__tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
  padding: 1.6rem 1.65rem;
  border: 0;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.038);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.24s ease, transform 0.24s ease;
}

.ecom-ecosystem__tile:hover {
  background: rgba(255, 255, 255, 0.065);
}

.ecom-ecosystem__tile.is-connected {
  background: rgba(92, 221, 164, 0.085);
}

.ecom-ecosystem__tile.is-active {
  background: #0d3a2c;
}

.ecom-ecosystem__tile:focus-visible {
  outline: 2px solid var(--green-bright);
  outline-offset: 2px;
}

.ecom-ecosystem__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 9px;
  background: rgba(92, 221, 164, 0.11);
  color: var(--green-bright);
  transition: background-color 0.24s ease, color 0.24s ease;
}

.ecom-ecosystem__tile.is-active .ecom-ecosystem__icon {
  background: #067e51;
  color: #ffffff;
}

.ecom-ecosystem__tile h3 {
  margin-top: 1.15rem;
  color: var(--paper);
  font-size: var(--eco-body);
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -0.015em;
}

.ecom-ecosystem__tile p {
  margin-top: 0.45rem;
  color: rgba(255, 255, 255, 0.68);
  font-size: var(--eco-sm);
  line-height: 1.56;
  transition: color 0.24s ease;
}

.ecom-ecosystem__tile.is-active p,
.ecom-ecosystem__tile.is-connected p {
  color: rgba(255, 255, 255, 0.84);
}

@media (min-width: 600px) {
  .ecom-ecosystem__mosaic {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 980px) {
  .ecom-ecosystem__layout {
    grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
    gap: clamp(3rem, 5.5vw, 5.5rem);
  }

  .ecom-ecosystem__intro {
    position: sticky;
    top: 7.5rem;
  }

  .ecom-ecosystem__mosaic {
    padding-bottom: 1.75rem;
  }

  .ecom-ecosystem__cell:nth-child(even) {
    transform: translateY(1.75rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-ecosystem__tile,
  .ecom-ecosystem__icon,
  .ecom-ecosystem__tile p {
    transition: none;
  }
}
</style>
