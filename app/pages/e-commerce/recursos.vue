<script setup lang="ts">
import resourcesHeroUrl from '~/assets/images/elinea-resources-hero-documental.webp'
import operationMachineUrl from '~/assets/images/portrait-woman-arranging-flowers-shop.webp'
import {MarketingButton, MarketingTextButton} from '@elinea/ui/marketing'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Boxes,
  Compass,
  CreditCard,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Store,
  Truck,
  Workflow,
} from '@lucide/vue'

const pageRoot = ref<HTMLElement | null>(null)
let destroyMotion: (() => void) | undefined

const resourceCards = [
  {
    id: 'pagamentos',
    stage: 'Receber',
    icon: CreditCard,
    eyebrow: 'Checkout e pagamentos',
    summary: 'Pix, cartão e gateways integrados ao fluxo do pedido.',
    title: 'Venda com os meios que fazem sentido para o cliente.',
    description: 'Pix, cartão e gateways entram no mesmo fluxo de pedidos. A configuração varia conforme o plano, o provedor escolhido e o escopo da implantação.',
    status: 'Conforme plano',
  },
  {
    id: 'logistica',
    stage: 'Entregar',
    icon: Truck,
    eyebrow: 'Frete e logística',
    summary: 'Regras de frete, etiquetas e rastreio organizados.',
    title: 'Do cálculo do frete ao acompanhamento da entrega.',
    description: 'Estruture regras de envio e conecte a operação a soluções como Melhor Envio e Correios conforme a necessidade e a validação técnica do projeto.',
    status: 'Sob configuração',
  },
  {
    id: 'gestao',
    stage: 'Sincronizar',
    icon: Boxes,
    eyebrow: 'ERP e documentos fiscais',
    summary: 'Estoque, faturamento e documentos compartilhando dados.',
    title: 'Pedido, estoque e faturamento falando a mesma língua.',
    description: 'Projetos personalizados podem conectar ERPs, como o Bling, e fluxos de emissão fiscal para reduzir digitação repetida e manter os dados consistentes.',
    status: 'Projeto personalizado',
  },
  {
    id: 'whatsapp',
    stage: 'Relacionar',
    icon: MessageCircle,
    eyebrow: 'Venda pelo WhatsApp',
    summary: 'Atendimento, histórico e automações na mesma rotina.',
    title: 'A conversa continua conectada à operação.',
    description: 'Centralize contatos, histórico, pedidos, campanhas e automações para transformar atendimento em uma rotina comercial organizada e mensurável.',
    status: 'Disponível',
  },
]

const insightCards = [
  {
    number: '01',
    kind: 'measurement',
    title: 'Medição e campanhas',
    text: 'Prepare eventos e conversões para ferramentas como Google Analytics e Meta Pixel, com implementação validada para cada operação.',
    tags: ['Google Analytics', 'Meta Pixel'],
    status: 'Em evolução',
  },
  {
    number: '02',
    kind: 'seo',
    title: 'Base técnica para SEO',
    text: 'Organize títulos, descrições, URLs e conteúdo com uma estrutura rastreável, responsiva e pronta para evoluir com o catálogo.',
    tags: ['Metadados', 'URLs', 'Performance'],
    status: 'Estrutura da loja',
  },
  {
    number: '03',
    kind: 'reports',
    title: 'Relatórios para agir',
    text: 'Acompanhe vendas, pedidos e operação com relatórios compatíveis com o plano e amplie a leitura em projetos personalizados.',
    tags: ['Vendas', 'Pedidos', 'Operação'],
    status: 'Conforme plano',
  },
] as const

const migrationSteps = [
  {
    title: 'Diagnóstico',
    text: 'Mapeamos catálogo, dados, integrações e regras que não podem se perder no caminho.'
  },
  {
    title: 'Preparação',
    text: 'Organizamos produtos, clientes e pedidos para a estrutura de destino.'
  },
  {
    title: 'Conexões',
    text: 'Configuramos os serviços definidos no escopo e validamos os fluxos críticos.'
  },
  {
    title: 'Entrada no ar',
    text: 'Revisamos domínio, redirecionamentos e jornada de compra antes da publicação.'
  },
]

const integrationCards = [
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Atendimento, histórico, campanhas e automações conectados à rotina comercial.',
    status: 'Disponível',
    state: 'live',
  },
  {
    icon: CreditCard,
    title: 'Gateways de pagamento',
    description: 'Meios de pagamento ativados de acordo com o plano, o provedor e a configuração escolhida.',
    status: 'Conforme plano',
    state: 'plan',
  },
  {
    icon: Truck,
    title: 'Frete e logística',
    description: 'Serviços de envio conectados conforme a necessidade e a validação técnica da operação.',
    status: 'Sob configuração',
    state: 'setup',
  },
  {
    icon: Boxes,
    title: 'ERP e fiscal',
    description: 'Conexões avaliadas de acordo com os sistemas e os fluxos específicos de cada negócio.',
    status: 'Projeto personalizado',
    state: 'custom',
  },
  {
    icon: BarChart3,
    title: 'Analytics e Meta',
    description: 'Uma camada de medição planejada para acompanhar campanhas, eventos e conversões.',
    status: 'Em evolução',
    state: 'future',
  },
]

const ctaPaths = [
  {
    icon: Store,
    title: 'Comece com autonomia',
    description: 'Escolha o plano online, ative sua loja e configure catálogo e pagamentos no seu ritmo.',
    href: '/e-commerce/contratar-loja',
    action: 'Contratar online',
  },
  {
    icon: Compass,
    title: 'Implantação acompanhada',
    description: 'Alinhe migração, integrações e entrada no ar junto com nossa equipe.',
    href: '/contato',
    action: 'Conversar com a equipe',
  },
]

const exploreLinks = [
  {
    title: 'Pagamentos',
    description: 'Pix, cartão e gateways integrados ao fluxo de pedidos.',
    href: '/e-commerce/operacao/pagamentos',
  },
  {
    title: 'Frete e logística',
    description: 'Regras de envio, etiquetas e acompanhamento de entregas.',
    href: '/e-commerce/operacao/frete-e-logistica',
  },
  {
    title: 'Gestão e ERP',
    description: 'Integração de estoque, pedidos e emissão fiscal sob projeto.',
    href: '/e-commerce/operacao/gestao-e-erp',
  },
  {
    title: 'WhatsApp',
    description: 'Atendimento, histórico e automações ligados à loja.',
    href: '/e-commerce/operacao/whatsapp',
  },
  {
    title: 'Dados e crescimento',
    description: 'Medição, base técnica para SEO e leitura operacional.',
    href: '/e-commerce/operacao/dados-e-crescimento',
  },
  {
    title: 'Migração',
    description: 'Diagnóstico, preparação e virada de plataforma sem improviso.',
    href: '/e-commerce/ecossistema/migracao',
  },
]

