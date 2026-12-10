<script setup lang="ts">
import { ArrowRight, Check } from '@lucide/vue'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { footerPages, footerPagePath, type FooterPage } from '~/data/footerPages'

const props = defineProps<{ page: FooterPage }>()
const contentRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(contentRoot)
const sectionLabel = computed(() => props.page.section === 'operacao' ? 'Operação' : 'Ecossistema')
const related = computed(() => footerPages.filter(item => item.section === props.page.section && item.slug !== props.page.slug))
useSeoMeta({
  title: () => `${props.page.label} | ${sectionLabel.value} Elínea`,
  description: () => props.page.intro,
  ogTitle: () => `${props.page.label} | Elínea`,
  ogDescription: () => props.page.intro,
})
</script>

<template>
  <div class="page-shell detail-page" :class="`detail-page--${page.section}`">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader light />
    <main id="conteudo">
      <section class="detail-hero" :aria-labelledby="`${page.slug}-title`">
        <div class="site-container detail-hero__layout">
          <div class="detail-hero__rail">
            <p class="detail-hero__category">{{ sectionLabel }}</p>
            <p class="detail-hero__subject">{{ page.label }}</p>
            <div class="detail-hero__availability"><span>Disponibilidade</span><strong>{{ page.status }}</strong></div>
          </div>
          <div class="detail-hero__content">
            <h1 :id="`${page.slug}-title`">{{ page.title }}</h1>
            <p class="detail-lead">{{ page.intro }}</p>
            <div class="detail-hero__actions">
              <MarketingButton variant="primary" href="/e-commerce/precos#planos">Conhecer os planos<template #icon><ArrowRight :size="17" aria-hidden="true" /></template></MarketingButton>
              <MarketingTextButton tone="dark" href="#como-funciona">Entenda o fluxo</MarketingTextButton>
            </div>
          </div>
        </div>
      </section>

      <div ref="contentRoot" class="detail-editorial">
        <section id="como-funciona" class="detail-story" aria-labelledby="story-title">
          <div class="detail-wrap detail-story__grid">
            <div class="detail-story__intro" data-editorial-reveal>
              <h2 id="story-title">Uma rotina mais clara em cada etapa.</h2>
              <p>{{ page.context }}</p>
              <p class="detail-story__status">{{ page.status }}</p>
            </div>
            <ol class="detail-steps" data-editorial-stagger>
              <li v-for="(step, index) in page.flow" :key="step">
                <span>{{ String(index + 1).padStart(2, '0') }}</span>
                <div><h3>{{ step }}</h3><p>{{ page.flowText[index] }}</p></div>
              </li>
            </ol>
          </div>
        </section>

        <section class="detail-focus" aria-labelledby="focus-title">
          <div class="detail-wrap detail-focus__grid">
            <div data-editorial-reveal>
              <h2 id="focus-title">{{ page.detailTitle }}</h2>
              <p class="detail-focus__copy">{{ page.detail }}</p>
            </div>
            <div class="detail-focus__panel" data-editorial-reveal data-editorial-delay="0.06">
              <ul role="list"><li v-for="point in page.points" :key="point"><Check :size="17" aria-hidden="true" /><span>{{ point }}</span></li></ul>
              <p>{{ page.note }}</p>
            </div>
          </div>
        </section>

        <section class="detail-next" aria-labelledby="next-title">
          <div class="detail-wrap">
            <div class="detail-next__heading" data-editorial-reveal>
              <h2 id="next-title">Outros temas em {{ sectionLabel }}</h2>
              <NuxtLink to="/e-commerce/recursos">Ver todos os recursos <ArrowRight :size="17" aria-hidden="true" /></NuxtLink>
            </div>
            <div class="detail-next__links" data-editorial-stagger>
              <NuxtLink v-for="item in related" :key="item.slug" :to="footerPagePath(item)"><span>{{ item.label }}</span><ArrowRight :size="18" aria-hidden="true" /></NuxtLink>
            </div>
          </div>
        </section>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.detail-page { --detail-ink: var(--ink-2); --detail-line: #d4e3dd; color: var(--detail-ink); background: var(--paper); }
.detail-wrap { width: min(100% - 2 * var(--gutter), 1280px); margin-inline: auto; }
.detail-hero { display: flex; min-height: min(82svh, 800px); border-bottom: 1px solid #dce6e0; background: #fbfcfa; color: var(--detail-ink); }
.detail-hero__layout { display: grid; min-height: min(82svh, 800px); padding-block: clamp(10rem, 19vh, 13rem) clamp(5rem, 9vh, 7rem); grid-template-columns: minmax(160px, .23fr) minmax(0, 1fr); gap: clamp(3rem, 8vw, 9rem); align-items: start; }
.detail-hero__rail { padding-top: 1.2rem; border-top: 2px solid #157d54; }
.detail-hero__category { color: #13724e; font-size: .83rem; font-weight: 600; }
.detail-hero__subject { margin-top: .65rem; color: var(--ink); font-size: clamp(1.15rem, 1.5vw, 1.5rem); font-weight: 600; letter-spacing: -.025em; }
.detail-hero__availability { display: grid; gap: .35rem; margin-top: clamp(3rem, 8vh, 6rem); padding-top: 1rem; border-top: 1px solid #dce6e0; }
.detail-hero__availability span { color: #667a70; font-size: .76rem; }
.detail-hero__availability strong { color: #276b4c; font-size: .84rem; font-weight: 600; line-height: 1.45; }
.detail-hero__content { min-width: 0; }
.detail-hero h1 { max-width: 1000px; color: var(--ink); font-size: clamp(3.5rem, 5.4vw, 6.2rem); font-weight: 700; line-height: 1.03; letter-spacing: -.05em; text-wrap: balance; }
.detail-lead { max-width: 45rem; margin-top: clamp(2rem, 5vh, 3.5rem); padding-top: 1.5rem; border-top: 1px solid #cbdcd2; color: #496057; font-size: clamp(1rem, 1.18vw, 1.18rem); line-height: 1.7; }
.detail-hero__actions { display: flex; margin-top: 2rem; flex-wrap: wrap; align-items: center; gap: 1.5rem; }

.detail-editorial {
  --page-type-heading: clamp(2rem, 3.65vw, 3.35rem);
  --page-type-body: 1.0625rem;
  --page-type-sm: 0.875rem;
}

.detail-story, .detail-focus, .detail-next { padding-block: clamp(5rem, 9vw, 8.5rem); }
.detail-story__grid, .detail-focus__grid { display: grid; grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr); gap: clamp(2.5rem, 6vw, 6rem); align-items: start; }
.detail-story h2, .detail-focus h2, .detail-next h2 { color: var(--ink); font-size: var(--page-type-heading); font-weight: 600; line-height: 1.05; letter-spacing: -.035em; text-wrap: balance; }
.detail-story__intro > p:nth-of-type(1), .detail-focus__copy { max-width: 46ch; margin-top: 1.35rem; color: var(--muted); font-size: var(--page-type-body); line-height: 1.62; }
.detail-story__status { margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--line); color: #067e51; font-size: var(--page-type-sm); font-weight: 600; }

.detail-steps { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.detail-steps li { display: grid; grid-template-columns: 2.75rem minmax(0, 1fr); gap: 1rem; padding: 1.6rem 0; border-bottom: 1px solid var(--line); }
.detail-steps li > span { padding-top: .15rem; color: #067e51; font-size: var(--page-type-sm); font-weight: 600; font-variant-numeric: tabular-nums; }
.detail-steps h3 { color: var(--ink); font-size: var(--page-type-body); font-weight: 600; letter-spacing: -.015em; }
.detail-steps p { max-width: 46ch; margin-top: .45rem; color: var(--muted); font-size: var(--page-type-body); line-height: 1.62; }

.detail-focus { background: var(--warm-white); border-block: 1px solid var(--line); }
.detail-focus__panel { padding-top: .25rem; }
.detail-focus__panel ul { display: grid; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.detail-focus__panel li { display: flex; align-items: flex-start; gap: .8rem; padding: 1.15rem 0; border-bottom: 1px solid var(--line); color: var(--ink); font-size: var(--page-type-body); font-weight: 500; line-height: 1.55; }
.detail-focus__panel li svg { flex: 0 0 auto; margin-top: .22rem; color: #067e51; }
.detail-focus__panel > p { margin-top: 1.5rem; color: var(--muted); font-size: var(--page-type-sm); line-height: 1.62; }

.detail-next { background: var(--paper); }
.detail-next__heading { display: flex; align-items: end; justify-content: space-between; gap: 2rem; }
.detail-next__heading > a { display: inline-flex; min-height: 44px; align-items: center; gap: .5rem; color: #067e51; font-size: var(--page-type-sm); font-weight: 600; text-decoration: none; transition: color .2s ease; }
.detail-next__heading > a:hover { color: #066a46; text-decoration: underline; text-underline-offset: 4px; }
.detail-next__links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 clamp(2rem, 4vw, 3.5rem); margin-top: clamp(2rem, 4vw, 3rem); border-top: 1px solid var(--line); }
.detail-next__links a { display: flex; min-height: 4.5rem; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.25rem 0; border-bottom: 1px solid var(--line); color: var(--ink); font-size: var(--page-type-body); font-weight: 600; text-decoration: none; transition: color .2s ease, border-color .2s ease; }
.detail-next__links a:hover { color: #067e51; border-bottom-color: #067e51; }
.detail-next__links svg { flex: 0 0 auto; color: #067e51; transition: transform .2s ease; }
.detail-next__links a:hover svg { transform: translateX(3px); }

@media (max-width: 900px) {
  .detail-hero__layout { grid-template-columns: minmax(130px, .22fr) minmax(0, 1fr); gap: 2.5rem; }
  .detail-hero h1 { font-size: clamp(3.2rem, 6vw, 5rem); }
  .detail-story__grid, .detail-focus__grid { grid-template-columns: 1fr; gap: 2.5rem; }
}
@media (max-width: 600px) {
  .detail-hero, .detail-hero__layout { min-height: 0; }
  .detail-hero__layout { padding-block: 8.5rem 4.5rem; grid-template-columns: 1fr; gap: 3rem; }
  .detail-hero__rail { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: .35rem 1rem; }
  .detail-hero__category { grid-column: 1 / -1; }
  .detail-hero__subject { margin-top: 0; }
  .detail-hero__availability { margin-top: 0; padding-top: 0; border-top: 0; text-align: right; }
  .detail-hero h1 { font-size: clamp(3rem, 11.5vw, 4.5rem); }
  .detail-hero__actions { align-items: flex-start; flex-direction: column; }
  .detail-lead { font-size: 1rem; }
  .detail-next__heading { align-items: flex-start; flex-direction: column; gap: 1rem; }
  .detail-next__links { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .detail-next__links a, .detail-next__links svg { transition: none; }
  .detail-next__links a:hover svg { transform: none; }
}
</style>
