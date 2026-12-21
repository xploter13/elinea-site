<script setup lang="ts">
import PricingSection from '~/components/home/PricingSection.vue'
import {type BillingInterval, type Plan} from '~/data/plans'
import {MarketingButton} from '@elinea/ui/marketing'
import {ArrowRight, Check, Minus, Plus} from '@lucide/vue'

const pageRoot = ref<HTMLElement | null>(null)
const {data: plans, pending: plansPending, error: plansError, refresh: refreshPlans} = usePublicPlans()
const { mode, selectMode } = useContractingMode()
let destroyMotion: (() => void) | undefined

const comparisonRows = [
  {label: 'Catálogo, categorias, marcas e variações', feature: 'catalog'},
  {label: 'Controle de estoque', feature: 'inventory'},
  {label: 'Painel administrativo', feature: 'administration'},
  {label: 'Botão de contato pelo WhatsApp', feature: 'whatsapp'},
  {label: 'Carrinho e checkout', feature: 'checkout'},
  {label: 'Gestão de pedidos', feature: 'orders'},
  {label: 'Pagamento online, gateways, Pix e cartão', feature: 'payments'},
  {label: 'Cálculo de frete', feature: 'shipping'},
  {label: 'Cupons e promoções', feature: 'coupons'},
  {label: 'Avaliações de produtos', feature: 'reviews'},
  {label: 'Lista de desejos', feature: 'wishlist'},
  {label: 'Newsletter e campanhas por e-mail', feature: 'email'},
  {label: 'Integrações com serviços externos', feature: 'integrations'},
  {label: 'Relatórios', feature: 'reports'},
  {label: 'Suporte', feature: 'support'},
  {label: 'Layout, integrações e regras sob medida', feature: 'customization'},
]

const faqs = [
  {
    id: 'modalidades',
    question: 'Qual é a diferença entre Com autonomia e Com especialista?',
    answer: 'Na modalidade Com autonomia, você configura sua loja por conta própria, sem taxa de implantação nos planos Catálogo e E-commerce. Na modalidade Com especialista, nossa equipe oferece configuração inicial, orientação e treinamento mediante pagamento único.',
  },
  {
    id: 'especialista-obrigatorio',
    question: 'Preciso contratar um especialista para começar?',
    answer: 'Não. Você pode contratar os planos Catálogo e E-commerce diretamente pelo site e configurar sua loja com autonomia.',
  },
  {
    id: 'mensalidade-especialista',
    question: 'O acompanhamento de um especialista altera minha mensalidade?',
    answer: 'Não. O serviço de implantação possui pagamento único e não altera o valor da mensalidade do plano.',
  },
  {
    id: 'limite-produtos',
    question: 'Existe limite de produtos?',
    answer: 'Sim. O plano Catálogo permite até 500 produtos ativos, enquanto o E-commerce permite até 2.000 produtos ativos. No plano Personalizado, o limite é definido conforme a necessidade do negócio.',
  },
  {
    id: 'mudanca-plano',
    question: 'Posso mudar de plano posteriormente?',
    answer: 'Sim. Você pode solicitar a evolução do seu plano conforme seu negócio cresce, de acordo com as condições disponíveis.',
  },
  {
    id: 'escopo-especialista',
    question: 'O que está incluído no serviço com especialista?',
    answer: 'O serviço pode incluir configuração inicial, orientações técnicas e treinamento, conforme o plano contratado. O escopo será informado antes da contratação. Funcionalidades personalizadas, integrações específicas e desenvolvimentos adicionais podem exigir orçamento separado.',
  },
  {
    id: 'catalogo-pagamento',
    question: 'O plano Catálogo permite comprar e pagar dentro do site?',
    answer: 'Não. O Catálogo apresenta os produtos online e inclui um botão de contato pelo WhatsApp. Para concluir a compra dentro do site, com carrinho, checkout e pagamento online, escolha o plano E-commerce.',
  },
  {
    id: 'plano-personalizado',
    question: 'Como funciona o plano Personalizado?',
    answer: 'Cada projeto é analisado individualmente. Ele pode incluir os recursos do E-commerce, layout exclusivo, integrações, regras próprias, funcionalidades e automações sob demanda. O orçamento pode envolver implantação, desenvolvimento e mensalidade, conforme o escopo aprovado.',
  },
]

