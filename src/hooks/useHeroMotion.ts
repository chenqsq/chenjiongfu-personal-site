import { useEffect, type RefObject } from 'react'

import { gsap } from '../lib/gsap'

export function useHeroMotion(rootRef: RefObject<HTMLElement | null>, reducedMotion: boolean) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      })

      tl.from('[data-hero-wash]', {
        opacity: 0,
        scale: 1.04,
        duration: 0.72,
      })
        .from(
          '[data-hero-curtain]',
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.72,
            stagger: 0.09,
          },
          '-=0.52',
        )
        .from(
          '[data-hero-fade]',
          {
            y: 16,
            opacity: 0,
            duration: 0.52,
            stagger: 0.045,
          },
          '-=0.52',
        )
        .from(
          '[data-hero-metric]',
          {
            y: 14,
            opacity: 0,
            duration: 0.48,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          '-=0.58',
        )

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (pointer: fine)', () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-parallax-depth]')
        const setters = layers.map((el) => ({
          depth: Number(el.dataset.parallaxDepth || 12),
          xTo: gsap.quickTo(el, 'x', { duration: 0.85, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.85, ease: 'power3.out' }),
        }))

        const handlePointerMove = (event: PointerEvent) => {
          const rect = root.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return
          const nx = (event.clientX - rect.left) / rect.width - 0.5
          const ny = (event.clientY - rect.top) / rect.height - 0.5

          for (const item of setters) {
            item.xTo(nx * item.depth * -1)
            item.yTo(ny * item.depth * -0.75)
          }
        }

        const handlePointerLeave = () => {
          for (const item of setters) {
            item.xTo(0)
            item.yTo(0)
          }
        }

        root.addEventListener('pointermove', handlePointerMove, { passive: true })
        root.addEventListener('pointerleave', handlePointerLeave)

        gsap.to('[data-hero-grid]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        return () => {
          root.removeEventListener('pointermove', handlePointerMove)
          root.removeEventListener('pointerleave', handlePointerLeave)
        }
      })
    }, root)

    return () => {
      ctx.revert()
    }
  }, [rootRef, reducedMotion])
}
