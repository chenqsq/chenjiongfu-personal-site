import { Expand, Lock } from 'lucide-react'

import { assetUrl } from '../../lib/assets'

type DeviceFrameProps = {
  src: string
  alt: string
  device: 'desktop' | 'mobile'
  framed?: boolean
  domain?: string
  priority?: boolean
  onInspect?: () => void
  className?: string
}

export function DeviceFrame({
  src,
  alt,
  device,
  framed = false,
  domain,
  priority = false,
  onInspect,
  className = '',
}: DeviceFrameProps) {
  const resolved = assetUrl(src)

  if (device === 'mobile') {
    if (framed) {
      return (
        <div
          onClick={onInspect}
          role={onInspect ? 'button' : undefined}
          tabIndex={onInspect ? 0 : undefined}
          onKeyDown={(e) => {
            if (onInspect && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault()
              onInspect()
            }
          }}
          className={`group relative mx-auto select-none ${onInspect ? 'cursor-zoom-in' : ''} ${className}`}
        >
          <img
            src={resolved}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="block h-auto w-full drop-shadow-[0_28px_52px_rgba(0,0,0,0.72)] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
          {onInspect && (
            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090B0E]/82 px-2.5 py-1 font-mono text-[10px] text-[#F2F0EB] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-3 w-3 text-[#D4A46A]" />
              高清查看
            </span>
          )}
        </div>
      )
    }

    return (
      <div
        onClick={onInspect}
        role={onInspect ? 'button' : undefined}
        tabIndex={onInspect ? 0 : undefined}
        onKeyDown={(e) => {
          if (onInspect && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            onInspect()
          }
        }}
        className={`device-mobile-frame group relative mx-auto ${onInspect ? 'cursor-zoom-in' : ''} ${className}`}
      >
        <div className="pointer-events-none absolute left-1/2 top-[15px] z-10 h-[14px] w-[62px] -translate-x-1/2 rounded-full bg-[#090B0E]/90 ring-1 ring-white/10" />
        <div className="device-mobile-screen">
          <img
            src={resolved}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </div>
        {onInspect && (
          <span className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090B0E]/85 px-2.5 py-1 font-mono text-[10px] text-[#F2F0EB] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3 w-3 text-[#D4A46A]" />
            高清查看
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      onClick={onInspect}
      role={onInspect ? 'button' : undefined}
      tabIndex={onInspect ? 0 : undefined}
      onKeyDown={(e) => {
        if (onInspect && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onInspect()
        }
      }}
      className={`device-desktop-frame group ${onInspect ? 'cursor-zoom-in' : ''} ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141922] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/14" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        {domain && (
          <div className="flex max-w-[68%] items-center gap-1.5 truncate rounded-md border border-white/[0.06] bg-[#0B0E14]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#96A0B2]">
            <Lock className="h-2.5 w-2.5 shrink-0 text-[#34D399]" />
            <span className="truncate">{domain}</span>
          </div>
        )}
        <div className="flex items-center gap-1 font-mono text-[10px] text-[#687385] transition-colors group-hover:text-[#D4A46A]">
          <Expand className="h-3 w-3" />
          <span className="hidden sm:inline">2x HD</span>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[#0D1117]">
        <img
          src={resolved}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.012]"
        />
      </div>
    </div>
  )
}
