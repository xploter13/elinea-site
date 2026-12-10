<script setup lang="ts">
import logoWhiteUrl from '~/assets/images/logo-elinea-white.svg'
import { BarChart3, Bot, Building2, CreditCard, MessageCircle, Package, Share2, ShoppingBag, Store, Users } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const props = withDefaults(defineProps<{
  variant?: 'commerce' | 'ecosystem'
}>(), {
  variant: 'commerce',
})

const commerceModules = [
  { icon: Store, label: 'Loja virtual', role: 'Vitrine própria e responsiva com a identidade da sua marca.' },
  { icon: Package, label: 'Catálogo', role: 'Produtos, variações, preços e estoque organizados no mesmo ambiente.' },
  { icon: CreditCard, label: 'Pagamentos', role: 'Pix, cartão e gateways integrados ao fluxo de pedidos.' },
  { icon: ShoppingBag, label: 'Pedidos', role: 'Acompanhamento claro da confirmação à expedição.' },
  { icon: Users, label: 'Clientes', role: 'Histórico de compras e dados prontos para relacionamento.' },
  { icon: MessageCircle, label: 'WhatsApp', role: 'Conversas e notificações conectadas à rotina comercial.' },
  { icon: BarChart3, label: 'Relatórios', role: 'Leitura operacional para orientar decisões do dia a dia.' },
  { icon: Bot, label: 'Automação', role: 'Fluxos preparados para reduzir etapas repetitivas.' },
]

const ecosystemModules = [
  { icon: Store, label: 'E-commerce', role: 'Módulo ativo para vitrine, catálogo, pedidos e pagamentos.' },
  { icon: Building2, label: 'Hub', role: 'Base compartilhada para empresas, acessos e permissões.' },
  { icon: Bot, label: 'AI em evolução', role: 'Pesquisa e qualificação comercial com revisão humana.' },
  { icon: Share2, label: 'Integrações', role: 'Conexões ativadas conforme a maturidade da operação.' },
  { icon: Package, label: 'Produtos', role: 'Estrutura modular para adoção gradual sem recomeçar.' },
  { icon: CreditCard, label: 'Serviços', role: 'Apoio técnico para implantação e continuidade.' },
  { icon: Users, label: 'Empresas', role: 'Governança organizada por equipe e perfil de acesso.' },
  { icon: BarChart3, label: 'Crescimento', role: 'Evolução contínua sobre a mesma fundação técnica.' },
]

const modules = computed(() => props.variant === 'ecosystem' ? ecosystemModules : commerceModules)
</script>

<template>
  <section id="ecossistema" ref="sectionRoot" class="ecom-ecosystem" aria-labelledby="ecossistema-titulo">
    <div class="site-container ecom-ecosystem__container">
      <header class="ecom-ecosystem__header">
        <div data-editorial-reveal>
          <h2 id="ecossistema-titulo" class="ecom-ecosystem__title">
            <template v-if="variant === 'ecosystem'">
              Produtos independentes, com uma base em comum.
            </template>
            <template v-else>
              Tudo o que sua loja precisa, trabalhando junto.
            </template>
          </h2>
        </div>

        <div class="ecom-ecosystem__aside" data-editorial-reveal data-editorial-delay="0.06">
          <p v-if="variant === 'ecosystem'" class="ecom-ecosystem__copy">
            Escolha a solução de que precisa. O Elínea Hub reúne o acesso aos produtos vinculados à sua empresa, e as integrações são opcionais.
          </p>
          <p v-else class="ecom-ecosystem__copy">
            Do catálogo ao pós-venda, o Elínea reúne as frentes essenciais da sua operação comercial sobre uma única base estruturada.
          </p>
          <MarketingTextButton
            class="ecom-ecosystem__cta"
            tone="light"
            :href="variant === 'ecosystem' ? '/ecossistema' : '#produto'"
          >
            {{ variant === 'ecosystem' ? 'Entender como funciona' : 'Explorar a plataforma' }}
          </MarketingTextButton>
        </div>
      </header>

      <div class="ecom-ecosystem__foundation" data-editorial-reveal data-editorial-delay="0.08">
        <img :src="logoWhiteUrl" alt="Elínea" width="994" height="272">
        <p>{{ variant === 'ecosystem' ? 'Base compartilhada para cada módulo do ecossistema.' : 'Operação centralizada em um único painel de gestão.' }}</p>
      </div>

      <ul class="ecom-ecosystem__grid" role="list" data-editorial-stagger aria-label="Módulos conectados à plataforma Elínea">
        <li v-for="item in modules" :key="item.label" class="ecom-ecosystem__item">
          <span class="ecom-ecosystem__rule" aria-hidden="true" data-editorial-rule />
          <div class="ecom-ecosystem__item-head">
            <component :is="item.icon" :size="20" :stroke-width="1.8" aria-hidden="true" />
            <h3>{{ item.label }}</h3>
          </div>
          <p>{{ item.role }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ecom-ecosystem {
  --eco-heading: clamp(2rem, 3.65vw, 3.35rem);
  --eco-body: 1.0625rem;
  --eco-sm: 0.875rem;
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.ecom-ecosystem__container {
  max-width: 1280px;
}

.ecom-ecosystem__header {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.ecom-ecosystem__title {
  max-width: 15ch;
  color: var(--paper);
  font-size: var(--eco-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-ecosystem__copy {
  max-width: 44ch;
  color: rgba(255, 255, 255, 0.72);
  font-size: var(--eco-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-ecosystem__cta {
  margin-top: 1.4rem;
  font-size: var(--eco-sm);
}

.ecom-ecosystem__foundation {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  margin-top: clamp(2.75rem, 5vw, 4rem);
  padding-block: 1.35rem;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  border-bottom: 1px solid rgba(255, 255, 255, 0.16);
}

.ecom-ecosystem__foundation img {
  width: 112px;
  height: auto;
}

.ecom-ecosystem__foundation p {
  color: var(--green-bright);
  font-size: var(--eco-sm);
  font-weight: 500;
  line-height: 1.5;
}

.ecom-ecosystem__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 3vw, 2.5rem) clamp(1.5rem, 3.5vw, 3rem);
  margin: clamp(2.5rem, 4.5vw, 3.75rem) 0 0;
  padding: 0;
  list-style: none;
}

.ecom-ecosystem__item {
  min-width: 0;
}

.ecom-ecosystem__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 1.25rem;
  background: rgba(255, 255, 255, 0.16);
  transition: background-color 0.25s ease;
}

.ecom-ecosystem__item:hover .ecom-ecosystem__rule {
  background: var(--green-bright);
}

.ecom-ecosystem__item-head {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.ecom-ecosystem__item-head svg {
  color: var(--green-bright);
  flex: 0 0 auto;
}

.ecom-ecosystem__item h3 {
  color: var(--paper);
  font-size: var(--eco-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.ecom-ecosystem__item p {
  margin-top: 0.55rem;
  color: rgba(255, 255, 255, 0.68);
  font-size: var(--eco-sm);
  line-height: 1.58;
}

@media (min-width: 640px) {
  .ecom-ecosystem__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .ecom-ecosystem__header {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }

  .ecom-ecosystem__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-ecosystem__rule {
    transition: none;
  }
}
</style>
