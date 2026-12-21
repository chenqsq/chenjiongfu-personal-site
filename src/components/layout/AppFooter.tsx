import { ArrowUpRight, Copy } from 'lucide-react'

import { liveShowcaseLinks, profile } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'

export function AppFooter() {
  const { copyText } = useSiteUi()

  return (
    <footer className="no-print mt-20 border-t border-[var(--border-default)] bg-[var(--bg-surface)] py-10">
      <div className="page-container flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {profile.name} · {profile.role}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            意向城市：{profile.location} · {profile.education.school}（{profile.education.major}）
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => copyText(profile.email, '邮箱')}
              className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--accent)]"
            >
              <span>邮箱：{profile.email}</span>
              <Copy className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => copyText(profile.wechat, '微信号')}
              className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--accent)]"
            >
              <span>微信：{profile.wechat}</span>
              <Copy className="h-3 w-3" />
            </button>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-[var(--accent)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--text-muted)]">公网可体验项目</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {liveShowcaseLinks.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="status-dot" />
                <span>{item.shortLabel}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
