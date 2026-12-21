import { ArrowUpRight, Copy, Mail, Sparkles, Target } from 'lucide-react'

import { contactLinks, liveShowcaseLinks, profile } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'

export default function ContactPage() {
  const { copyText, openAi } = useSiteUi()

  return (
    <div className="editorial-frame py-14 md:py-20">
      <section className="grid gap-8 border-b border-white/[0.08] pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <p className="eyebrow-mono">CONTACT · GUANGZHOU / SHENZHEN</p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#F2F0EB] md:text-6xl">
            开启一次直接、高效的工程对话。
          </h1>
        </div>
        <p className="text-sm leading-8 text-[#96A0B2] md:text-base">
          目前开放 <strong className="text-[#F2F0EB]">{profile.location}</strong> 区域的{' '}
          {profile.targetRoles.join(' / ')} 机会。欢迎直接复制邮箱或微信联系，也欢迎先用 AI 面试官助手完成初步技术摸底。
        </p>
      </section>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Direct Channels */}
        <div className="space-y-4">
          {contactLinks.map((item) => (
            <div
              key={item.id}
              className="hairline-box group flex flex-col justify-between gap-5 rounded-2xl p-6 transition-colors hover:border-[#D4A46A]/45 sm:flex-row sm:items-center"
            >
              <div>
                <p className="eyebrow-mono">{item.enLabel}</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#F2F0EB] md:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs text-[#96A0B2]">{item.hint}</p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                {item.copyable && (
                  <button
                    type="button"
                    onClick={() => copyText(item.value, item.label)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D4A46A] px-4 py-2 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>一键复制</span>
                  </button>
                )}

                {item.href && (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/14 px-4 py-2 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/65"
                  >
                    {item.href.startsWith('mailto:') ? (
                      <>
                        <Mail className="h-3.5 w-3.5 text-[#D4A46A]" />
                        <span>发邮件</span>
                      </>
                    ) : (
                      <>
                        <span>打开主页</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#D4A46A]" />
                      </>
                    )}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Side Panel: Live Demos + AI Diagnostic */}
        <div className="space-y-6">
          <div className="hairline-box rounded-2xl p-6">
            <p className="eyebrow-mono mb-3">PRE-INTERVIEW AI ASSISTANT</p>
            <h2 className="font-serif text-xl font-semibold text-[#F2F0EB]">
              约面之前，先让 AI 帮你完成初筛
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#96A0B2]">
              直接粘贴岗位描述即可获取多维匹配度与真实项目佐证，或向 AI 工程分身追问具体架构细节。
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openAi({ tab: 'jd' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F2F0EB] px-4 py-2 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#D4A46A]"
              >
                <Target className="h-3.5 w-3.5" />
                <span>打开 JD 匹配器</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openAi({
                    tab: 'chat',
                    prompt: '作为技术面试官，可以深挖哪 3 个硬核问题？',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A46A]/40 px-4 py-2 text-xs text-[#E7BE8A] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/10"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>获取面试追问清单</span>
              </button>
            </div>
          </div>

          <div className="hairline-box rounded-2xl p-6">
            <p className="eyebrow-mono mb-3">LIVE PUBLIC VERIFICATION</p>
            <div className="grid gap-2.5">
              {liveShowcaseLinks.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0E14] px-3.5 py-2.5 text-xs text-[#C5CCD8] transition-colors hover:border-[#D4A46A]/50 hover:text-[#F2F0EB]"
                >
                  <span className="flex items-center gap-2">
                    <span className="live-dot" />
                    <span>{demo.label}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#687385] group-hover:text-[#D4A46A]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