const openFaqId = ref<string | null>(faqs[0]?.id ?? null)

function toggleFaq(id: string) {
  openFaqId.value = openFaqId.value === id ? null : id
}

const hasFeature = (row: typeof comparisonRows[number], plan: Plan) => plan.comparison_features?.includes(row.feature) ?? false
const openCheckout = (plan: Plan, interval: BillingInterval) => navigateTo({ path: '/e-commerce/contratar-loja', query: { plano: plan.slug, periodo: interval } })

useSeoMeta({
  title: 'Planos e preços | Elínea E-commerce',
  description: 'Compare os planos Catálogo, E-commerce e Personalizado do Elínea. Consulte mensalidades, condições de implantação e recursos incluídos.',
  ogTitle: 'Planos e preços Elínea',
  ogDescription: 'Planos claros para começar com o que o seu negócio precisa e evoluir com estrutura.',
})

onMounted(async () => {
  const [{default: gsap}, {ScrollTrigger}] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  gsap.registerPlugin(ScrollTrigger)
  if (!pageRoot.value) return
  const mm = gsap.matchMedia()
  const context = gsap.context(() => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({defaults: {ease: 'power2.out'}})
          .from('[data-header]', {y: -16, opacity: 0, duration: .5})
          .from('.pricing-hero__title', {y: 22, opacity: 0, duration: .7, clearProps: 'transform,opacity'}, '-=.25')
          .from('.pricing-hero__aside > *', {y: 18, opacity: 0, duration: .6, stagger: .08, clearProps: 'transform,opacity'}, '-=.45')

      gsap.utils.toArray<HTMLElement>('[data-pricing-reveal]').forEach((element) => {
        gsap.from(element.children, {
          y: 22,
          opacity: 0,
          duration: .65,
          stagger: .07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {trigger: element, start: 'top 84%', once: true},
        })
      })
    })
  }, pageRoot.value)
  destroyMotion = () => {
    mm.revert()
    context.revert()
  }
})

onBeforeUnmount(() => destroyMotion?.())
</script>

