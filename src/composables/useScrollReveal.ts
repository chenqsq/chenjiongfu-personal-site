import { nextTick, onBeforeUnmount, onMounted, type Ref } from 'vue'

import { gsap, ScrollTrigger } from '../lib/gsap'

export function useScrollReveal(root: Ref<HTMLElement | null>, reducedMotion: Ref<boolean>) {
  let ctx: gsap.Context | null = null

  onMounted(async () => {
    await nextTick()

    if (!root.value || reducedMotion.value) {
      return
    }

    ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]')

      targets.forEach((target) => {
        gsap.from(target, {
          opacity: 0,
          y: 36,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: target,
            start: 'top 84%',
            once: true,
          },
        })
      })
    }, root)
  })

  onBeforeUnmount(() => {
    ctx?.revert()
    ScrollTrigger.refresh()
  })
}
