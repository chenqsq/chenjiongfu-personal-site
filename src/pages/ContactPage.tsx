import { ArrowUpRight, Copy, Mail } from 'lucide-react'

import { contactLinks, liveShowcaseLinks, profile } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'

export default function ContactPage() {
  const { copyText } = useSiteUi()

  return (
    <div className="mx-auto w-full max-w-[820px] px-5 py-12 md:px-8 md:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
        联系我
      </h1>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] md:text-base">
        目前在寻找 <strong className="font-medium text-[var(--text-primary)]">{profile.location}</strong> 的全栈开发或 AI 应用开发机会，欢迎直接通过邮箱或微信联系。
      </p>

      <div className="mt-8 space-y-3">
        {contactLinks.map((item) => (
          <div
            key={item.id}
            className="surface-card flex flex-col justify-between gap-4 rounded-xl p-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-xs font-medium text-[var(--text-muted)]">{item.label}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{item.note}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {item.copyable && (
                <button
                  type="button"
                  onClick={() => copyText(item.value, item.label)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制</span>
                </button>
              )}
              {item.href && (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {item.href.startsWith('mailto:') ? (
                    <>
                      <Mail className="h-3.5 w-3.5" />
                      <span>发邮件</span>
                    </>
                  ) : (
                    <>
                      <span>访问主页</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="mt-12 border-t border-[var(--border-default)] pt-8">
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">
          也可以直接点开体验我的线上项目
        </h2>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {liveShowcaseLinks.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="surface-card flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-2">
                <span className="status-dot" />
                <span>{demo.label}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