<template>
  <div ref="pageRoot" class="page-shell pricing-page">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader/>

    <main id="conteudo">
      <header class="pricing-hero">
        <div class="site-container pricing-hero__container">
          <div class="pricing-hero__grid">
            <h1 class="pricing-hero__title">Para crescer sem recomeçar.</h1>
            <div class="pricing-hero__aside">
              <p class="pricing-hero__copy">
                Escolha a estrutura que acompanha o seu momento agora e mantenha espaço para a operação evoluir.
              </p>
              <div class="pricing-hero__action">
                <MarketingButton variant="primary" href="#planos">
                  Explorar os planos
                  <template #icon>
                    <ArrowRight :size="17" aria-hidden="true" />
                  </template>
                </MarketingButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      <PricingSection :mode="mode" @update:mode="selectMode" :plans="plans" :loading="plansPending" :error="Boolean(plansError)" @retry="refreshPlans" @select="openCheckout"/>

      <section v-if="plans.length" id="comparacao" class="pricing-comparison" aria-labelledby="comparacao-titulo">
        <div class="site-container pricing-comparison__container">
          <header class="pricing-comparison__heading" data-pricing-reveal>
            <h2 id="comparacao-titulo" class="pricing-comparison__title">O que cada momento pede.</h2>
            <p class="pricing-comparison__copy">
              Compare os recursos principais de cada plano. Para ver a lista completa, consulte os detalhes dos planos acima.
            </p>
          </header>

          <div class="pricing-comparison__guide">
            <p class="pricing-comparison__scroll-hint">Deslize para ver todos os planos <ArrowRight :size="16" aria-hidden="true"/></p>
            <div class="pricing-comparison__legend" aria-label="Legenda da comparação">
              <span><span class="pricing-table__status pricing-table__status--included"><Check :size="15" aria-hidden="true"/></span>Incluído</span>
              <span><span class="pricing-table__status pricing-table__status--absent"><Minus :size="15" aria-hidden="true"/></span>Não incluído</span>
              <span>Personalizado: conforme o escopo</span>
            </div>
          </div>

          <div class="pricing-table-wrap" role="region" tabindex="0"
               aria-label="Comparação dos recursos dos planos; deslize horizontalmente em telas menores">
            <table class="pricing-table">
              <caption class="sr-only">Recursos principais incluídos em cada plano Elínea</caption>
              <thead>
              <tr>
                <th scope="col">Recurso</th>
                <th v-for="plan in plans" :key="plan.slug" scope="col" :class="{ featured: plan.featured }">
                  <span class="pricing-table__plan-name">{{ plan.name }}</span>
                  <span v-if="plan.featured" class="pricing-table__featured-label">Em destaque</span>
                </th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <th scope="row">Produtos ativos</th>
                <td v-for="plan in plans" :key="plan.slug" class="pricing-table__limit" :class="{ featured: plan.featured }">{{ plan.product_limit == null ? 'Personalizado' : `Até ${plan.product_limit.toLocaleString('pt-BR')}` }}</td>
              </tr>
              <tr v-for="row in comparisonRows" :key="row.label">
                <th scope="row">{{ row.label }}</th>
                <td v-for="plan in plans" :key="plan.slug" :class="{ featured: plan.featured }">
                  <span v-if="plan.feature_label === 'Pode incluir'" class="pricing-table__scope">Conforme escopo</span>
                  <span v-else class="pricing-table__status" :class="hasFeature(row, plan) ? 'pricing-table__status--included' : 'pricing-table__status--absent'">
                    <span class="sr-only">{{ hasFeature(row, plan) ? 'Incluído' : 'Não incluído' }}</span>
                    <Check v-if="hasFeature(row, plan)" :size="16" aria-hidden="true"/>
                    <Minus v-else :size="16" aria-hidden="true"/>
                  </span>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="chapter chapter--dark pricing-value">
        <div class="site-container pricing-value__layout">
          <div class="pricing-value__intro" data-pricing-reveal>
            <p class="site-label">Clareza desde a escolha</p>
            <h2 class="site-title">Preço claro.<br>Estrutura de verdade.</h2>
            <p class="site-copy">Cada parte do investimento aparece no lugar certo para você entender o que entra agora
              e o que acompanha a operação.</p>
          </div>
          <div class="pricing-value__breakdown" data-pricing-reveal>
            <article>
              <h3>Mensalidade</h3>
              <p>A mensalidade garante acesso contínuo à plataforma, incluindo os recursos e o suporte previstos no plano contratado.</p>
            </article>
            <article>
              <h3>Implantação</h3>
              <p>Você escolhe como começar. Na modalidade Com autonomia, configure sua loja por conta própria e não pague implantação nos planos Catálogo e E-commerce. Se preferir, conte com nossa equipe na modalidade Com especialista, que oferece configuração e orientação mediante pagamento único.</p>
            </article>
            <article>
              <h3>Evolução</h3>
              <p>Seu negócio cresce, e o Elínea acompanha. Comece com o plano ideal para sua operação e evolua conforme suas necessidades, com a possibilidade de contratar soluções personalizadas.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="duvidas" class="pricing-faq" aria-labelledby="pricing-faq-titulo">
        <div class="site-container pricing-faq__container">
          <div class="pricing-faq__layout">
            <div class="pricing-faq__intro">
              <div data-pricing-reveal>
                <p class="site-label">Antes de começar</p>
                <h2 id="pricing-faq-titulo" class="pricing-faq__title">Perguntas frequentes.</h2>
                <p class="pricing-faq__copy">Informações essenciais sobre valores, contratação e evolução dos planos.</p>
              </div>
            </div>

            <div class="pricing-faq__list">
              <article
                v-for="item in faqs"
                :key="item.id"
                class="pricing-faq__item"
                :class="{ 'is-open': openFaqId === item.id }"
              >
                <h3 class="pricing-faq__heading">
                  <button
                    :id="`pricing-faq-btn-${item.id}`"
                    type="button"
                    class="pricing-faq__trigger"
                    :aria-expanded="openFaqId === item.id"
                    :aria-controls="`pricing-faq-panel-${item.id}`"
                    @click="toggleFaq(item.id)"
                  >
                    <span>{{ item.question }}</span>
                    <span class="pricing-faq__icon" aria-hidden="true">
                      <Plus :size="18" :stroke-width="2" />
                    </span>
                  </button>
                </h3>
                <div
                  :id="`pricing-faq-panel-${item.id}`"
                  class="pricing-faq__panel"
                  role="region"
                  :aria-labelledby="`pricing-faq-btn-${item.id}`"
                >
                  <div class="pricing-faq__panel-inner">
                    <p>{{ item.answer }}</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="pricing-final" aria-labelledby="pricing-final-titulo">
        <div class="site-container pricing-final__container">
          <div class="pricing-final__layout" data-pricing-reveal>
            <div class="pricing-final__copy">
              <h2 id="pricing-final-titulo" class="pricing-final__title">
                Escolha seu plano e coloque a operação em movimento.
              </h2>
              <p class="pricing-final__text">
                Comece com a estrutura certa para hoje e evolua quando o seu negócio pedir.
              </p>
            </div>
            <div class="pricing-final__actions">
              <MarketingButton variant="primary" href="#planos">
                Conhecer os planos
                <template #icon>
                  <ArrowRight :size="18" aria-hidden="true" />
                </template>
              </MarketingButton>
              <a class="pricing-final__link" href="mailto:contato@elinea.com.br">Falar com especialista</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter/>
  </div>
