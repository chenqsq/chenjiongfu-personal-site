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
            className="block h-auto w-full drop-shadow-[0_14px_28px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_20px_36px_rgba(0,0,0,0.65)]"
          />
          {onInspect && (
            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
              <Expand className="h-3 w-3 text-[var(--accent)]" />
              查看大图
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
        className={`frame-mobile-bezel group relative mx-auto ${onInspect ? 'cursor-zoom-in' : ''} ${className}`}
      >
        <div className="pointer-events-none absolute left-1/2 top-[13px] z-10 h-[12px] w-[56px] -translate-x-1/2 rounded-full bg-black/85" />
        <div className="frame-mobile-screen">
          <img
            src={resolved}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
        {onInspect && (
          <span className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            <Expand className="h-3 w-3 text-[var(--accent)]" />
            查看大图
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
      className={`frame-desktop group ${onInspect ? 'cursor-zoom-in' : ''} ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[var(--bg-subtle)] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
        </div>
        {domain && (
          <div className="flex max-w-[70%] items-center gap-1.5 truncate rounded bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] ring-1 ring-[var(--border-default)]">
            <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--live)]" />
            <span className="truncate">{domain}</span>
          </div>
        )}
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]">
          <Expand className="h-3 w-3" />
          <span className="hidden sm:inline">放大</span>
        </span>
      </div>

      <div className="overflow-hidden bg-[var(--bg-surface)]">
        <img
          src={resolved}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    </div>
  )
}
