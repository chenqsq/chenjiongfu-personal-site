import {
  ArrowUpRight,
  Award,
  Copy,
  Expand,
  GraduationCap,
  Printer,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  experiences,
  honorCertificate,
  profile,
  projects,
  skillGroups,
} from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { assetUrl } from '../lib/assets'

export default function ResumePage() {
  const { copyText, openAi, openHonorLightbox } = useSiteUi()

  return (
    <div className="editorial-frame py-12 md:py-18">
      {/* Top Action Bar (hidden when printing A4 PDF) */}
      <div className="no-print mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center">
        <div>
          <p className="eyebrow-mono">CURRICULUM VITAE · 3-MINUTE RECRUITER SCREENING</p>
          <p className="mt-1 text-xs text-[#96A0B2]">
            支持一键打印或另存为白底瑞士纸本 A4 PDF，或直接通过 AI 匹配贵司岗位 JD。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4A46A] px-5 py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>打印 / 导出 A4 PDF</span>
          </button>

          <button
            type="button"
            onClick={() => openAi({ tab: 'jd' })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A46A]/40 bg-[#D4A46A]/[0.08] px-4 py-2.5 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A46A]" />
            <span>AI 岗位匹配</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(profile.email, '邮箱')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2.5 text-xs text-[#C5CCD8] transition-colors hover:border-white/25 hover:text-[#F2F0EB]"
          >
            <Copy className="h-3.5 w-3.5 text-[#96A0B2]" />
            <span>复制邮箱</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(profile.wechat, '微信号')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2.5 text-xs text-[#C5CCD8] transition-colors hover:border-white/25 hover:text-[#F2F0EB]"
          >
            <Copy className="h-3.5 w-3.5 text-[#96A0B2]" />
            <span>复制微信</span>
          </button>
        </div>
      </div>

      {/* Main Structured Resume Sheet */}
      <div className="print-surface hairline-box rounded-2xl p-6 md:p-10 lg:p-12">
        {/* Resume Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-white/[0.1] pb-8 md:flex-row md:items-end print:border-gray-300">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="font-serif text-4xl font-bold text-[#F2F0EB] print:text-black md:text-5xl">
                {profile.name}
              </h1>
              <span className="print-accent font-mono text-xs tracking-[0.2em] text-[#D4A46A]">
                {profile.title}
              </span>
            </div>
            <p className="print-muted mt-3 max-w-[42rem] text-sm leading-7 text-[#C5CCD8]">
              {profile.summary}
            </p>
          </div>

          <div className="grid shrink-0 gap-1.5 font-mono text-xs text-[#C5CCD8] print:text-gray-800 md:text-right">
            <p>
              <span className="print-muted text-[#687385]">意向城市：</span>
              {profile.location}
            </p>
            <p>
              <span className="print-muted text-[#687385]">目标岗位：</span>
              AI 应用全栈 / 全栈开发 / 前端开发
            </p>
            <p>
              <span className="print-muted text-[#687385]">电子邮箱：</span>
              {profile.email}
            </p>
            <p>
              <span className="print-muted text-[#687385]">微信号码：</span>
              {profile.wechat}
            </p>
            <p>
              <span className="print-muted text-[#687385]">GitHub：</span>
              github.com/{profile.githubHandle}
            </p>
          </div>
        </header>

        {/* Body Grid */}
        <div className="mt-9 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Left Main Column: Experience + Projects */}
          <div className="space-y-10">
            {/* Experience */}
            <section>
              <h2 className="print-accent eyebrow-mono mb-5">01 · EXPERIENCE & INTERNSHIP</h2>
              <div className="space-y-7">
                {experiences.map((exp) => (
                  <article
                    key={exp.title}
                    className="print-break-avoid border-l-2 border-[#D4A46A]/45 pl-5 print:border-amber-700/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-[#F2F0EB] print:text-black">
                        {exp.company}
                      </h3>
                      <span className="print-muted font-mono text-xs text-[#96A0B2]">
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="print-accent text-xs font-medium text-[#D4A46A]">{exp.title}</p>
                      {exp.honorBadge && (
                        <button
                          type="button"
                          onClick={openHonorLightbox}
                          className="no-print inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4A46A]/40 bg-[#D4A46A]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#E7BE8A] hover:border-[#D4A46A]"
                        >
                          <Award className="h-3 w-3" />
                          {exp.honorBadge} · 查原件
                        </button>
                      )}
                    </div>
                    <p className="print-muted mt-2.5 text-xs leading-6 text-[#96A0B2]">
                      {exp.summary}
                    </p>
                    <ul className="mt-3 space-y-2 text-xs leading-6 text-[#D8DDE6] print:text-gray-800">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="print-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A46A]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Core Projects */}
            <section>
              <h2 className="print-accent eyebrow-mono mb-5">02 · SELECTED FULL-STACK & AI PROJECTS</h2>
              <div className="space-y-6">
                {projects.slice(0, 3).map((project) => (
                  <article
                    key={project.slug}
                    className="print-break-avoid print-surface rounded-xl border border-white/[0.08] bg-[#0B0E14]/70 p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <h3 className="font-serif text-base font-semibold text-[#F2F0EB] print:text-black">
                          {project.name}
                        </h3>
                        <span className="print-accent font-mono text-[11px] text-[#D4A46A]">
                          {project.categoryLabel}
                        </span>
                      </div>
                      <span className="print-muted font-mono text-[11px] text-[#687385]">
                        {project.period}
                      </span>
                    </div>

                    <p className="print-muted mt-1 text-xs text-[#96A0B2]">{project.role}</p>

                    <ul className="mt-3 space-y-1.5 text-xs leading-6 text-[#D8DDE6] print:text-gray-800">
                      {project.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="flex gap-2">
                          <span className="print-accent mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4A46A]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 print:border-gray-200">
                      <p className="print-muted font-mono text-[10.5px] text-[#96A0B2]">
                        栈：{project.stack.slice(0, 7).join(' · ')}
                      </p>
                      <div className="flex flex-wrap gap-3 font-mono text-[11px]">
                        {project.liveDemos.map((demo) => (
                          <a
                            key={demo.url}
                            href={demo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="print-accent inline-flex items-center gap-0.5 text-[#E7BE8A] hover:underline"
                          >
                            <span>{demo.shortLabel}</span>
                            <ArrowUpRight className="no-print h-3 w-3" />
                          </a>
                        ))}
                        <Link
                          to={`/projects/${project.slug}`}
                          className="no-print text-[#96A0B2] hover:text-[#F2F0EB]"
                        >
                          复盘 →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Education + Honor + Skill Matrix */}
          <aside className="space-y-8">
            {/* Education */}
            <section className="print-break-avoid print-surface rounded-xl border border-white/[0.08] bg-[#0B0E14]/70 p-5">
              <div className="flex items-center gap-2">
                <GraduationCap className="print-accent h-4 w-4 text-[#D4A46A]" />
                <h2 className="print-accent eyebrow-mono">EDUCATION</h2>
              </div>
              <p className="mt-3 font-serif text-base font-semibold text-[#F2F0EB] print:text-black">
                {profile.education.school}
              </p>
              <p className="mt-1 text-xs font-medium text-[#D4A46A] print:text-amber-800">
                {profile.education.major} · {profile.education.degree}
              </p>
              <p className="print-muted mt-1 font-mono text-[11px] text-[#96A0B2]">
                {profile.education.period}
              </p>
              <p className="print-muted mt-2.5 text-xs leading-6 text-[#96A0B2]">
                {profile.education.note}
              </p>
            </section>

            {/* Official Honor Certificate Card */}
            <section className="print-break-avoid print-surface rounded-xl border border-[#D4A46A]/30 bg-[#D4A46A]/[0.05] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="print-accent eyebrow-mono">OFFICIAL HONOR</span>
                <span className="print-muted font-mono text-[10px] text-[#96A0B2]">
                  {honorCertificate.date}
                </span>
              </div>
              <h2 className="mt-2 font-serif text-base font-semibold text-[#F2F0EB] print:text-black">
                {honorCertificate.title}
              </h2>
              <p className="print-muted mt-0.5 text-xs text-[#96A0B2]">
                {honorCertificate.issuer}
              </p>
              <p className="print-muted mt-2.5 text-xs leading-6 text-[#C5CCD8]">
                “{honorCertificate.quote}”
              </p>
              <button
                type="button"
                onClick={openHonorLightbox}
                className="no-print group mt-3.5 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-white/12 bg-white p-1.5"
              >
                <img
                  src={assetUrl(honorCertificate.imageSrc)}
                  alt={honorCertificate.title}
                  loading="lazy"
                  className="mx-auto max-h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="mt-1.5 flex items-center justify-center gap-1 pb-0.5 font-mono text-[10px] text-[#11151C]">
                  <Expand className="h-3 w-3" />
                  点击查看高清红章原件
                </span>
              </button>
            </section>

            {/* Skills Matrix */}
            <section className="print-break-avoid space-y-5">
              <h2 className="print-accent eyebrow-mono">03 · SKILL MATRIX</h2>
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="border-b border-white/[0.07] pb-4 print:border-gray-200"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-sm font-semibold text-[#F2F0EB] print:text-black">
                      {group.label}
                    </h3>
                    <span className="print-accent font-mono text-[10px] text-[#D4A46A]">
                      {group.proficiency}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="print-surface rounded border border-white/[0.09] bg-[#11151C] px-2 py-0.5 font-mono text-[10.5px] text-[#C5CCD8] print:text-gray-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}
