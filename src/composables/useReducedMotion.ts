import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useReducedMotion() {
  const prefersReducedMotion = ref(false)
  let mediaQuery: MediaQueryList | null = null

  const syncState = () => {
    prefersReducedMotion.value = mediaQuery?.matches ?? false
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    syncState()
    mediaQuery.addEventListener('change', syncState)
  })

  onBeforeUnmount(() => {
    mediaQuery?.removeEventListener('change', syncState)
  })

  return { prefersReducedMotion }
}
