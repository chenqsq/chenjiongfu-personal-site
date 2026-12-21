import { ArrowUpRight, Award, Copy, Expand, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  experiences,
  honorCertificate,
  liveShowcaseLinks,
  profile,
  skillCategories,
} from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { assetUrl } from '../lib/assets'

export default function ResumePage() {
  const { copyText, openAi, openHonorLightbox } = useSiteUi()

  return (
    <div className="mx-auto w-full max-w-[920px] px-5 py-10 md:px-8 md:py-14">
      {/* Top Toolbar (Hidden when printing A4 PDF) */}
      <div className="no-print mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">在线简历</h1>
          <p className="text-xs text-[var(--text-muted)]">
            支持直接打印或导出为白底 A4 PDF
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>打印 / 导出 PDF</span>
          </button>
          <button
            type="button"
            onClick={() => openAi({ tab: 'jd' })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>岗位要求对照</span>
          </button>
          <button
            type="button"
            onClick={() => copyText(profile.email, '邮箱')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>复制邮箱</span>
          </button>
          <button
            type="button"
            onClick={() => copyText(profile.wechat, '微信号')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>复制微信</span>
          </button>
        </div>
      </div>

      {/* Clean Paper-Style Document Resume (Zero Box-in-Box Clutter) */}
      <article className="surface-card print-clean rounded-2xl p-6 sm:p-10 md:p-12">
        {/* Identity Header */}
        <header className="border-b border-[var(--border-default)] pb-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="mt-1 text-base font-medium text-[var(--accent)]">{profile.role}</p>
            </div>
            <div className="text-sm text-[var(--text-secondary)] sm:text-right">
              <p>意向城市：{profile.location}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {profile.education.school} · {profile.education.major}（{profile.education.degree}）
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <span>邮箱：{profile.email}</span>
            <span>微信：{profile.wechat}</span>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)] hover:underline"
            >
              GitHub：github.com/{profile.githubHandle}
            </a>
            <span>线上作品：chenqsq.github.io/chenjiongfu-personal-site</span>
          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{profile.intro}</p>
        </header>

        {/* Section 1: Skills First (Instant Scannability) */}
        <section className="print-break-avoid border-b border-[var(--border-default)] py-7">
          <h3 className="text-base font-bold text-[var(--text-primary)]">专业技能</h3>
          <div className="mt-4 space-y-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.id}
                className="grid gap-1 text-sm leading-7 sm:grid-cols-[132px_1fr] sm:gap-4"
              >
                <span className="font-semibold text-[var(--text-primary)]">{cat.title}</span>
                <p className="text-[var(--text-secondary)]">
                  <span className="font-mono text-[13px] text-[var(--text-primary)]">
                    {cat.skills.join(' / ')}
                  </span>
                  <span className="ml-2 text-xs text-[var(--text-muted)]">— {cat.summary}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Experience & Core Projects */}
        <section className="border-b border-[var(--border-default)] py-7">
          <h3 className="text-base font-bold text-[var(--text-primary)]">实习与核心项目经历</h3>
          <div className="mt-6 space-y-8">
            {experiences.map((exp) => (
              <div key={exp.company} className="print-break-avoid">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {exp.company}
                    </h4>
                    <span className="text-sm font-medium text-[var(--accent)]">{exp.role}</span>
                    {exp.honorTag && (
                      <button
                        type="button"
                        onClick={openHonorLightbox}
                        className="no-print inline-flex cursor-pointer items-center gap-1 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--accent)] hover:underline"
                      >
                        <Award className="h-3 w-3" />
                        {exp.honorTag}
                      </button>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {exp.period} · {exp.location}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{exp.summary}</p>

                <ul className="mt-3 space-y-2.5 text-sm leading-7 text-[var(--text-secondary)]">
                  {exp.bullets.map((b) => (
                    <li key={b.lead} className="flex gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <div>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          {b.lead}：
                        </strong>
                        <span>{b.detail}</span>
                        <span className="ml-2 inline-flex flex-wrap gap-1 align-baseline">
                          {b.skills.map((sk) => (
                            <span
                              key={sk}
                              className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                            >
                              {sk}
                            </span>
                          ))}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Live Verification Links Strip */}
          <div className="mt-7 rounded-lg bg-[var(--bg-page)] p-4">
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              公网可核验线上系统（点击可直接体验）：
            </p>
            <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
              {liveShowcaseLinks.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="status-dot" />
                    <span className="font-medium text-[var(--text-primary)]">{demo.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-mono text-[11px]">
                    {demo.envLabel}
                    <ArrowUpRight className="no-print h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
            <div className="no-print mt-3 flex gap-4 text-xs">
              <Link to="/projects/keliang-shop" className="font-medium text-[var(--accent)] hover:underline">
                看氪量电商架构与实景图 →
              </Link>
              <Link to="/projects/lqxs-platform" className="font-medium text-[var(--accent)] hover:underline">
                看荔泉鲜生架构与实景图 →
              </Link>
            </div>
          </div>
        </section>

        {/* Section 3: Education & Official Honor */}
        <section className="print-break-avoid grid gap-8 pt-7 md:grid-cols-2">
          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">教育背景</h3>
            <div className="mt-3 space-y-1 text-sm">
              <p className="font-semibold text-[var(--text-primary)]">{profile.education.school}</p>
              <p className="text-[var(--text-secondary)]">
                {profile.education.major} · {profile.education.degree}
              </p>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {profile.education.period}
              </p>
              <p className="pt-1 text-xs leading-6 text-[var(--text-secondary)]">
                {profile.education.note}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">企业表彰</h3>
            <div className="mt-3 flex items-start gap-4">
              <div className="flex-1 text-sm">
                <p className="font-semibold text-[var(--text-primary)]">
                  {honorCertificate.title}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {honorCertificate.issuer} · {honorCertificate.date}
                </p>
                <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">
                  “{honorCertificate.quote}”
                </p>
              </div>
              <button
                type="button"
                onClick={openHonorLightbox}
                className="no-print group w-20 shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-[var(--border-default)] bg-white p-1 shadow-xs"
                title="点击放大查看荣誉证书原件"
              >
                <img
                  src={assetUrl(honorCertificate.imageSrc)}
                  alt={honorCertificate.title}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <span className="mt-1 flex items-center justify-center gap-0.5 text-[10px] text-gray-700">
                  <Expand className="h-2.5 w-2.5" />
                  原件
                </span>
              </button>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}
