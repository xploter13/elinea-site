<script setup lang="ts">
import merchantPhoto from '~/assets/images/elinea-merchant-operation.webp'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowDown, ArrowUpRight } from '@lucide/vue'
import { sitePageUrl } from '~/data/siteRoutes'

const { public: { siteUrl } } = useRuntimeConfig()
const route = useRoute()
const title = 'Elínea | Soluções digitais para o seu negócio'
const description = 'Conheça a Elínea E-commerce e a Elínea AI. Soluções da Gênios Mídia para vender online e organizar sua prospecção comercial.'
const storeSections = ['#inicio', '#jornada', '#ecossistema', '#operacao', '#produto', '#solucoes', '#integracoes', '#planos']

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: sitePageUrl(siteUrl, merchantPhoto),
})

onMounted(() => {
  watch(() => route.hash, (hash) => {
    if (storeSections.includes(hash)) {
      void navigateTo({ path: '/e-commerce', query: route.query, hash }, { replace: true })
    }
  }, { immediate: true })
})
</script>

<template>
  <div class="page-shell">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader light />
    <main id="conteudo">
      <section class="institutional-hero">
        <div class="site-container institutional-hero__layout">
          <div class="institutional-hero__copy">
            <p class="institutional-hero__credit">Desenvolvido pela Gênios Mídia</p>
            <h1>Soluções digitais para o seu negócio.</h1>
            <p>Venda online com a Elínea E-commerce e conheça a Elínea AI para prospecção comercial. Use cada solução separadamente e conecte as que sua empresa usa no Elínea Hub.</p>
            <MarketingButton variant="primary" href="#produtos">
              Conhecer as soluções
              <template #icon><ArrowDown :size="17" aria-hidden="true" /></template>
            </MarketingButton>
          </div>
          <figure class="institutional-hero__photo">
            <img :src="merchantPhoto" alt="Sapateiro em sua oficina, com um sapato nas mãos" width="2400" height="1602" fetchpriority="high">
          </figure>
        </div>
      </section>

      <section id="produtos" class="institutional-products" aria-labelledby="produtos-titulo">
        <div class="site-container">
          <h2 id="produtos-titulo">Soluções Elínea</h2>
          <article class="institutional-product">
            <h3>Elínea E-commerce</h3>
            <p>Crie sua loja online com a sua marca e gerencie catálogo, estoque, pedidos e pagamentos.</p>
            <MarketingTextButton href="/e-commerce" tone="dark">
              Conhecer E-commerce <template #icon><ArrowUpRight :size="17" aria-hidden="true" /></template>
            </MarketingTextButton>
          </article>
          <article class="institutional-product">
            <div>
              <h3>Elínea AI</h3>
              <p class="institutional-product__status">Em desenvolvimento</p>
            </div>
            <p>Pesquise empresas, qualifique leads pelo perfil da sua campanha e prepare abordagens para revisão humana.</p>
            <MarketingTextButton href="/elinea-ai" tone="dark">
              Conhecer Elínea AI <template #icon><ArrowUpRight :size="17" aria-hidden="true" /></template>
            </MarketingTextButton>
          </article>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.institutional-hero {
  background: var(--paper);
  padding-block: clamp(112px, 12vw, 176px) clamp(52px, 8vw, 112px);
}

.institutional-hero__layout {
  display: grid;
  grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
  gap: clamp(28px, 5vw, 80px);
  align-items: center;
}

.institutional-hero__credit,
.institutional-product__status {
  font-size: .9rem;
  font-weight: 600;
  color: var(--muted);
}

.institutional-hero h1,
.institutional-products h2 {
  font-size: clamp(2.9rem, 6.1vw, 6.75rem);
  line-height: .99;
  letter-spacing: -.055em;
}

.institutional-hero h1 {
  margin: 14px 0 24px;
}

.institutional-hero__copy > p:not(.institutional-hero__credit),
.institutional-product > p {
  max-width: 51ch;
  color: var(--muted);
  line-height: 1.65;
}

.institutional-hero__copy :deep(a) {
  margin-top: 28px;
}

.institutional-hero__photo {
  margin: 0;
  overflow: hidden;
  background: var(--warm-white);
  border-radius: 18px;
  aspect-ratio: 5 / 4;
}

.institutional-hero__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.institutional-products {
  background: var(--green-light);
  padding-block: clamp(56px, 8vw, 108px);
  scroll-margin-top: 64px;
}

.institutional-products h2 {
  margin-bottom: 30px;
  font-size: clamp(2.5rem, 5vw, 4.25rem);
}

.institutional-product {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1fr) 13rem;
  align-items: center;
  gap: 18px 28px;
  border-top: 1px solid color-mix(in srgb, var(--ink) 16%, transparent);
  padding-block: 28px;
}

.institutional-product :deep(a) {
  justify-self: end;
}

.institutional-product h3 {
  font-size: clamp(1.35rem, 2.6vw, 2rem);
  letter-spacing: -.035em;
}

@media (max-width: 767px) {
  .institutional-hero__layout,
  .institutional-product {
    grid-template-columns: minmax(0, 1fr);
  }

  .institutional-hero__photo { aspect-ratio: 4 / 3; }
  .institutional-product { gap: 9px; }
  .institutional-product :deep(a) { justify-self: start; margin-top: 6px; }
}
</style>