useSeoMeta({
  title: 'Recursos Elínea — Pagamentos, logística, WhatsApp e integrações',
  description: 'Conheça os recursos da Elínea para pagamentos, frete, ERP, emissão fiscal, WhatsApp, automações, dados, SEO e migração de loja virtual.',
  ogTitle: 'Recursos da plataforma Elínea',
  ogDescription: 'Uma operação de ecommerce conectada do checkout ao relacionamento com o cliente.',
})

onMounted(async () => {
  const [{default: gsap}, {ScrollTrigger}] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  gsap.registerPlugin(ScrollTrigger)
  if (!pageRoot.value) return

  const mm = gsap.matchMedia()
  const context = gsap.context(() => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({defaults: {ease: 'power3.out'}})
          .from('[data-header]', {y: -20, opacity: 0, duration: .6})
          .from('.resources-hero__eyebrow, .resources-hero__title span, .resources-hero__copy', {
            y: 26,
            opacity: 0,
            duration: .65,
            stagger: .07
          }, '-=.2')
          .from('.resources-hero__photo', {opacity: 0, scale: 1.035, duration: 1.2}, '-=1.1')

      gsap.to('.resources-hero__photo', {
        yPercent: 4,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {trigger: '.resources-hero', start: 'top top', end: 'bottom top', scrub: true},
      })

      gsap.utils.toArray<HTMLElement>('[data-resource-reveal]').forEach((block) => {
        gsap.from(block.children, {
          y: 24,
          opacity: 0,
          duration: .65,
          stagger: .07,
          ease: 'power3.out',
          scrollTrigger: {trigger: block, start: 'top 84%', once: true},
        })
      })

      gsap.from('.operation-editorial__stage', {
        y: 36,
        opacity: 0,
        duration: .85,
        ease: 'power3.out',
        scrollTrigger: {trigger: '.operation-editorial__stage', start: 'top 82%', once: true},
      })

      gsap.from('.migration-track__line', {
        scaleX: 0,
        transformOrigin: 'left center',
        ease: 'none',
        scrollTrigger: {trigger: '.migration-track', start: 'top 78%', end: 'bottom 62%', scrub: .7},
      })

      gsap.from('.migration-step', {
        y: 24,
        opacity: 0,
        stagger: .14,
        duration: .55,
        scrollTrigger: {trigger: '.migration-track', start: 'top 74%', once: true},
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
  <div ref="pageRoot" class="page-shell resources-page">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader/>

    <main id="conteudo">
      <section class="resources-hero">
        <img class="resources-hero__photo" :src="resourcesHeroUrl"
             alt="Comerciante preparando pedidos de uma loja virtual" fetchpriority="high">
        <div class="resources-hero__overlay"></div>
        <div class="site-container resources-hero__layout">
          <div class="resources-hero__content">
            <p class="resources-hero__eyebrow"><span></span>Recursos para uma operação conectada</p>
            <h1 class="resources-hero__title"><span>Venda.</span><span>Organize.</span><span>Evolua.</span></h1>
            <p class="resources-hero__copy">Da primeira visita ao pós-venda, a Elínea reúne recursos para sua loja
              trabalhar com menos fragmentação e mais contexto.</p>
          </div>
        </div>
      </section>

      <section id="operacao" class="chapter resources-core">
        <div class="site-container operation-editorial">
          <header class="operation-editorial__header" data-resource-reveal>
            <p class="operation-editorial__label"><span aria-hidden="true"></span>A operação por inteiro</p>
            <h2><span>Venda confirmada.</span><span>Operação conectada.</span></h2>
            <p class="operation-editorial__lead">O pedido é só o começo. A partir dele, cada parte da operação precisa
              saber o que fazer.</p>
          </header>

          <div class="operation-editorial__stage">
            <div class="operation-editorial__content">
              <div class="operation-editorial__intro">
                <p class="operation-editorial__overline">
                  <PackageCheck :size="18" aria-hidden="true"/>
                  Depois da venda
                </p>
                <h3>Um pedido.<br>Várias frentes em movimento.</h3>
                <p>Pagamento, entrega, gestão e relacionamento seguem o mesmo contexto para a rotina avançar com
                  clareza.</p>
              </div>

              <ul class="operation-features" aria-label="Frentes da operação">
                <li v-for="card in resourceCards" :id="card.id" :key="card.id" class="operation-feature">
                  <span class="operation-feature__icon"><component :is="card.icon" :size="20" :stroke-width="1.8"
                                                                   aria-hidden="true"/></span>
                  <div class="operation-feature__text"><strong>{{ card.stage }}</strong>
                    <p>{{ card.summary }}</p></div>
                  <small>{{ card.status }}</small>
                </li>
              </ul>

              <p class="operation-editorial__note">Recursos e conexões variam conforme plano, provedores e escopo de
                implantação.</p>
            </div>

            <figure class="operation-editorial__image">
              <img :src="operationMachineUrl" alt="Florista organizando flores na bancada da própria loja"
                   loading="lazy" width="1800" height="2700">
              <figcaption><span aria-hidden="true"></span>Uma venda ativa toda a estrutura ao redor.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="chapter resources-intelligence">
        <div class="site-container intelligence-layout">
          <header class="intelligence-heading" data-resource-reveal>
            <div class="intelligence-heading__top">
              <p class="site-label">Automação que entende o contexto</p>
              <span class="intelligence-status"><i aria-hidden="true"></i> Agente de IA em evolução</span>
            </div>
            <div class="intelligence-heading__body">
              <h2>O contexto vem antes da resposta.</h2>
              <p>O Agente de IA está em evolução para apoiar o atendimento com informações da operação, preparar
                respostas e reduzir tarefas repetitivas.</p>
            </div>
          </header>

          <div class="agent-flow" role="group" aria-label="Exemplo ilustrativo de atendimento com o Agente de IA"
               data-resource-reveal>
            <article class="agent-flow__card agent-flow__question">
              <header class="agent-flow__top">
                <span class="agent-flow__icon" aria-hidden="true">
                  <MessageCircle :size="20" :stroke-width="1.8"/>
                </span>
                <span class="agent-flow__step">01 · A pergunta</span>
              </header>
              <div class="agent-flow__question-body">
                <blockquote>“Quando meu pedido chega?”</blockquote>
              </div>
              <p class="agent-flow__caption">Uma dúvida simples, com uma resposta que depende do pedido certo.</p>
            </article>

            <article class="agent-flow__card agent-flow__context">
              <header class="agent-flow__top">
                <span class="agent-flow__icon" aria-hidden="true">
                  <Workflow :size="20" :stroke-width="1.8"/>
                </span>
                <span class="agent-flow__step">02 · O contexto</span>
              </header>
              <p class="agent-flow__context-intro">A resposta considera informações ligadas à venda.</p>
              <ul class="agent-flow__signals" role="list">
                <li>
                  <PackageCheck :size="18" :stroke-width="1.8" aria-hidden="true"/>
                  <span>Pedido localizado</span>
                </li>
                <li>
                  <Truck :size="18" :stroke-width="1.8" aria-hidden="true"/>
                  <span>Entrega consultada</span>
                </li>
                <li>
                  <MessageCircle :size="18" :stroke-width="1.8" aria-hidden="true"/>
                  <span>Conversa preservada</span>
                </li>
              </ul>
            </article>

            <article class="agent-flow__card agent-flow__response">
              <header class="agent-flow__top">
                <span class="agent-flow__icon" aria-hidden="true">
                  <Bot :size="20" :stroke-width="1.8"/>
                </span>
                <span class="agent-flow__step">03 · A sugestão</span>
              </header>
              <p class="agent-flow__reply">“Seu pedido está em transporte. Quer receber o link de acompanhamento?”</p>
              <div class="agent-flow__review">
                <ShieldCheck :size="18" :stroke-width="1.8" aria-hidden="true"/>
                <span>Resposta preparada para revisão humana</span>
              </div>
            </article>

            <p class="agent-flow__disclaimer">Fluxo ilustrativo. O Agente de IA ainda está em evolução.</p>
          </div>
        </div>
      </section>

      <section id="dados" class="resources-insights" aria-labelledby="insights-title">
        <div class="site-container insights-editorial">
          <header class="insights-editorial__intro" data-resource-reveal>
            <p class="site-label">Dados e crescimento</p>
            <h2 id="insights-title" class="resources-insights__title">Entenda o que acontece.<br>Melhore o que vem depois.</h2>
            <p class="resources-insights__copy">Medição, presença orgânica e leitura operacional entram como camadas da mesma estrutura, com disponibilidade definida por plano e implantação.</p>
          </header>

          <div class="insights-list" data-resource-reveal>
            <article
              v-for="item in insightCards"
              :key="item.kind"
              class="insight-item"
            >
              <header class="insight-item__head">
                <span class="insight-item__index">{{ item.number }}</span>
                <span class="insight-item__status">{{ item.status }}</span>
              </header>

              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>

              <ul class="insight-item__terms" role="list">
                <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="integracoes" class="resources-integrations" aria-labelledby="integrations-title">
        <div class="site-container">
          <header class="integrations-heading" data-resource-reveal>
            <div>
              <p class="site-label">Integrações com estado claro</p>
              <h2 id="integrations-title">Conexões diferentes.<br>Uma operação central.</h2>
            </div>
            <p>Veja o que já faz parte da plataforma e o que depende de plano, configuração, projeto ou evolução do
              produto.</p>
          </header>

          <div class="integrations-board" data-resource-reveal>
            <aside class="integrations-hub" aria-label="Núcleo da operação Elínea">
              <div class="integrations-hub__identity">
                <small>Núcleo central</small>
                <strong>Operação Elínea</strong>
              </div>

              <div class="integrations-hub__network" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span>
                <i>
                  <Store :size="24" :stroke-width="1.8"/>
                </i>
              </div>

              <p>Uma base comum distribui contexto entre venda, atendimento, gestão, entrega e leitura de
                resultados.</p>
            </aside>

            <div class="integration-cards" aria-label="Disponibilidade das integrações">
              <article v-for="item in integrationCards" :key="item.title" class="integration-card"
                       :class="`integration-card--${item.state}`">
                <span class="integration-card__icon"><component :is="item.icon" :size="20" :stroke-width="1.75" aria-hidden="true"/></span>
                <div class="integration-card__content">
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.description }}</p>
                </div>
                <div class="integration-card__status"><i aria-hidden="true"></i><span>{{ item.status }}</span></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="migracao" class="chapter resources-migration">
        <div class="site-container">
          <header class="migration-heading" data-resource-reveal>
            <div>
              <p class="site-label">Migração com método</p>
              <h2 class="migration-heading__title">Mudar de plataforma<br>sem improvisar o caminho.</h2>
            </div>
            <p class="migration-heading__copy">Cada migração começa pelo que já existe. O escopo é validado antes da execução para
              proteger dados, integrações e decisões de SEO.</p>
          </header>

          <div class="migration-track">
            <span class="migration-track__rail" aria-hidden="true"></span>
            <span class="migration-track__line" aria-hidden="true"></span>
            <article v-for="(step, index) in migrationSteps" :key="step.title" class="migration-step">
              <span class="migration-step__dot" aria-hidden="true"></span>
              <div class="migration-step__card">
                <span class="migration-step__index">0{{ index + 1 }}</span>
                <h3>{{ step.title }}</h3>
                <p>{{ step.text }}</p>
              </div>
            </article>
          </div>

          <aside class="migration-note" data-resource-reveal>
            <strong>Escopo antes da promessa.</strong>
            <p>Volumes, formatos de dados, redirecionamentos e serviços externos são analisados antes da definição de prazo e investimento.</p>
          </aside>
        </div>
      </section>

      <section class="resources-final" aria-labelledby="resources-final-title">
        <div class="site-container resources-final__container">
          <div class="resources-final__layout">
            <div class="resources-final__lead" data-resource-reveal>
              <p class="site-label">A estrutura certa para o próximo movimento</p>
              <h2 id="resources-final-title" class="resources-final__title">
                Sua loja. Sua operação. Mais conectadas.
              </h2>
              <p class="resources-final__copy">
                Escolha uma base pronta para vender agora e preparada para incorporar novos recursos conforme o negócio evolui.
              </p>

              <div class="resources-final__actions">
                <MarketingButton variant="primary" href="/e-commerce/precos#planos">
                  Conhecer os planos
                  <template #icon>
                    <ArrowRight :size="17" aria-hidden="true"/>
                  </template>
                </MarketingButton>
                <MarketingTextButton tone="light" href="mailto:contato@elinea.com.br">
                  Falar sobre meu projeto
                </MarketingTextButton>
              </div>
            </div>

            <div class="resources-final__paths" data-resource-reveal>
              <NuxtLink
                v-for="item in ctaPaths"
                :key="item.title"
                :to="item.href"
                class="resources-final__path"
              >
                <div class="resources-final__path-top">
                  <span class="resources-final__path-icon" aria-hidden="true">
                    <component :is="item.icon" :size="20" :stroke-width="1.8"/>
                  </span>
                  <ArrowUpRight :size="18" class="resources-final__path-arrow" aria-hidden="true"/>
                </div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
                <span class="resources-final__path-action">{{ item.action }}</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <section class="resources-explore" aria-labelledby="resources-explore-title">
        <div class="site-container resources-explore__layout">
          <header class="resources-explore__intro" data-resource-reveal>
            <p class="site-label">Explore por frente</p>
            <h2 id="resources-explore-title" class="resources-explore__title">
              Quer ver cada parte em detalhe?
            </h2>
            <p class="resources-explore__copy">
              Acesse as páginas dedicadas de cada área da operação para entender o escopo, as integrações e como tudo se conecta no dia a dia.
            </p>
            <div class="resources-explore__cta">
              <MarketingTextButton href="/e-commerce/plataforma">
                Conhecer a plataforma
              </MarketingTextButton>
            </div>
          </header>

          <div class="resources-explore__grid" data-resource-reveal>
            <NuxtLink
              v-for="link in exploreLinks"
              :key="link.href"
              :to="link.href"
              class="resources-explore__card"
            >
              <div class="resources-explore__card-head">
                <h3>{{ link.title }}</h3>
                <ArrowUpRight :size="17" class="resources-explore__card-arrow" aria-hidden="true"/>
              </div>
              <p>{{ link.description }}</p>
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter/>
  </div>
</template>

<style scoped>
.resources-page {
  overflow-x: clip;
  background: var(--paper);
}

.resources-hero {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  background: #071310;
  color: white;
  isolation: isolate;
}

.resources-hero__photo {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  will-change: transform;
}

.resources-hero__overlay {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: linear-gradient(90deg, rgba(4, 17, 14, .96) 0%, rgba(5, 22, 17, .87) 35%, rgba(4, 17, 14, .36) 62%, rgba(3, 10, 9, .08) 100%);
}

.resources-hero__layout {
  display: flex;
  min-height: 100svh;
  align-items: center;
  padding-top: 5rem;
}

.resources-hero__content {
  position: relative;
  z-index: 2;
  width: min(58vw, 810px);
}

.resources-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  color: rgba(255, 255, 255, .66);
  font-size: .8rem;
  font-weight: 500;
}

.resources-hero__eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green-bright);
  box-shadow: 0 0 16px rgba(92, 221, 164, .55);
}

