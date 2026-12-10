import type { Ref } from 'vue'

export function useHomeEditorialMotion(rootRef: Ref<HTMLElement | null>) {
  let cleanup: (() => void) | undefined

  onMounted(async () => {
    const root = rootRef.value
    if (!root) return

    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ])

    if (!rootRef.value) return

    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()

    const context = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-editorial-reveal]').forEach((element) => {
          const delay = Number(element.dataset.editorialDelay || 0)
          gsap.from(element, {
            opacity: 0,
            y: 22,
            duration: 0.7,
            delay,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-editorial-stagger]').forEach((group) => {
          const items = Array.from(group.children) as HTMLElement[]
          if (!items.length) return
          gsap.from(items, {
            opacity: 0,
            y: 18,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-editorial-rule]').forEach((rule) => {
          gsap.from(rule, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-editorial-parallax]').forEach((frame) => {
          const media = frame.querySelector<HTMLElement>('img')
          if (!media) return
          gsap.fromTo(
            media,
            { yPercent: -4, scale: 1.12 },
            {
              yPercent: 4,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-story-progress]').forEach((track) => {
          const container = track.closest<HTMLElement>('[data-story-container]') || track.parentElement
          if (!container) return
          gsap.fromTo(
            track,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top 72%',
                end: 'bottom 68%',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            },
          )
        })
      })
    }, root)

    cleanup = () => {
      mm.revert()
      context.revert()
    }
  })

  onBeforeUnmount(() => {
    cleanup?.()
  })
}
