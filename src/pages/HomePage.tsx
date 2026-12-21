import { ArrowRight, FileText, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

import { AiWorkflowBand } from '../components/home/AiWorkflowBand'
import { CapabilityLens } from '../components/home/CapabilityLens'
import { HeroStage } from '../components/home/HeroStage'
import { HonorSpotlight } from '../components/home/HonorSpotlight'
import { ShowcaseReel } from '../components/home/ShowcaseReel'
import { useSiteUi } from '../context/SiteUiContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollChoreography } from '../hooks/useScrollChoreography'

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()
  const { openAi } = useSiteUi()

  useScrollChoreography(rootRef, reducedMotion)

  return (
    <div ref={rootRef}>
      <HeroStage />
      <ShowcaseReel />
      <CapabilityLens />
      <AiWorkflowBand />
      <HonorSpotlight />

      {/* Final Conversion Band */}
      <section className="editorial-frame border-t border-white/[0.08] pt-20">
        <div
          data-reveal
          className="hairline-box flex flex-col justify-between gap-8 rounded-2xl p-8 md:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-[38rem]">
            <p className="eyebrow-mono">NEXT STEP · 3-MINUTE RECRUITER FAST TRACK</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#F2F0EB] md:text-4xl">
              想在 30 秒内核对岗位契合度，或直接导出简历发给技术面试官？
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#96A0B2]">
              你可以直接唤起站内 AI 匹配诊断台粘贴贵司 JD，也可以打开结构化简历页一键打印 / 导出白底 A4 纸本 PDF。
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openAi({ tab: 'jd' })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4A46A] px-6 py-3 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI 岗位匹配分析</span>
            </button>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#11151C] px-6 py-3 text-xs font-medium text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/65"
            >
              <FileText className="h-3.5 w-3.5 text-[#D4A46A]" />
              <span>查看可打印简历</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