.resources-hero__title {
  margin-top: 1.6rem;
  color: white;
  font-size: clamp(4.4rem, 7.4vw, 8rem);
  font-weight: 700;
  line-height: .89;
  letter-spacing: -.04em;
}

.resources-hero__title span {
  display: block;
}

.resources-hero__copy {
  max-width: 39rem;
  margin-top: 1.7rem;
  color: rgba(255, 255, 255, .7);
  font-size: clamp(1rem, 1.18vw, 1.18rem);
  line-height: 1.7;
}

.resources-core {
  padding-block: clamp(5.5rem, 9vw, 9rem);
  background: #f6f8f5;
  color: #10251d;
}

.operation-editorial__header {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(240px, .5fr);
  column-gap: clamp(2rem, 8vw, 8rem);
  align-items: end;
}

.operation-editorial__label {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: .65rem;
  margin-bottom: clamp(2.3rem, 4.5vw, 4.5rem);
  color: #426454;
  font-size: .78rem;
  font-weight: 500;
}

.operation-editorial__label span {
  width: 18px;
  height: 2px;
  background: #148858;
}

.operation-editorial__header h2 {
  font-size: clamp(3.4rem, 5.5vw, 6.7rem);
  font-weight: 700;
  line-height: .92;
  letter-spacing: -.055em;
}

