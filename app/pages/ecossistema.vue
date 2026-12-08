<script setup lang="ts">
import shopPhoto from '~/assets/images/elinea-inst-ecossistema-pagina.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl, hubUrl } } = useRuntimeConfig()
const title = 'Nosso ecossistema | Elínea'
const description = 'A Elínea reúne soluções digitais que sua empresa pode usar separadamente e conectar conforme a operação evolui.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, shopPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const layers = [
  {
    role: 'Operação de vendas',
    name: 'Elínea E-commerce',
    status: 'Disponível hoje',
    active: true,
    summary: 'Vitrine própria, catálogo, estoque, pedidos e pagamentos em um painel dedicado à loja online.',
  },
  {
    role: 'Base compartilhada',
    name: 'Elínea Hub',
    status: 'Área do cliente',
    active: true,
    summary: 'Reúne o acesso às soluções vinculadas à sua empresa e organiza as permissões de cada membro da equipe.',
  },
  {
    role: 'Próxima frente',
    name: 'Elínea AI',
    status: 'Em desenvolvimento',
    active: false,
    summary: 'Pesquisa de empresas, qualificação de oportunidades e preparo de abordagens comerciais para revisão humana.',
  },
]

const principles = [
  {
    title: 'Sem pacotes obrigatórios',
    description: 'Sua empresa contrata apenas o produto que faz sentido hoje, sem pagar por módulos parados.',
  },
  {
    title: 'Autonomia de dados por produto',
    description: 'Cada solução mantém suas próprias regras e informações, preservando a clareza de cada rotina.',
  },
]
</script>

<template>
  <InstitutionalShell dark-hero class="ecosystem-page">
    <div ref="pageRoot" class="editorial-page">
      <header class="eco-opening">
        <div class="site-container editorial-container">
          <div class="eco-opening__head">
            <h1 class="eco-opening__title" data-editorial-reveal>
              Produtos independentes. Uma base compartilhada.
            </h1>
            <p class="eco-opening__lead" data-editorial-reveal data-editorial-delay="0.06">
              A Elínea reúne soluções digitais que sua empresa pode adotar separadamente e conectar no momento em que a rotina pedir.
            </p>
          </div>

          <div class="eco-layers" data-editorial-stagger>
            <article v-for="layer in layers" :key="layer.name" class="eco-layer">
              <span class="eco-layer__rule" aria-hidden="true" data-editorial-rule />
              <h2 class="eco-layer__name">{{ layer.name }}</h2>
              <div class="eco-layer__meta">
                <p class="eco-layer__status" :class="{ 'is-active': layer.active }">{{ layer.status }}</p>
                <p class="eco-layer__role">{{ layer.role }}</p>
              </div>
              <p class="eco-layer__summary">{{ layer.summary }}</p>
            </article>
          </div>
        </div>
      </header>

      <section class="editorial-section eco-how" aria-labelledby="como-funciona">
        <div class="site-container editorial-container eco-how__layout">
          <div class="eco-how__sticky" data-editorial-reveal>
            <h2 id="como-funciona" class="editorial-heading">Como funciona na prática.</h2>
            <p class="editorial-body eco-how__intro">
              Você decide por onde começar. Cada solução tem seu próprio ambiente de trabalho e atende a uma necessidade concreta da empresa.
            </p>
            <MarketingTextButton class="editorial-link eco-how__cta" href="/solucoes">
              Ver soluções disponíveis
            </MarketingTextButton>
          </div>

          <div class="eco-timeline" data-story-container>
            <div class="eco-timeline__rail" aria-hidden="true">
              <span class="eco-timeline__fill" data-story-progress />
            </div>
            <ol class="eco-steps" role="list" data-editorial-stagger>
              <li class="eco-step">
                <p class="eco-step__tag">Operação independente</p>
                <h3>Produtos com ambiente próprio</h3>
                <p>
                  Você pode começar pelo Elínea E-commerce, configurar sua loja com a identidade da marca e gerenciar catálogo, estoque e vendas no painel do produto.
                </p>
              </li>

              <li class="eco-step">
                <p class="eco-step__tag">Gestão de acessos</p>
                <h3>Elínea Hub</h3>
                <p>
                  A área do cliente reúne o acesso às soluções vinculadas à sua empresa e permite organizar os membros da equipe conforme o papel de cada pessoa.
                </p>
                <MarketingTextButton
                  v-if="hubUrl"
                  class="editorial-link eco-step__link"
                  :href="hubUrl"
                >
                  Acessar a área do cliente
                </MarketingTextButton>
              </li>

              <li class="eco-step">
                <p class="eco-step__tag">Evolução gradual</p>
                <h3>Integrações opcionais</h3>
                <p>
                  Ative as conexões disponíveis apenas quando elas trouxerem ganho real para o dia a dia. Cada produto preserva suas regras, dados e permissões.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section class="editorial-section eco-growth" aria-labelledby="cresca-por-etapas">
        <div class="site-container editorial-container eco-growth__layout">
          <figure class="eco-growth__media" data-editorial-parallax>
            <img
              class="eco-growth__photo"
              :src="shopPhoto"
              alt="Empreendedora organizando cadernos artesanais e caixas de estoque em estante de madeira no ateliê"
              width="1200"
              height="896"
              loading="lazy"
            >
          </figure>

          <div class="eco-growth__copy">
            <h2 id="cresca-por-etapas" class="editorial-heading" data-editorial-reveal>
              Cresça por etapas, sem precisar recomeçar.
            </h2>
            <p class="eco-growth__text" data-editorial-reveal data-editorial-delay="0.06">
              Em vez de impor uma troca completa de sistemas quando o negócio amadurece, a Elínea prepara uma base única para que novas frentes se somem ao que já está funcionando.
            </p>

            <dl class="eco-principles" data-editorial-stagger>
              <div v-for="item in principles" :key="item.title" class="eco-principles__row">
                <dt>{{ item.title }}</dt>
                <dd>{{ item.description }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section class="editorial-section eco-closing" aria-labelledby="comecar-ecossistema">
        <div class="site-container editorial-container eco-closing__layout">
          <div data-editorial-reveal>
            <h2 id="comecar-ecossistema" class="editorial-heading">
              Conheça o primeiro produto disponível do ecossistema.
            </h2>
            <p class="editorial-body eco-closing__text">
              O Elínea E-commerce já está pronto para colocar sua loja online no ar com autonomia ou com apoio de especialista.
            </p>
          </div>
          <div class="eco-closing__action" data-editorial-reveal data-editorial-delay="0.08">
            <MarketingButton variant="primary" href="/e-commerce">
              Conhecer o E-commerce
              <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
            </MarketingButton>
          </div>
        </div>
      </section>
    </div>
  </InstitutionalShell>
</template>

<style scoped>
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

.eco-opening {
  padding-top: clamp(7.5rem, 12vw, 10.5rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);
  background: var(--ink);
  color: rgba(255, 255, 255, 0.78);
}

.eco-opening__head {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.eco-opening__title {
  max-width: 14ch;
  color: var(--paper);
  font-size: clamp(2.625rem, 5.8vw, 5.25rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.eco-opening__lead {
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.78);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-layers {
  display: grid;
  gap: clamp(2rem, 3.5vw, 3rem);
  margin-top: clamp(3rem, 5.5vw, 5rem);
}

.eco-layer {
  display: grid;
  align-content: start;
  gap: 0.65rem;
}

.eco-layer__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.75rem;
  background: rgba(255, 255, 255, 0.16);
}

.eco-layer__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
}

.eco-layer__role {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.4;
}

.eco-layer__status {
  color: rgba(255, 255, 255, 0.62);
  font-size: var(--page-type-sm);
  font-weight: 500;
  line-height: 1.4;
}

.eco-layer__status.is-active {
  color: var(--green-bright);
  font-weight: 600;
}

.eco-layer__name {
  color: var(--paper);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-layer__summary {
  max-width: 38ch;
  color: rgba(255, 255, 255, 0.74);
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.eco-how {
  background: var(--paper);
}

.eco-how__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: start;
}

.eco-how__sticky .editorial-heading {
  max-width: 13ch;
}

.eco-how__intro {
  margin-top: 1.25rem;
}

.eco-how__cta {
  margin-top: 1.5rem;
}

.eco-timeline {
  position: relative;
  padding-left: clamp(1.25rem, 2.5vw, 2.25rem);
}

.eco-timeline__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: rgba(13, 23, 21, 0.12);
}

.eco-timeline__fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--green);
  transform-origin: top center;
  will-change: transform;
}