</template>

<style scoped>
.pricing-page {
  --page-type-heading: clamp(2rem, 3.65vw, 3.35rem);
  --page-type-body: 1.0625rem;
  --page-type-sm: 0.875rem;
  overflow-x: clip;
}

.pricing-hero {
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
  padding-top: clamp(8.5rem, 13.5vw, 11.5rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.pricing-hero__container,
.pricing-comparison__container,
.pricing-faq__container,
.pricing-final__container {
  max-width: 1280px;
}

.pricing-hero__grid {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.pricing-hero__title {
  max-width: 12ch;
  color: var(--paper);
  font-size: clamp(2.625rem, 5.8vw, 5.25rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.pricing-hero__aside {
  display: grid;
  gap: 1.75rem;
  justify-items: start;
}

.pricing-hero__copy {
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.pricing-comparison {
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.pricing-comparison__heading {
  display: grid;
  gap: 1.25rem 3.5rem;
  align-items: end;
}

.pricing-comparison__title {
  max-width: 14ch;
  color: var(--ink);
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.pricing-comparison__copy {
  max-width: 42ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.pricing-comparison__guide {
  display: flex;
  justify-content: flex-end;
  margin-top: clamp(2.75rem, 5vw, 4.25rem);
  margin-bottom: 1rem;
}

.pricing-comparison__scroll-hint {
  display: none;
  align-items: center;
  gap: .5rem;
  color: var(--muted);
  font-size: var(--page-type-sm);
  font-weight: 500;
}

.pricing-comparison__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  color: var(--muted);
  font-size: var(--page-type-sm);
  font-weight: 500;
}

.pricing-comparison__legend > span {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
}

.pricing-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: white;
  overscroll-behavior-inline: contain;
}

.pricing-table {
  width: 100%;
  min-width: 960px;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  color: var(--ink);
}

.pricing-table th, .pricing-table td {
  height: 68px;
  padding: .95rem 1rem;
  border-bottom: 1px solid var(--line);
  text-align: center;
}

.pricing-table thead th {
  height: 92px;
  background: var(--warm-white);
  color: var(--ink);
  font-size: var(--page-type-sm);
  font-weight: 500;
}

.pricing-table thead th:first-child, .pricing-table tbody th {
  position: sticky;
  left: 0;
  z-index: 2;
  width: 28%;
  padding-left: clamp(1.25rem, 2vw, 1.75rem);
  text-align: left;
  box-shadow: inset -1px 0 0 var(--line);
}

.pricing-table thead th:first-child {
  z-index: 3;
  color: var(--muted);
  font-size: var(--page-type-sm);
}

.pricing-table tbody th {
  background: white;
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.45;
}

.pricing-table__plan-name {
  display: block;
  font-family: var(--font-display);
  font-size: var(--page-type-body);
  font-weight: 600;
  letter-spacing: -.015em;
}

.pricing-table__featured-label {
  display: inline-block;
  margin-top: .25rem;
  color: #067e51;
  font-size: .8125rem;
  font-weight: 600;
}

.pricing-table__limit {
  font-size: var(--page-type-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.pricing-table__status {
  display: inline-grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  vertical-align: middle;
}

.pricing-table__status--included {
  background: var(--green-light);
  color: #067e51;
}

.pricing-table__status--absent {
  background: #f0f3f1;
  color: #687771;
}

.pricing-table__scope {
  color: var(--muted);
  font-size: var(--page-type-sm);
  line-height: 1.4;
}

.pricing-table .featured {
  background: #f2f9f5;
}

.pricing-table thead .featured {
  box-shadow: inset 0 2px 0 #067e51;
}

.pricing-table tr:last-child th, .pricing-table tr:last-child td {
  border-bottom: 0;
}

@media (min-width: 960px) {
  .pricing-hero__grid,
  .pricing-comparison__heading {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }
}

.pricing-value {
  background: linear-gradient(90deg, #05462f 0%, #07945e 50%, #055c3c 100%);
}

.pricing-value__layout {
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  gap: clamp(4rem, 8vw, 9rem);
  align-items: center;
}

.pricing-value__intro {
  max-width: 39rem;
}

.pricing-value__intro .site-label {
  color: var(--green-bright);
}

.pricing-value__intro .site-title {
  font-size: clamp(3.4rem, 5.5vw, 6rem);
}

.pricing-value__intro .site-copy {
  max-width: 30rem;
  margin-top: clamp(2rem, 4vw, 3.5rem);
  color: rgba(255, 255, 255, .9);
}

.pricing-value__breakdown {
  border-top: 1px solid rgba(255, 255, 255, .22);
}

.pricing-value__breakdown article {
  display: grid;
  grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
  gap: clamp(1.5rem, 3vw, 3rem);
  align-items: baseline;
  padding: clamp(2rem, 3.6vw, 3.5rem) 0;
  border-bottom: 1px solid rgba(255, 255, 255, .22);
}

.pricing-value__breakdown h3 {
  color: white;
  font-size: clamp(1.55rem, 2.15vw, 2.35rem);
  font-weight: 600;
  letter-spacing: -.03em;
}

.pricing-value__breakdown p {
  max-width: 25rem;
  color: rgba(255, 255, 255, .9);
  font-size: var(--description-size);
  line-height: 1.7;
}

.pricing-faq {
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: var(--warm-white);
}

.pricing-faq__layout {
  display: grid;
  gap: clamp(2.5rem, 5.5vw, 5.5rem);
  align-items: start;
}

.pricing-faq__title {
  max-width: 14ch;
  margin-top: 0.75rem;
  color: var(--ink);
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.pricing-faq__copy {
  max-width: 40ch;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.pricing-faq__list {
  display: grid;
  gap: 0.75rem;
}

.pricing-faq__item {
  border-radius: 14px;
  background: rgba(15, 31, 26, 0.032);
  transition: background-color 0.22s ease, box-shadow 0.22s ease;
}

.pricing-faq__item:hover {
  background: rgba(255, 255, 255, 0.85);
}

.pricing-faq__item.is-open {
  background: #ffffff;
  box-shadow: 0 12px 28px -22px rgba(10, 21, 18, 0.28);
}

.pricing-faq__heading {
  margin: 0;
}

.pricing-faq__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  width: 100%;
  padding: 1.35rem 1.5rem;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.38;
  letter-spacing: -0.015em;
  text-align: left;
  cursor: pointer;
}

.pricing-faq__trigger:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 2px;
}

.pricing-faq__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 8px;
  background: rgba(6, 126, 81, 0.09);
  color: #067e51;
  flex: none;
  transition: background-color 0.22s ease, color 0.22s ease, transform 0.22s ease;
}

.pricing-faq__item.is-open .pricing-faq__icon {
  background: #067e51;
  color: #ffffff;
  transform: rotate(45deg);
}

.pricing-faq__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.26s ease;
}

.pricing-faq__item.is-open .pricing-faq__panel {
  grid-template-rows: 1fr;
}

.pricing-faq__panel-inner {
  overflow: hidden;
}

.pricing-faq__panel-inner p {
  padding: 0 1.5rem 1.45rem;
  color: var(--muted);
  font-size: var(--page-type-sm);
  line-height: 1.65;
  max-width: 62ch;
}

.pricing-final {
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
  padding-block: clamp(4.75rem, 8.5vw, 7.75rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.pricing-final__layout {
  display: grid;
  gap: 2rem 3.5rem;
  align-items: end;
}

.pricing-final__title {
  max-width: 17ch;
  color: var(--paper);
  font-size: var(--page-type-heading);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.pricing-final__text {
  max-width: 44ch;
  margin-top: 1.15rem;
  color: rgba(255, 255, 255, 0.72);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.pricing-final__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 1.75rem;
}

.pricing-final__link {
  color: rgba(255, 255, 255, 0.86);
  font-size: var(--page-type-sm);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: .35em;
  transition: color .2s ease;
}

.pricing-final__link:hover {
  color: var(--green-bright);
}

@media (min-width: 960px) {
  .pricing-faq__layout {
    grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
    gap: clamp(3rem, 6vw, 6rem);
  }

  .pricing-faq__intro {
    position: sticky;
    top: 7.5rem;
  }

  .pricing-final__layout {
    grid-template-columns: minmax(0, 1.2fr) auto;
    gap: 2rem clamp(3rem, 6vw, 6rem);
  }
}

@media (max-width: 1080px) {
  .pricing-comparison__scroll-hint {
    display: inline-flex;
  }

  .pricing-comparison__guide {
    justify-content: space-between;
    gap: 1rem;
  }

  .pricing-value__layout {
    gap: clamp(2.5rem, 5vw, 4rem);
  }

  .pricing-value__breakdown article {
    grid-template-columns: 1fr;
    gap: .8rem;
  }
}

@media (max-width: 900px) {
  .pricing-value {
    background: linear-gradient(180deg, #05462f 0%, #07945e 46%, #055c3c 100%);
  }

  .pricing-value__layout {
    grid-template-columns: 1fr;
    gap: clamp(3.5rem, 8vw, 5rem);
  }
}

@media (max-width: 767px) {
  .pricing-table-wrap {
    margin-right: calc(var(--gutter) * -1);
    border-right: 0;
    border-radius: 1rem 0 0 1rem;
  }

  .pricing-comparison__guide {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.1rem;
    margin-top: 2.5rem;
  }

  .pricing-table thead th:first-child, .pricing-table tbody th {
    width: 188px;
    padding-left: 1.1rem;
  }

  .pricing-table th, .pricing-table td {
    padding-right: .75rem;
    padding-left: .75rem;
  }

  .pricing-value__breakdown article {
    padding: 1.65rem 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pricing-faq__item,
  .pricing-faq__icon,
  .pricing-faq__panel,
  .pricing-final__link {
    transition: none;
  }
}

</style>
