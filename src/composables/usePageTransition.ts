import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import { useRoute } from 'vue-router'

import { gsap } from '../lib/gsap'

export function usePageTransition(root: Ref<HTMLElement | null>, reducedMotion: Ref<boolean>) {
  const route = useRoute()
  let ctx: gsap.Context | null = null

  const run = async () => {
    await nextTick()

    if (!root.value || reducedMotion.value) {
      return
    }

    ctx?.revert()
    ctx = gsap.context(() => {
      gsap.from('[data-page-shell]', {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: 'power2.out',
      })
    }, root)
  }

  onMounted(run)
  watch(() => route.fullPath, run)

  onBeforeUnmount(() => {
    ctx?.revert()
  })
}
