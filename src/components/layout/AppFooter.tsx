import { ArrowUpRight, Copy, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { liveShowcaseLinks, profile } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'

export function AppFooter() {
  const { copyText, openAi } = useSiteUi()

  return (
    <footer className="no-print mt-24 border-t border-white/[0.08] bg-[#07090C] pt-16 pb-12">
      <div className="editorial-frame">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.95fr_0.8fr]">
          <div>
            <p className="eyebrow-mono">OPEN TO OPPORTUNITIES · GUANGZHOU / SHENZHEN</p>
            <h2 className="mt-4 max-w-[18ch] font-serif text-3xl font-semibold leading-snug text-[#F2F0EB] md:text-4xl">
              期待与重视工程质感的团队并肩交付下一代产品。
            </h2>
            <p className="mt-4 max-w-[34rem] text-sm leading-7 text-[#96A0B2]">
              全站基于 React 19 + TypeScript + Tailwind CSS v4 + Motion + GSAP 构建，所有项目截图与公网系统均来自真实可验证工程环境。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openAi({ tab: 'jd' })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4A46A]/45 bg-[#D4A46A]/12 px-4 py-2 text-xs font-medium text-[#F2F0EB] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/20"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4A46A]" />
                粘贴 JD 测匹配度
              </button>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs text-[#96A0B2] transition-colors hover:border-white/25 hover:text-[#F2F0EB]"
              >
                打开可打印 A4 简历
              </Link>
            </div>
          </div>

          <div>
            <p className="eyebrow-mono mb-4">LIVE PUBLIC SYSTEMS</p>
            <ul className="grid gap-2.5">
              {liveShowcaseLinks.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2.5 text-sm text-[#96A0B2] transition-colors hover:text-[#F2F0EB]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="live-dot shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#687385] group-hover:text-[#D4A46A]">
                      {item.envLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow-mono mb-4">DIRECT CHANNELS</p>
            <div className="grid gap-2.5 text-sm">
              <button
                type="button"
                onClick={() => copyText(profile.email, '邮箱')}
                className="group flex cursor-pointer items-center justify-between border-b border-white/[0.06] pb-2.5 text-left text-[#96A0B2] transition-colors hover:text-[#F2F0EB]"
              >
                <span>邮箱</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F2F0EB]">
                  {profile.email}
                  <Copy className="h-3.5 w-3.5 text-[#687385] group-hover:text-[#D4A46A]" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => copyText(profile.wechat, '微信号')}
                className="group flex cursor-pointer items-center justify-between border-b border-white/[0.06] pb-2.5 text-left text-[#96A0B2] transition-colors hover:text-[#F2F0EB]"
              >
                <span>微信</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F2F0EB]">
                  {profile.wechat}
                  <Copy className="h-3.5 w-3.5 text-[#687385] group-hover:text-[#D4A46A]" />
                </span>
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-white/[0.06] pb-2.5 text-[#96A0B2] transition-colors hover:text-[#F2F0EB]"
              >
                <span>GitHub</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#F2F0EB]">
                  @{profile.githubHandle}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#687385] group-hover:text-[#D4A46A]" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#687385] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026–2027 {profile.name} ({profile.enName}) · {profile.education.school}
          </span>
          <span>DEPLOYED ON GITHUB PAGES · REACT 19 + MOTION + GSAP</span>
        </div>
      </div>
    </footer>
  )
}