.eco-steps {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.eco-step {
  padding-block: clamp(1.75rem, 3.2vw, 2.75rem);
  border-top: 1px solid var(--line);
}

.eco-step:first-child {
  padding-top: 0.25rem;
  border-top: 0;
}

.eco-step:last-child {
  padding-bottom: 0.25rem;
}

.eco-step__tag {
  color: #076947;
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.4;
}

.eco-step h3 {
  margin-top: 0.5rem;
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-step h3 + p {
  max-width: 48ch;
  margin-top: 0.55rem;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-step__link {
  margin-top: 0.85rem;
}

.eco-growth {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.eco-growth__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: center;
}

.eco-growth__media {
  position: relative;
  margin: 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #e5ebe8;
}

.eco-growth__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 52% 24%;
  will-change: transform;
}

.eco-growth__copy .editorial-heading {
  max-width: 15ch;
}

.eco-growth__text {
  max-width: 46ch;
  margin-top: 1.25rem;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.eco-principles {
  margin: clamp(2rem, 3.5vw, 2.75rem) 0 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.eco-principles__row {
  display: grid;
  gap: 0.35rem;
  padding-block: 1.15rem;
  border-bottom: 1px solid var(--line);
}

.eco-principles__row dt {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.eco-principles__row dd {
  margin: 0;
  max-width: 46ch;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.6;
}

.eco-closing {
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.eco-closing__layout {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.eco-closing__layout .editorial-heading {
  max-width: 18ch;
}

.eco-closing__text {
  margin-top: 1rem;
}

@media (min-width: 768px) {
  .eco-layers {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .eco-opening__head {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  }

  .eco-how__layout {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(3.5rem, 6vw, 6.5rem);
  }

  .eco-how__sticky {
    position: sticky;
    top: 7.5rem;
  }

  .eco-growth__layout {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }

  .eco-growth__media {
    aspect-ratio: 4 / 3;
  }

  .eco-closing__layout {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
