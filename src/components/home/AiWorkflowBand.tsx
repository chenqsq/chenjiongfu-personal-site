import { Sparkles, Target } from 'lucide-react'

import { aiWorkflowPillars } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'

export function AiWorkflowBand() {
  const { openAi } = useSiteUi()

  return (
    <section className="editorial-frame border-t border-white/[0.08] py-20 md:py-28">
      <div
        data-reveal
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div className="max-w-[44rem]">
          <p className="eyebrow-mono">CHAPTER 03 · AI-NATIVE DELIVERY METHODOLOGY</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F2F0EB] md:text-5xl">
            把 AI 工程化为可控的生产线，而非随手补全。
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#96A0B2] md:text-base">
            这套工作流直接运行在我的 5 子仓商业全栈项目中：用领域 Skills 约束上下文、用自动化门禁阻断回归、用真实双端截图与写操作闭环兜底最终质量。
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openAi({ tab: 'jd' })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4A46A] px-5 py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
          >
            <Target className="h-3.5 w-3.5" />
            <span>立即测试 JD 匹配度</span>
          </button>
          <button
            type="button"
            onClick={() =>
              openAi({
                tab: 'chat',
                prompt: '他是如何把 AI Agent 落地到真实工程团队的？',
              })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 px-5 py-2.5 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/60"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A46A]" />
            <span>听 AI 拆解细节</span>
          </button>
        </div>
      </div>

      {/* Hairline Editorial 4-Stage Pipeline */}
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
        {aiWorkflowPillars.map((step) => (
          <article
            key={step.index}
            data-reveal
            className="flex flex-col justify-between bg-[#0C1017] p-6 transition-colors duration-300 hover:bg-[#10151E]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#D4A46A]">{step.index}</span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#687385]">
                  {step.enTitle}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-[#F2F0EB]">{step.title}</h3>
              <p className="mt-3 text-xs leading-6 text-[#96A0B2]">{step.summary}</p>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/[0.07] pt-4 font-mono text-[11px]">
              <p className="text-[#E7BE8A]">{step.concreteArtifact}</p>
              <p className="text-[#687385]">{step.metrics}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
