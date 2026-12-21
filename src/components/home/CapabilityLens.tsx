import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { architectureLayers } from '../../content/site'

export function CapabilityLens() {
  const [activeId, setActiveId] = useState(architectureLayers[0].id)
  const active = architectureLayers.find((l) => l.id === activeId) ?? architectureLayers[0]

  return (
    <section className="editorial-frame border-t border-white/[0.08] py-20 md:py-28">
      <div data-reveal className="max-w-[44rem]">
        <p className="eyebrow-mono">CHAPTER 02 · FULL-STACK × AI ARCHITECTURE LENS</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F2F0EB] md:text-5xl">
          五层全栈与 AI 能力交互透视
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#96A0B2] md:text-base">
          每一项技术标签都直接对应真实生产代码仓与工程权衡，点击任意层级查看具体落地证据。
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:items-start">
        <div data-reveal className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {architectureLayers.map((layer) => {
            const selected = layer.id === activeId
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 py-5 pl-4 pr-3 text-left transition-colors ${
                  selected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="layer-active-line"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute bottom-2 left-0 top-2 w-[2px] bg-[#D4A46A]"
                  />
                )}
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs ${selected ? 'text-[#D4A46A]' : 'text-[#687385]'}`}
                  >
                    {layer.index}
                  </span>
                  <div>
                    <h3
                      className={`font-serif text-lg font-semibold transition-colors ${
                        selected ? 'text-[#F2F0EB]' : 'text-[#96A0B2] group-hover:text-[#F2F0EB]'
                      }`}
                    >
                      {layer.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.18em] text-[#687385]">
                      {layer.enLabel}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono text-xs transition-transform ${
                    selected ? 'translate-x-0 text-[#D4A46A]' : '-translate-x-1 text-[#687385]'
                  }`}
                >
                  →
                </span>
              </button>
            )
          })}
        </div>

        <div data-reveal>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="hairline-box rounded-2xl p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <span className="eyebrow-mono">
                  {active.index} · {active.enLabel}
                </span>
                <span className="font-mono text-[11px] text-[#687385]">PRODUCTION VERIFIED</span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F2F0EB]">
                {active.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#C5CCD8]">{active.tagline}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {active.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#D4A46A]/25 bg-[#D4A46A]/[0.06] px-2.5 py-1 font-mono text-[11px] text-[#E7BE8A]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 space-y-4 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#687385]">
                  VERIFIED PROJECT EVIDENCE
                </p>
                {active.evidence.map((ev) => (
                  <Link
                    key={ev.project}
                    to={`/projects/${ev.slug}`}
                    className="group block rounded-xl border border-white/[0.07] bg-[#0B0E14] p-4 transition-colors hover:border-[#D4A46A]/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-sm font-semibold text-[#F2F0EB] group-hover:text-[#E7BE8A]">
                        {ev.project}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#687385] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D4A46A]" />
                    </div>
                    <p className="mt-1.5 text-xs leading-6 text-[#96A0B2]">{ev.detail}</p>
                  </Link>
                ))}
              </div>

              <blockquote className="mt-6 border-l-2 border-[#D4A46A]/65 pl-4 text-xs leading-6 text-[#C5CCD8]">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A46A]">
                  Engineering Rule —{' '}
                </span>
                {active.engineeringPrinciple}
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
