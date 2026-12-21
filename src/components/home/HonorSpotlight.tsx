import { Award, CheckCircle2, Expand } from 'lucide-react'
import { Link } from 'react-router-dom'

import { honorCertificate } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'
import { assetUrl } from '../../lib/assets'

export function HonorSpotlight() {
  const { openHonorLightbox } = useSiteUi()

  return (
    <section className="editorial-frame border-t border-white/[0.08] py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.44fr_0.56fr] lg:items-center lg:gap-14">
        {/* Museum-lit Certificate Original Frame */}
        <div data-reveal className="mx-auto w-full max-w-[380px] lg:mx-0">
          <button
            type="button"
            onClick={openHonorLightbox}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#D4A46A]/35 bg-[#12161E] p-3.5 text-left shadow-[0_36px_80px_-20px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-[#D4A46A]/75"
          >
            <div className="overflow-hidden rounded-lg bg-white">
              <img
                src={assetUrl(honorCertificate.imageSrc)}
                alt={`${honorCertificate.issuer} ${honorCertificate.title}`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-[#96A0B2]">
              <span>官方红章原件 · 高清核验</span>
              <span className="inline-flex items-center gap-1 text-[#D4A46A]">
                <Expand className="h-3.5 w-3.5" />
                点击 1:1 放大
              </span>
            </div>
          </button>
        </div>

        {/* Official Citation & Engineering Proof */}
        <div data-reveal>
          <p className="eyebrow-mono">CHAPTER 04 · OFFICIAL RECOGNITION</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-3xl font-semibold text-[#F2F0EB] md:text-5xl">
              {honorCertificate.title}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A46A]/40 bg-[#D4A46A]/10 px-3 py-1 font-mono text-[11px] text-[#E7BE8A]">
              <Award className="h-3.5 w-3.5" />
              {honorCertificate.date}
            </span>
          </div>

          <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#96A0B2]">
            颁发单位：{honorCertificate.issuer}
          </p>

          <blockquote className="mt-7 border-l-2 border-[#D4A46A] bg-white/[0.02] py-4 pl-5 pr-4 font-serif text-base leading-8 text-[#F2F0EB] md:text-lg">
            “{honorCertificate.quote}”
          </blockquote>

          <div className="mt-7 space-y-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#687385]">
              CORRESPONDING PRODUCTION CONTRIBUTIONS
            </p>
            {honorCertificate.verifiedPoints.map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm leading-6 text-[#C5CCD8]">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#D4A46A]" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects/keliang-shop"
              className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#11151C] px-5 py-2.5 text-xs font-medium text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/65 hover:text-[#E7BE8A]"
            >
              查看对应项目「氪量电商」复盘 →
            </Link>
            <button
              type="button"
              onClick={openHonorLightbox}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A46A]/35 px-4 py-2.5 text-xs text-[#E7BE8A] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/10"
            >
              <Expand className="h-3.5 w-3.5" />
              <span>查看高清证书原件</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
