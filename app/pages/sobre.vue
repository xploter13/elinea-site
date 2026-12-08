<script setup lang="ts">
import craftPhoto from '~/assets/images/elinea-inst-sobre-abertura.webp'
import merchantPhoto from '~/assets/images/elinea-inst-sobre-visao.webp'
import InstitutionalShell from '~/components/institutional/InstitutionalShell.vue'
import { sitePageUrl } from '~/data/siteRoutes'
import { MarketingButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'

const { public: { siteUrl } } = useRuntimeConfig()
const title = 'Sobre a Elínea | Elínea'
const description = 'A Elínea é um ecossistema de produtos digitais desenvolvido pela Gênios Mídia para ajudar empresas a vender e organizar sua operação.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, merchantPhoto),
})

const pageRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(pageRoot)

const commitments = [
  {
    title: 'Tecnologia adotada por etapas',
    description: 'Cada empresa começa pelo produto que resolve sua dor imediata, sem pagar por estruturas que ainda não fazem parte da rotina.',
  },
  {
    title: 'Clareza para quem opera no dia a dia',
    description: 'Preferimos fluxos diretos, interface limpa e acompanhamento humano em vez de sistemas inchados que exigem equipes dedicadas.',
  },
  {
    title: 'Base mantida pela Gênios Mídia',
    description: 'A Gênios Mídia desenvolve a arquitetura compartilhada do ecossistema, incluindo o Elínea Hub para empresas com soluções vinculadas.',
  },
]
</script>

<template>
  <InstitutionalShell dark-hero class="about-page">
    <div ref="pageRoot" class="editorial-page">
      <header class="about-opening">
        <div class="site-container editorial-container">
          <div class="about-opening__head">
            <h1 class="about-opening__title" data-editorial-reveal>
              Soluções digitais para negócios reais.
            </h1>
            <p class="about-opening__lead" data-editorial-reveal data-editorial-delay="0.06">
              A Elínea é um ecossistema de produtos digitais desenvolvido pela Gênios Mídia para ajudar empresas a vender e organizar sua operação.
            </p>
          </div>

          <figure class="about-opening__stage" data-editorial-parallax>
            <img
              class="about-opening__photo"
              :src="craftPhoto"
              alt="Mãos de empreendedor amarrando barbante em uma caixa de envio sobre mesa de madeira ao lado de caderno e notebook"
              width="1376"
              height="768"
              fetchpriority="high"
            >
          </figure>
        </div>
      </header>

      <section class="editorial-section about-purpose" aria-labelledby="proposito-titulo">
        <div class="site-container editorial-container about-purpose__layout">
          <div class="about-purpose__sticky" data-editorial-reveal>
            <h2 id="proposito-titulo" class="editorial-heading">Nosso propósito.</h2>
          </div>

          <div class="about-purpose__content">
            <div class="about-purpose__prose" data-editorial-reveal data-editorial-delay="0.06">
              <p>
                Queremos que cada empresa possa adotar tecnologia no ritmo da sua operação. O Elínea E-commerce é o primeiro produto disponível e reúne a estrutura para colocar uma loja online no ar e cuidar dos pedidos com autonomia.
              </p>
              <p>
                A Gênios Mídia desenvolve e mantém a fundação que sustenta os produtos da Elínea, garantindo continuidade técnica, segurança nos acessos por empresa e evolução constante sem exigir recomeços.
              </p>
            </div>

            <ul class="about-commitments" role="list" data-editorial-stagger>
              <li v-for="item in commitments" :key="item.title" class="about-commitments__item">
                <span class="about-commitments__rule" aria-hidden="true" data-editorial-rule />
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="nossa-visao" class="editorial-section about-vision" aria-labelledby="visao-titulo">
        <div class="site-container editorial-container about-vision__layout">
          <div class="about-vision__copy" data-editorial-reveal>
            <h2 id="visao-titulo" class="editorial-heading">
              Tecnologia que acompanha quem empreende.
            </h2>
            <div class="about-vision__prose">
              <p>
                Queremos resolver mais etapas da rotina de quem empreende, sempre partindo de problemas reais de venda, atendimento e organização.
              </p>
              <p>
                Depois de consolidar a estrutura de vendas online com o E-commerce, a Elínea trabalha na Elínea AI, uma frente em desenvolvimento voltada à pesquisa de empresas e à prospecção comercial com revisão humana.
              </p>
            </div>
            <p class="about-vision__origin">
              Desenvolvido pela Gênios Mídia - Soluções Digitais
            </p>
          </div>

          <figure class="about-vision__media" data-editorial-parallax>
            <img
              class="about-vision__photo"
              :src="merchantPhoto"
              alt="Fundador de marca artesanal de cosméticos botânicos inspecionando frascos de vidro âmbar em sua bancada"
              width="1200"
              height="896"
              loading="lazy"
            >
          </figure>
        </div>
      </section>

      <section class="editorial-section about-closing" aria-labelledby="conversar-elinea">
        <div class="site-container editorial-container about-closing__layout">
          <div data-editorial-reveal>
            <h2 id="conversar-elinea" class="editorial-heading">
              Quer conversar com quem desenvolve a Elínea?
            </h2>
            <p class="about-closing__text">
              Fale diretamente com a nossa equipe para conhecer o ecossistema ou tirar dúvidas sobre o momento da sua empresa.
            </p>
          </div>
          <div class="about-closing__action" data-editorial-reveal data-editorial-delay="0.08">
            <MarketingButton variant="primary" href="/contato">
              Falar com a Elínea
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

