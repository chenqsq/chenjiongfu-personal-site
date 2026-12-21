import { aiPractices } from '../../content/site'

export function AiEngineeringSection() {
  return (
    <section className="page-container border-t border-[var(--border-default)] py-16 md:py-20">
      <div className="max-w-[680px]">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
          如何把 AI 真正用到日常研发中
        </h2>
        <p className="mt-2.5 text-sm leading-7 text-[var(--text-secondary)]">
          不只是用 AI 补全几行代码，而是在荔泉鲜生和氪量电商的多仓开发里，建立了一套防止 AI 失控、保证上线质量的工程习惯。
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {aiPractices.map((item, idx) => (
          <article key={item.title} className="surface-card flex flex-col justify-between rounded-xl p-6">
            <div>
              <span className="font-mono text-xs font-medium text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="mt-2.5 text-base font-semibold leading-snug text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-3 text-xs leading-6 text-[var(--text-muted)]">
                <strong className="font-medium text-[var(--text-secondary)]">解决的问题：</strong>
                {item.whatItSolves}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.howIDoIt}
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--border-default)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
              落地产物：{item.artifact}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
