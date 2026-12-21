import { useEffect, type RefObject } from 'react'

import { gsap, ScrollTrigger } from '../lib/gsap'

export function useScrollChoreography(rootRef: RefObject<HTMLElement | null>, reducedMotion: boolean) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion) return

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      if (elements.length === 0) return

      gsap.set(elements, { opacity: 0, y: 26 })

      ScrollTrigger.batch(elements, {
        start: 'top 87%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          })
        },
      })
    }, root)

    return () => {
      ctx.revert()
    }
  }, [rootRef, reducedMotion])
}
