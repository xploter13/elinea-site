<script setup lang="ts">
import heroUrl from '~/assets/images/elinea-hero-documental.webp'
import { ArrowDown, ArrowRight } from '@lucide/vue'
import { MarketingButton } from '@elinea/ui/marketing'

const heroRoot = ref<HTMLElement | null>(null)
const typedLineWrap = ref<HTMLElement | null>(null)
const typedWord = ref('negócios reais.')
const phrases = ['negócios reais.', 'lojas de verdade.', 'novos caminhos.']

let destroyMotion: (() => void) | undefined
let typewriterTimer: ReturnType<typeof setTimeout> | undefined
let typewriterObserver: IntersectionObserver | undefined
let heroInView = false
let pageHidden = false

const canType = () => heroInView && !pageHidden

function fitTypedLine() {
  const wrap = typedLineWrap.value
  const title = wrap?.parentElement
  if (!wrap || !title) return

  title.style.fontSize = ''
  const style = getComputedStyle(title)
  const baseSize = parseFloat(style.fontSize)
  const longest = phrases.reduce((current, phrase) => phrase.length > current.length ? phrase : current)
  const probe = document.createElement('span')
  probe.style.cssText = 'position:absolute; visibility:hidden; white-space:nowrap; left:-9999px; top:0;'
  probe.style.fontFamily = style.fontFamily
  probe.style.fontWeight = style.fontWeight
  probe.style.fontSize = style.fontSize
  probe.style.letterSpacing = style.letterSpacing
  probe.textContent = longest
  document.body.appendChild(probe)
  const natural = probe.getBoundingClientRect().width + baseSize * .1 + 3
  document.body.removeChild(probe)

  if (natural > wrap.clientWidth) title.style.fontSize = `${baseSize * wrap.clientWidth / natural * .97}px`
}

function typeLoop() {
  let phraseIndex = 0
  let phrase = phrases[0] ?? ''
  let charIndex = phrase.length

  const step = (mode: 'hold' | 'deleting' | 'typing', delay: number) => {
    typewriterTimer = setTimeout(() => {
      if (!canType()) {
        step(mode, 300)
        return
      }

      if (mode === 'hold') {
        step('deleting', 35)
        return
      }

      if (mode === 'deleting') {
        charIndex -= 1
        typedWord.value = phrase.slice(0, charIndex)
        if (charIndex === 0) {
          phraseIndex = (phraseIndex + 1) % phrases.length
          phrase = phrases[phraseIndex] ?? ''
          step('typing', 55)
        } else {
          step('deleting', 35)
        }
        return
      }

      charIndex += 1
      typedWord.value = phrase.slice(0, charIndex)
      step(charIndex === phrase.length ? 'hold' : 'typing', charIndex === phrase.length ? 2000 : 55)
    }, delay)
  }

  step('hold', 2000)
}

onMounted(async () => {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  gsap.registerPlugin(ScrollTrigger)

  await nextTick()
  if (!heroRoot.value) return

  const mm = gsap.matchMedia()
  if ('IntersectionObserver' in window && heroRoot.value) {
    typewriterObserver = new IntersectionObserver(([entry]) => {
      heroInView = Boolean(entry?.isIntersecting)
    })
    typewriterObserver.observe(heroRoot.value)
  } else {
    heroInView = true
  }

  const updatePageVisibility = () => { pageHidden = document.hidden }
  const handleResize = () => fitTypedLine()
  updatePageVisibility()
  document.addEventListener('visibilitychange', updatePageVisibility)
  window.addEventListener('resize', handleResize)
  document.fonts?.addEventListener?.('loadingdone', handleResize)
  document.fonts?.ready?.then(handleResize)

  const context = gsap.context(() => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          fitTypedLine()
          typeLoop()
        },
      })
        .from('[data-header]', { y: -20, opacity: 0, duration: .65 })
        .from('.hero-kicker', { y: 12, opacity: 0, duration: .5 }, '-=.2')
        .from('.hero-line', { yPercent: 115, duration: .9, stagger: .09 }, '-=.25')
        .from('.hero-support, .hero-action', { y: 15, opacity: 0, duration: .55, stagger: .07 }, '-=.45')
        .from('.hero-photo', { opacity: 0, scale: 1.035, duration: 1.25 }, '-=1.15')

      gsap.to('.hero-photo', {
        yPercent: 8,
        scale: 1.1,
        opacity: 0,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: '.hero-home', start: 'top top', end: '72% top', scrub: .8 },
      })
      gsap.to('.hero-copy', {
        yPercent: -32,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-home', start: 'top top', end: '40% top', scrub: .7 },
      })
    })
  }, heroRoot.value)

  destroyMotion = () => {
    document.removeEventListener('visibilitychange', updatePageVisibility)
    window.removeEventListener('resize', handleResize)
    document.fonts?.removeEventListener?.('loadingdone', handleResize)
    typewriterObserver?.disconnect()
    if (typewriterTimer) clearTimeout(typewriterTimer)
    mm.revert()
    context.revert()
  }
})

onBeforeUnmount(() => destroyMotion?.())
</script>

<template>
  <section id="inicio" ref="heroRoot" class="hero-home ecosystem-hero">
    <img class="hero-photo" :src="heroUrl" alt="Comerciante preparando um pedido em sua loja de roupas" fetchpriority="high" width="2400" height="1600">
    <div class="hero-overlay"></div>
    <div class="site-container hero-layout">
      <div class="hero-copy">
        <p class="hero-kicker"><span></span>Um ecossistema para negócios reais</p>
        <h1 class="hero-title">
          <span class="sr-only">Soluções digitais para negócios reais.</span>
          <span aria-hidden="true"><i class="hero-line">Soluções</i></span>
          <span aria-hidden="true"><i class="hero-line">digitais para</i></span>
          <span ref="typedLineWrap" aria-hidden="true"><i class="hero-line hero-line--typed">{{ typedWord }}<span class="hero-cursor"></span></i></span>
        </h1>
        <p class="hero-support">A Elínea reúne produtos e tecnologia para você vender, organizar sua operação e encontrar o próximo caminho de crescimento.</p>
        <div class="hero-actions">
          <MarketingButton class="hero-action" variant="primary" href="#produtos">
            Conhecer as soluções
            <template #icon><ArrowDown :size="17" aria-hidden="true" /></template>
          </MarketingButton>
          <a class="hero-action hero-secondary" href="/e-commerce">
            Começar pelo E-commerce
            <ArrowRight :size="15" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
