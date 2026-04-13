import { nextTick, onBeforeUnmount, onMounted, type Ref } from 'vue'

import { gsap } from '../lib/gsap'

export function useHeroMotion(root: Ref<HTMLElement | null>, reducedMotion: Ref<boolean>) {
  let ctx: gsap.Context | null = null

  onMounted(async () => {
    await nextTick()

    if (!root.value || reducedMotion.value) {
      return
    }

    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 0.9,
          ease: 'power3.out',
        },
      })

      tl.from('[data-hero-wash]', {
        scale: 1.08,
        opacity: 0,
      })
        .from(
          '[data-hero-line]',
          {
            opacity: 0,
            yPercent: 120,
            stagger: 0.12,
          },
          '-=0.55',
        )
        .from(
          '[data-hero-copy]',
          {
            opacity: 0,
            y: 32,
            stagger: 0.1,
          },
          '-=0.65',
        )
        .from(
          '[data-hero-orbit]',
          {
            opacity: 0,
            scale: 0.76,
            rotate: -8,
            stagger: 0.08,
          },
          '-=0.72',
        )

      gsap.to('[data-hero-orbit="slow"]', {
        yPercent: -8,
        repeat: -1,
        yoyo: true,
        duration: 4.6,
        ease: 'sine.inOut',
      })

      gsap.to('[data-hero-orbit="fast"]', {
        yPercent: 10,
        repeat: -1,
        yoyo: true,
        duration: 3.1,
        ease: 'sine.inOut',
      })
    }, root)
  })

  onBeforeUnmount(() => {
    ctx?.revert()
  })
}
