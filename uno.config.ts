import { defineConfig, presetAttributify, presetIcons, presetUno, transformerDirectives } from 'unocss'

export default defineConfig({
  shortcuts: {
    'shell-frame': 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12',
    'eyebrow': 'text-[0.72rem] uppercase tracking-[0.36em] text-[var(--color-accent)]',
    'section-title': 'text-balance font-display text-4xl leading-none md:text-6xl',
  },
  theme: {
    colors: {
      ink: '#0d1117',
      ember: '#f5b56a',
      mist: '#d8d6d2',
      steel: '#60718f',
      panel: '#121923',
      line: 'rgba(255,255,255,0.12)',
    },
    fontFamily: {
      display: 'var(--font-display)',
      body: 'var(--font-body)',
    },
  },
  presets: [presetUno(), presetAttributify(), presetIcons()],
  transformers: [transformerDirectives()],
})
