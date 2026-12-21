import { ArrowDown, Copy, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

import { profile, skillCategories } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'

export function HomeIntro() {
  const { copyText } = useSiteUi()

  return (
    <section className="page-container pt-14 pb-16 md:pt-20 md:pb-20">
      {/* Clean Personal Intro */}
      <div className="max-w-[740px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)]">
          <span className="status-dot" />
          <span>求职中 · {profile.location} · 全栈开发 / AI 应用开发</span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
          {profile.name}
          <span className="mt-2 block text-xl font-medium text-[var(--text-secondary)] md:mt-0 md:ml-4 md:inline md:text-2xl">
            {profile.role}
          </span>
        </h1>

        <p className="mt-5 text-[15px] leading-8 text-[var(--text-secondary)] md:text-base">
          {profile.intro}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#featured-projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            <span>看代表项目</span>
            <ArrowDown className="h-4 w-4" />
          </a>

          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
          >
            <FileText className="h-4 w-4 text-[var(--text-secondary)]" />
            <span>阅读完整简历</span>
          </Link>

          <button
            type="button"
            onClick={() => copyText(profile.email, '邮箱')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{profile.email}</span>
          </button>
        </div>
      </div>

      {/* Zero-Tab Upfront Skill Overview */}
      <div className="mt-14 border-t border-[var(--border-default)] pt-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            我的核心技能栈
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            每类技能均可直接对照下方真实上线项目核验
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="surface-card flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{cat.title}</h3>
                <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">{cat.summary}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border-default)] pt-3 text-[11px]">
                {cat.provenIn.map((ref) => (
                  <Link
                    key={ref.label}
                    to={ref.to}
                    className="font-medium text-[var(--accent)] hover:underline"
                  >
                    {ref.label} →
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