.operation-editorial__header h2 span {
  display: block;
}

.operation-editorial__header h2 span:last-child {
  color: #178757;
}

.operation-editorial__lead {
  max-width: 20rem;
  padding-bottom: .5rem;
  color: #526a5e;
  font-size: clamp(1rem, 1.17vw, 1.12rem);
  line-height: 1.65;
}

.operation-editorial__stage {
  display: grid;
  overflow: hidden;
  margin-top: clamp(3rem, 5.5vw, 5.5rem);
  grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);
  border-radius: 26px;
  background: #0d2119;
  color: #f8fbf7;
}

.operation-editorial__content {
  display: flex;
  min-width: 0;
  padding: clamp(2rem, 4.2vw, 4.75rem);
  flex-direction: column;
}

.operation-editorial__overline {
  display: inline-flex;
  align-items: center;
  gap: .7rem;
  color: #95d7b2;
  font-size: .8rem;
  font-weight: 500;
}

.operation-editorial__intro h3 {
  max-width: 36rem;
  margin-top: 1.45rem;
  color: #f8fbf7;
  font-size: clamp(2rem, 3.25vw, 3.8rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -.04em;
}

.operation-editorial__intro > p:last-child {
  max-width: 31rem;
  margin-top: 1.3rem;
  color: #b6c9be;
  font-size: var(--description-size);
  line-height: 1.7;
}

.operation-features {
  margin: clamp(2.5rem, 4vw, 4rem) 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid rgba(216, 244, 225, .2);
}

.operation-feature {
  display: grid;
  padding: 1rem 0;
  grid-template-columns: 42px minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: center;
  border-bottom: 1px solid rgba(216, 244, 225, .2);
}

.operation-feature__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 1px solid rgba(132, 219, 167, .24);
  border-radius: 12px;
  color: #86dbac;
}

.operation-feature__text strong {
  display: block;
  font-size: var(--aux-title-size);
  font-weight: 600;
}

.operation-feature__text p {
  margin-top: .3rem;
  color: #aabeb2;
  font-size: var(--description-size);
  line-height: 1.55;
}

.operation-feature > small {
  justify-self: end;
  color: #a7d6b8;
  font-size: .8rem;
  font-weight: 500;
  text-align: right;
}

.operation-editorial__note {
  max-width: 34rem;
  margin-top: auto;
  padding-top: 2rem;
  color: #8da79a;
  font-size: var(--description-size);
  line-height: 1.6;
}

.operation-editorial__image {
  position: relative;
  min-width: 0;
  min-height: 720px;
  margin: 0;
  overflow: hidden;
  background: #172f24;
}

.operation-editorial__image::after {
  position: absolute;
  inset: 50% 0 0;
  background: linear-gradient(transparent, rgba(4, 17, 12, .78));
  content: '';
  pointer-events: none;
}

.operation-editorial__image img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 49%;
}

.operation-editorial__image figcaption {
  position: absolute;
  z-index: 1;
  right: 2rem;
  bottom: 2rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: .8rem;
  color: #f1f9f3;
  font-size: var(--description-size);
  font-weight: 500;
  line-height: 1.4;
}

.operation-editorial__image figcaption span {
  width: 22px;
  height: 1px;
  flex: 0 0 auto;
  background: #9ee5b8;
}