.about-opening {
  padding-top: clamp(7.5rem, 12vw, 10.5rem);
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
  background: #073D2A;
  color: var(--paper);
}

.about-opening__head {
  display: grid;
  gap: 1.5rem 3.5rem;
  align-items: end;
}

.about-opening__title {
  max-width: 13ch;
  color: var(--paper);
  font-size: clamp(2.625rem, 6vw, 5.5rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.about-opening__lead {
  max-width: 42ch;
  color: #d9e8e0;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-opening__stage {
  position: relative;
  margin: clamp(2.5rem, 4.5vw, 4rem) 0 0;
  overflow: clip;
  aspect-ratio: 16 / 10;
  background: #0a2d20;
}

.about-opening__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 56%;
  will-change: transform;
}

.about-purpose {
  background: var(--paper);
}

.about-purpose__layout {
  display: grid;
  gap: clamp(2.25rem, 5vw, 5.5rem);
  align-items: start;
}

.about-purpose__sticky .editorial-heading {
  max-width: 12ch;
}

.about-purpose__prose {
  display: grid;
  gap: 1.25rem;
  max-width: 58ch;
  color: var(--ink-2);
  font-size: var(--page-type-body);
  line-height: 1.65;
}

.about-commitments {
  display: grid;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  margin: clamp(2.5rem, 4.5vw, 4rem) 0 0;
  padding: 0;
  list-style: none;
}

.about-commitments__item {
  display: grid;
  gap: 0.55rem;
}

.about-commitments__rule {
  display: block;
  width: 100%;
  height: 1px;
  margin-bottom: 0.65rem;
  background: var(--line);
}

.about-commitments__item h3 {
  color: var(--ink);
  font-size: var(--page-type-body);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

.about-commitments__item p {
  max-width: 54ch;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-vision {
  background: var(--warm-white);
  border-top: 1px solid var(--line);
}

.about-vision__layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
  align-items: center;
}

.about-vision__copy .editorial-heading {
  max-width: 14ch;
}

.about-vision__prose {
  display: grid;
  gap: 1.15rem;
  max-width: 46ch;
  margin-top: 1.5rem;
  color: #4e5d57;
  font-size: var(--page-type-body);
  line-height: 1.62;
}

.about-vision__origin {
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  color: #076947;
  font-size: var(--page-type-sm);
  font-weight: 600;
  line-height: 1.45;
}

.about-vision__media {
  position: relative;
  margin: 0;
  overflow: clip;
  aspect-ratio: 4 / 3;
  background: #e5ebe8;
}

.about-vision__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  will-change: transform;
}

.about-closing {
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.about-closing__layout {
  display: grid;
  gap: 1.75rem 3.5rem;
  align-items: end;
}

.about-closing__layout .editorial-heading {
  max-width: 17ch;
}

.about-closing__text {
  max-width: 46ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: var(--page-type-body);
  line-height: 1.62;
}

@media (min-width: 768px) {
  .about-opening__stage {
    aspect-ratio: 21 / 9;
  }
}

@media (min-width: 960px) {
  .about-opening__head {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  }

  .about-purpose__layout {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
  }

  .about-purpose__sticky {
    position: sticky;
    top: 7.5rem;
  }

  .about-vision__layout {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }

  .about-closing__layout {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
