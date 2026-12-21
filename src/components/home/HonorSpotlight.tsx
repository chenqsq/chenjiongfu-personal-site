import { CheckCircle2, Expand, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

import { honorCertificate, profile } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'
import { assetUrl } from '../../lib/assets'

export function HonorSpotlight() {
  const { openHonorLightbox } = useSiteUi()

  return (
    <section className="page-container border-t border-[var(--border-default)] py-16 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:items-center">
        {/* Clean Framed Studio-Scanned Certificate */}
        <div className="mx-auto w-full max-w-[330px] lg:mx-0">
          <button
            type="button"
            onClick={openHonorLightbox}
            className="surface-card group block w-full cursor-zoom-in overflow-hidden rounded-xl p-3 text-left shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="overflow-hidden rounded-lg border border-[var(--border-default)] bg-white">
              <img
                src={assetUrl(honorCertificate.imageSrc)}
                alt={`${honorCertificate.issuer} ${honorCertificate.title}`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1 text-xs text-[var(--text-secondary)]">
              <span>{honorCertificate.date} 颁发</span>
              <span className="inline-flex items-center gap-1 font-medium text-[var(--accent)]">
                <Expand className="h-3.5 w-3.5" />
                点击看原件
              </span>
            </div>
          </button>
        </div>

        {/* Official Quote + Education */}
        <div>
          <span className="text-xs font-medium text-[var(--accent)]">实习表彰与教育背景</span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
            {honorCertificate.issuer} · {honorCertificate.title}
          </h2>

          <blockquote className="mt-4 border-l-2 border-[var(--accent)] bg-[var(--bg-subtle)] py-3.5 pl-4 pr-4 text-sm leading-7 text-[var(--text-primary)]">
            “{honorCertificate.quote}”
          </blockquote>

          <ul className="mt-5 space-y-2.5">
            {honorCertificate.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {profile.education.school}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {profile.education.major} · {profile.education.degree} · {profile.education.period}
                </p>
              </div>
            </div>
            <Link
              to="/resume"
              className="shrink-0 text-xs font-medium text-[var(--accent)] hover:underline"
            >
              查看完整简历与打印 PDF →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