.resources-heading {
  display: grid;
  grid-template-columns: 1.15fr .65fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: end;
}

.resources-heading .site-copy {
  margin-bottom: .5rem;
}

.resources-intelligence {
  color: white;
  background: linear-gradient(135deg, #034f36 0%, #078759 48%, #29b879 100%);
}

.resources-intelligence::before {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 75% 35%, rgba(255, 255, 255, .15), transparent 28%);
  content: '';
  pointer-events: none;
}

.intelligence-layout {
  position: relative;
}

.intelligence-heading__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.intelligence-heading .site-label {
  margin: 0;
  color: #e0ffe8;
}

.intelligence-status {
  display: inline-flex;
  padding: .62rem .8rem;
  align-items: center;
  gap: .55rem;
  border: 1px solid rgba(255, 255, 255, .24);
  border-radius: 999px;
  background: #064d36;
  color: white;
  font-size: .8rem;
  font-weight: 500;
  white-space: nowrap;
}

.intelligence-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ddffe9;
  box-shadow: 0 0 0 4px rgba(221, 255, 233, .15);
}

.intelligence-heading__body {
  display: grid;
  margin-top: clamp(2.3rem, 5vw, 5rem);
  grid-template-columns: minmax(0, 1.5fr) minmax(230px, .5fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: end;
}

.intelligence-heading h2 {
  max-width: 14ch;
  color: white;
  font-size: clamp(3.5rem, 6.4vw, 7rem);
  font-weight: 700;
  line-height: .94;
  letter-spacing: -.045em;
  text-wrap: balance;
}

.intelligence-heading__body > p {
  max-width: 23rem;
  color: #f0fff3;
  font-size: clamp(1rem, 1.15vw, 1.15rem);
  line-height: 1.7;
}

.agent-flow {
  display: grid;
  margin-top: clamp(3rem, 5.5vw, 5rem);
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.96fr) minmax(0, 1.12fr);
  gap: 1.25rem;
  align-items: stretch;
}

.agent-flow__card {
  display: flex;
  min-width: 0;
  min-height: 360px;
  padding: clamp(1.75rem, 2.8vw, 2.5rem);
  flex-direction: column;
  border-radius: 22px;
  transition: background-color 0.24s ease, box-shadow 0.24s ease;
}

.agent-flow__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.agent-flow__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 12px;
  flex: none;
}

.agent-flow__step {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}

.agent-flow__question {
  background: #062119;
  color: #ffffff;
  box-shadow: 0 28px 54px -38px rgba(0, 18, 12, 0.72);
}

.agent-flow__question:hover {
  background: #08291f;
}

.agent-flow__question .agent-flow__icon {
  background: rgba(92, 221, 164, 0.14);
  color: #6ee7b2;
}

.agent-flow__question .agent-flow__step {
  color: #8ee8bf;
}

.agent-flow__question-body {
  margin-block: auto;
  padding-block: 2rem;
}

.agent-flow__question blockquote {
  max-width: 14ch;
  margin: 0;
  color: #ffffff;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.4vw, 2.45rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.agent-flow__caption {
  max-width: 30ch;
  color: rgba(232, 247, 239, 0.76);
  font-size: 0.9375rem;
  line-height: 1.58;
}

.agent-flow__context {
  background: rgba(4, 34, 25, 0.46);
  color: #ffffff;
  backdrop-filter: blur(12px);
  box-shadow: 0 24px 48px -36px rgba(0, 20, 13, 0.5);
}

.agent-flow__context:hover {
  background: rgba(4, 34, 25, 0.56);
}

.agent-flow__context .agent-flow__icon {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

.agent-flow__context .agent-flow__step {
  color: rgba(226, 252, 238, 0.88);
}

.agent-flow__context-intro {
  max-width: 24ch;
  margin-top: 2rem;
  color: #ffffff;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 1.35vw, 1.3rem);
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: -0.015em;
}

.agent-flow__signals {
  display: grid;
  gap: 0.65rem;
  margin: auto 0 0;
  padding: 1.75rem 0 0;
  list-style: none;
}

.agent-flow__signals li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  color: #f4fcf7;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.35;
}

.agent-flow__signals li svg {
  flex: none;
  color: #7ee8b7;
}

.agent-flow__response {
  background: #ffffff;
  color: #0e241c;
  box-shadow: 0 32px 64px -38px rgba(0, 26, 17, 0.58);
}

.agent-flow__response .agent-flow__icon {
  background: #067e51;
  color: #ffffff;
}

.agent-flow__response .agent-flow__step {
  color: #067e51;
}

.agent-flow__reply {
  max-width: 24ch;
  margin-block: auto;
  padding-block: 2rem;
  color: #0d241b;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.8vw, 1.8rem);
  font-weight: 600;
  line-height: 1.24;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.agent-flow__review {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  background: #edf6f1;
  color: #094530;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
}

.agent-flow__review svg {
  flex: none;
  color: #067e51;
}

.agent-flow__disclaimer {
  grid-column: 1 / -1;
  padding: 0.25rem 0 0;
  color: rgba(240, 255, 245, 0.8);
  font-size: 0.875rem;
  line-height: 1.5;
}

.resources-insights {
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: #f2f5f3;
}

.insights-editorial {
  display: grid;
  grid-template-columns: minmax(0, 0.84fr) minmax(0, 1.16fr);
  gap: clamp(2.5rem, 6vw, 6.5rem);
  align-items: start;
}

.insights-editorial__intro {
  position: sticky;
  top: 7.5rem;
}

.resources-insights__title {
  margin-top: 0.9rem;
  color: var(--ink);
  font-size: clamp(2.15rem, 3.2vw, 3.1rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.resources-insights__copy {
  max-width: 38ch;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 1.025rem;
  line-height: 1.62;
  text-wrap: pretty;
}

.insights-list {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.insight-item {
  padding: clamp(1.75rem, 2.8vw, 2.35rem) clamp(1.85rem, 3vw, 2.5rem);
  border-radius: 16px;
  background: #ffffff;
  transition: box-shadow 0.22s ease;
}

.insight-item:hover {
  box-shadow: 0 18px 36px -30px rgba(10, 21, 18, 0.22);
}

.insight-item__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.insight-item__index {
  color: #067e51;
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  font-variant-numeric: tabular-nums;
}

.insight-item__status {
  color: var(--muted);
  font-size: 0.8125rem;
  font-weight: 500;
}

.insight-item h3 {
  margin-top: 1rem;
  color: var(--ink);
  font-size: clamp(1.35rem, 1.85vw, 1.65rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.insight-item p {
  max-width: 52ch;
  margin-top: 0.7rem;
  color: var(--muted);
  font-size: 0.9625rem;
  line-height: 1.62;
  text-wrap: pretty;
}

.insight-item__terms {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.insight-item__terms li {
  display: inline-flex;
  align-items: center;
  color: var(--ink);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.insight-item__terms li + li::before {
  content: '/';
  margin-inline: 0.65rem;
  color: rgba(13, 23, 21, 0.24);
  font-weight: 400;
}

.resources-integrations {
  padding: clamp(5rem, 9vw, 9rem) 0;
  overflow: hidden;
  background: #091713;
  color: white;
}

.resources-integrations .site-label {
  color: var(--green-bright);
}

.integrations-heading {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, .55fr);
  gap: clamp(2rem, 7vw, 7rem);
  align-items: end;
}

.integrations-heading h2 {
  max-width: 58rem;
  margin-top: 1rem;
  color: white;
  font-size: clamp(2.7rem, 5vw, 5.4rem);
  line-height: .94;
  letter-spacing: -.035em;
}

.integrations-heading > p {
  max-width: 34rem;
  color: rgba(255, 255, 255, .62);
  font-size: var(--description-size);
  line-height: 1.75;
}

.integrations-board {
  display: grid;
  margin-top: clamp(3rem, 5.5vw, 4.75rem);
  grid-template-columns: minmax(300px, .76fr) minmax(0, 1.24fr);
  gap: clamp(1.15rem, 2.2vw, 1.75rem);
  align-items: stretch;
}

.integrations-hub {
  position: relative;
  display: flex;
  overflow: hidden;
  min-height: 580px;
  padding: clamp(1.75rem, 3vw, 2.5rem);
  flex-direction: column;
  border-radius: 20px;
  background: #0e1e18;
  color: white;
}

.integrations-hub__identity {
  display: grid;
  gap: 0.25rem;
}

.integrations-hub__identity small {
  color: rgba(255, 255, 255, 0.46);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.integrations-hub__identity strong {
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.integrations-hub__network {
  position: relative;
  width: min(78%, 272px);
  margin: auto;
  aspect-ratio: 1;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50%;
}

.integrations-hub__network::before, .integrations-hub__network::after {
  position: absolute;
  border-radius: 50%;
  content: '';
}

.integrations-hub__network::before {
  inset: 16%;
  border: 1px solid rgba(255, 255, 255, 0.075);
}

.integrations-hub__network::after {
  inset: 32%;
  border: 1px solid rgba(92, 221, 164, 0.16);
}

.integrations-hub__network > i {
  position: absolute;
  z-index: 2;
  inset: 50% auto auto 50%;
  display: grid;
  width: 62px;
  height: 62px;
  place-items: center;
  border-radius: 50%;
  background: var(--green);
  color: white;
  box-shadow: 0 0 0 8px rgba(6, 126, 81, 0.14);
  transform: translate(-50%, -50%);
}

.integrations-hub__network > span {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
  animation: integration-dot-orbit var(--orbit-duration) linear infinite;
  transform: rotate(var(--orbit-start));
}

.integrations-hub__network > span::after {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--dot-size, 7px);
  height: var(--dot-size, 7px);
  border-radius: 50%;
  background: var(--dot-color, rgba(255, 255, 255, 0.56));
  content: '';
  transform: translate(-50%, -50%);
}

.integrations-hub__network > span:nth-child(1) {
  inset: 32%;
  --dot-size: 8px;
  --dot-color: var(--green-bright);
  --orbit-start: -30deg;
  --orbit-turn: 360deg;
  --orbit-duration: 30s;
}

.integrations-hub__network > span:nth-child(2) {
  inset: 16%;
  --dot-size: 7px;
  --dot-color: rgba(255, 255, 255, 0.72);
  --orbit-start: 62deg;
  --orbit-turn: -360deg;
  --orbit-duration: 44s;
}

.integrations-hub__network > span:nth-child(3) {
  inset: 16%;
  --dot-size: 7px;
  --dot-color: rgba(255, 255, 255, 0.48);
  --orbit-start: 225deg;
  --orbit-turn: 360deg;
  --orbit-duration: 54s;
}

.integrations-hub__network > span:nth-child(4) {
  inset: 0;
  --dot-size: 6px;
  --dot-color: rgba(255, 255, 255, 0.38);
  --orbit-start: 145deg;
  --orbit-turn: -360deg;
  --orbit-duration: 62s;
}

.integrations-hub__network > span:nth-child(5) {
  inset: 0;
  --dot-size: 6px;
  --dot-color: rgba(255, 255, 255, 0.24);
  --orbit-start: -84deg;
  --orbit-turn: 360deg;
  --orbit-duration: 72s;
}

.integrations-hub__network:hover > span {
  animation-play-state: paused;
}

@keyframes integration-dot-orbit {
  from {
    transform: rotate(var(--orbit-start));
  }
  to {
    transform: rotate(calc(var(--orbit-start) + var(--orbit-turn)));
  }
}

.integrations-hub > p {
  max-width: 30ch;
  color: rgba(255, 255, 255, 0.62);
  font-size: 0.9375rem;
  line-height: 1.62;
  text-wrap: pretty;
}

.integration-cards {
  display: grid;
  gap: 0.65rem;
}

.integration-card {
  position: relative;
  display: grid;
  padding: 1.35rem 1.6rem;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  gap: 1.15rem;
  align-items: start;
  border: 0;
  border-radius: 16px;
  background: #0e1e18;
  color: #ffffff;
  transition: background-color 0.22s ease;
}

.integration-card:hover {
  background: #132720;
}

.integration-card__icon {
  display: inline-flex;
  width: 28px;
  height: 28px;
  margin-top: 0.1rem;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.56);
}

.integration-card__content h3 {
  color: #ffffff;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.integration-card__content p {
  max-width: 48ch;
  margin-top: 0.35rem;
  color: rgba(255, 255, 255, 0.62);
  font-size: 0.925rem;
  line-height: 1.56;
  text-wrap: pretty;
}

.integration-card__status {
  display: inline-flex;
  min-width: max-content;
  margin-top: 0.18rem;
  align-items: center;
  gap: 0.45rem;
  color: rgba(255, 255, 255, 0.56);
  font-size: 0.8125rem;
  font-weight: 500;
}

.integration-card__status i {
  display: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green-bright);
}

.integration-card--live {
  background: #112a20;
}

.integration-card--live:hover {
  background: #153428;
}

.integration-card--live .integration-card__icon {
  color: var(--green-bright);
}

.integration-card--live .integration-card__status {
  color: var(--green-bright);
  font-weight: 600;
}

.integration-card--live .integration-card__status i {
  display: block;
}

.integration-card--future {
  background: rgba(14, 30, 24, 0.62);
}

.integration-card--future:hover {
  background: rgba(19, 39, 32, 0.78);
}

.integration-card--future .integration-card__icon {
  color: rgba(255, 255, 255, 0.34);
}

.integration-card--future .integration-card__content h3 {
  color: rgba(255, 255, 255, 0.82);
}

.integration-card--future .integration-card__content p {
  color: rgba(255, 255, 255, 0.48);
}

.integration-card--future .integration-card__status {
  color: rgba(255, 255, 255, 0.4);
}

.resources-migration {
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: #f2f5f3;
}

.migration-heading {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(280px, 0.78fr);
  gap: clamp(1.5rem, 5vw, 5.5rem);
  align-items: end;
}

.migration-heading__title {
  margin-top: 0.85rem;
  color: var(--ink);
  font-size: clamp(2.15rem, 3.6vw, 3.35rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.migration-heading__copy {
  max-width: 42ch;
  color: var(--muted);
  font-size: 1.025rem;
  line-height: 1.62;
  text-wrap: pretty;
}

.migration-track {
  position: relative;
  display: grid;
  margin-top: clamp(3rem, 5.5vw, 4.75rem);
  padding-top: 2.15rem;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.migration-track__rail,
.migration-track__line {
  position: absolute;
  top: 4px;
  right: 0;
  left: 0;
  height: 2px;
  border-radius: 999px;
}

.migration-track__rail {
  background: rgba(13, 23, 21, 0.09);
}

.migration-track__line {
  background: var(--green);
}

.migration-step {
  position: relative;
  display: flex;
  flex-direction: column;
}

.migration-step__dot {
  position: absolute;
  top: -2.15rem;
  left: 1.65rem;
  z-index: 2;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 0 4px #f2f5f3;
}

.migration-step__card {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.65rem 1.65rem 1.8rem;
  border-radius: 16px;
  background: #ffffff;
}

.migration-step__index {
  color: #067e51;
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
}

.migration-step__card h3 {
  margin-top: 1.05rem;
  color: var(--ink);
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.migration-step__card p {
  margin-top: 0.65rem;
  color: var(--muted);
  font-size: 0.9375rem;
  line-height: 1.6;
  text-wrap: pretty;
}

.migration-note {
  display: grid;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  padding: 1.45rem 1.75rem;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  gap: 0.65rem 2.25rem;
  border-radius: 14px;
  background: #e7eee9;
}

.migration-note strong {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 0.9625rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  white-space: nowrap;
}

.migration-note p {
  max-width: 64ch;
  color: var(--muted);
  font-size: 0.9375rem;
  line-height: 1.58;
  text-wrap: pretty;
}

.resources-final {
  --cta-heading: clamp(2.4rem, 4.8vw, 4.25rem);
  --cta-body: 1.0625rem;
  --cta-sm: 0.875rem;
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
  padding-block: clamp(5rem, 9.5vw, 8.5rem);
  background: var(--ink);
  color: #f4f7f5;
}

.resources-final .site-label {
  color: var(--green-bright);
}

.resources-final__container {
  max-width: 1280px;
}

.resources-final__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;
}

.resources-final__title {
  max-width: 13ch;
  margin-top: 0.9rem;
  color: #ffffff;
  font-size: var(--cta-heading);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.resources-final__copy {
  max-width: 42ch;
  margin-top: 1.4rem;
  color: rgba(244, 247, 245, 0.74);
  font-size: var(--cta-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.resources-final__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 1.75rem;
  margin-top: 2.25rem;
}

.resources-final__paths {
  display: grid;
  gap: 1rem;
}

.resources-final__path {
  display: flex;
  flex-direction: column;
  padding: 1.65rem 1.75rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.045);
  color: inherit;
  text-decoration: none;
  transition: background-color 0.24s ease;
}

.resources-final__path:hover {
  background: #0d3a2c;
}

.resources-final__path:focus-visible {
  outline: 2px solid var(--green-bright);
  outline-offset: 2px;
}

.resources-final__path-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.resources-final__path-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
  background: rgba(92, 221, 164, 0.12);
  color: var(--green-bright);
  transition: background-color 0.24s ease, color 0.24s ease;
}

.resources-final__path:hover .resources-final__path-icon {
  background: #067e51;
  color: #ffffff;
}

.resources-final__path-arrow {
  color: rgba(244, 247, 245, 0.45);
  transition: color 0.24s ease, transform 0.24s ease;
}

.resources-final__path:hover .resources-final__path-arrow {
  color: var(--green-bright);
  transform: translate(2px, -2px);
}

.resources-final__path h3 {
  margin-top: 1.25rem;
  color: #ffffff;
  font-size: var(--cta-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.resources-final__path p {
  margin-top: 0.45rem;
  color: rgba(244, 247, 245, 0.7);
  font-size: var(--cta-sm);
  line-height: 1.56;
  max-width: 40ch;
}

.resources-final__path-action {
  margin-top: 1.15rem;
  color: var(--green-bright);
  font-size: var(--cta-sm);
  font-weight: 600;
}

@media (min-width: 960px) {
  .resources-final__layout {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: clamp(3rem, 6vw, 5.5rem);
  }
}

.resources-explore {
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: var(--warm-white);
}

.resources-explore__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  gap: clamp(2.5rem, 5.5vw, 5.5rem);
  align-items: start;
}

.resources-explore__intro {
  position: sticky;
  top: 7.5rem;
}

.resources-explore__title {
  margin-top: 0.85rem;
  color: var(--ink);
  font-size: clamp(2rem, 3.3vw, 3.05rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.resources-explore__copy {
  max-width: 36ch;
  margin-top: 1.15rem;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.62;
  text-wrap: pretty;
}

.resources-explore__cta {
  margin-top: 1.75rem;
}

.resources-explore__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem;
}

.resources-explore__card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.6rem;
  border-radius: 16px;
  background: #ffffff;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.22s ease, box-shadow 0.22s ease;
}

.resources-explore__card:hover {
  background: #fbfdfb;
  box-shadow: 0 18px 36px -28px rgba(10, 21, 18, 0.22);
}

.resources-explore__card:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 2px;
}

.resources-explore__card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.resources-explore__card h3 {
  color: var(--ink);
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.resources-explore__card-arrow {
  flex: none;
  color: rgba(13, 23, 21, 0.34);
  transition: color 0.22s ease, transform 0.22s ease;
}

.resources-explore__card:hover .resources-explore__card-arrow {
  color: #067e51;
  transform: translate(2px, -2px);
}

.resources-explore__card p {
  margin-top: 0.55rem;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.56;
  text-wrap: pretty;
}

@media (max-width: 1080px) {
  .resources-hero__content {
    width: min(67vw, 740px);
  }

  .resources-heading, .integrations-heading {
    grid-template-columns: 1fr;
  }

  .integrations-heading {
    gap: 1.2rem;
  }

  .operation-editorial__header {
    grid-template-columns: 1fr;
  }

  .operation-editorial__lead {
    max-width: 38rem;
    margin-top: 1.6rem;
  }

  .operation-editorial__stage {
    grid-template-columns: minmax(0, 1fr) minmax(0, .85fr);
  }

  .operation-feature {
    grid-template-columns: 42px minmax(0, 1fr);
  }

  .operation-feature > small {
    grid-column: 2;
    justify-self: start;
    text-align: left;
  }

  .operation-editorial__image {
    min-height: 680px;
  }

  .intelligence-heading__body {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .intelligence-heading__body > p {
    max-width: 38rem;
  }
}

@media (max-width: 900px) {
  .operation-editorial__header h2 {
    font-size: clamp(3.5rem, 8vw, 5.7rem);
  }

  .operation-editorial__stage {
    grid-template-columns: 1fr;
  }

  .operation-editorial__content {
    padding: clamp(2rem, 5vw, 4rem);
  }

  .operation-editorial__image {
    min-height: 0;
    height: clamp(450px, 75vw, 680px);
  }

  .operation-editorial__image img {
    object-position: center 52%;
  }

  .agent-flow {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .agent-flow__card {
    min-height: 330px;
  }

  .agent-flow__response {
    grid-column: 1 / -1;
    min-height: 270px;
  }

  .agent-flow__reply {
    max-width: 34ch;
  }

  .insights-editorial {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .insights-editorial__intro {
    position: static;
  }

  .integrations-board {
    grid-template-columns: 1fr;
  }

  .integrations-hub {
    min-height: 390px;
  }

  .integrations-hub__network {
    width: min(55%, 235px);
  }

  .migration-heading {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .migration-track {
    padding-top: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .migration-track__rail,
  .migration-track__line,
  .migration-step__dot {
    display: none;
  }

  .migration-note {
    grid-template-columns: 1fr;
  }

  .resources-explore__layout {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .resources-explore__intro {
    position: static;
  }
}

@media (max-width: 767px) {
  .resources-hero, .resources-hero__layout {
    min-height: max(760px, 100svh);
  }

  .resources-hero__photo {
    object-position: 78% center;
  }

  .resources-hero__overlay {
    background: linear-gradient(180deg, rgba(4, 17, 14, .9) 0%, rgba(4, 17, 14, .76) 52%, rgba(4, 17, 14, .56) 100%);
  }

  .resources-hero__layout {
    align-items: flex-start;
    padding-top: clamp(9.5rem, 23vh, 12rem);
  }

  .resources-hero__content {
    width: 100%;
  }

  .resources-hero__title {
    font-size: clamp(3.65rem, 17.5vw, 5.1rem);
  }

  .resources-hero__copy {
    max-width: 31rem;
    font-size: 1rem;
  }

  .resources-heading {
    gap: 1rem;
  }

  .resources-core {
    padding-block: 5rem;
  }

  .operation-editorial__label {
    margin-bottom: 2.25rem;
  }

  .operation-editorial__header h2 {
    font-size: clamp(3rem, 11.5vw, 4.7rem);
  }

  .operation-editorial__lead {
    margin-top: 1.4rem;
  }

  .operation-editorial__stage {
    margin-top: 2.5rem;
    border-radius: 19px;
  }

  .operation-editorial__content {
    padding: 2rem 1.35rem;
  }

  .operation-editorial__intro h3 {
    font-size: clamp(2rem, 8vw, 3rem);
  }

  .operation-features {
    margin-top: 2.5rem;
  }

  .operation-feature {
    gap: .8rem;
  }

  .operation-editorial__image {
    height: clamp(390px, 110vw, 580px);
  }

  .operation-editorial__image figcaption {
    right: 1.35rem;
    bottom: 1.35rem;
    left: 1.35rem;
  }

  .intelligence-heading__top {
    align-items: flex-start;
    flex-direction: column;
  }

  .intelligence-heading__body {
    margin-top: 2.5rem;
  }

  .intelligence-heading h2 {
    font-size: clamp(3.1rem, 11vw, 5rem);
  }

  .agent-flow {
    margin-top: 2.5rem;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .agent-flow__card {
    min-height: 0;
    padding: 1.5rem;
    border-radius: 18px;
  }

  .agent-flow__question-body,
  .agent-flow__reply {
    padding-block: 1.75rem;
  }

  .agent-flow__question blockquote {
    font-size: clamp(1.65rem, 7.2vw, 2.25rem);
  }

  .agent-flow__context-intro {
    margin-top: 1.5rem;
  }

  .agent-flow__response {
    grid-column: 1;
  }

  .agent-flow__reply {
    font-size: clamp(1.3rem, 5.4vw, 1.65rem);
  }

  .resources-insights {
    padding-block: 4.5rem;
  }

  .insights-editorial {
    gap: 2rem;
  }

  .insights-list {
    gap: 0.9rem;
  }

  .insight-item {
    padding: 1.45rem;
    border-radius: 14px;
  }

  .resources-integrations {
    padding-block: 5rem;
  }

  .integrations-heading h2 {
    font-size: clamp(2.6rem, 12vw, 4.1rem);
  }

  .integrations-board {
    margin-top: 2.25rem;
    gap: 1rem;
  }

  .integrations-hub {
    min-height: 340px;
    padding: 1.45rem;
    border-radius: 16px;
  }

  .integrations-hub__network {
    width: min(68%, 210px);
  }

  .integrations-hub__network > i {
    width: 54px;
    height: 54px;
  }

  .integration-card {
    padding: 1.2rem 1.25rem;
    grid-template-columns: 24px minmax(0, 1fr);
    gap: .55rem .9rem;
    border-radius: 14px;
  }

  .integration-card__icon {
    width: 24px;
    height: 24px;
  }

  .integration-card__status {
    grid-column: 2;
    justify-self: start;
    margin-top: 0.35rem;
  }

  .resources-migration {
    padding-block: 4.5rem;
  }

  .migration-track {
    margin-top: 2.25rem;
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }

  .migration-step__card {
    padding: 1.4rem;
    border-radius: 14px;
  }

  .migration-note {
    padding: 1.25rem 1.35rem;
  }

  .resources-final__actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .resources-explore {
    padding-block: 4.5rem;
  }

  .resources-explore__grid {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }

  .resources-explore__card {
    padding: 1.35rem 1.4rem;
    border-radius: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resources-page *, .resources-page *::before, .resources-page *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  .resources-hero__photo {
    transform: none !important;
  }

  .integrations-hub__network > span {
    animation: none !important;
    transform: rotate(var(--orbit-start));
  }
}
</style>
