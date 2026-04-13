<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

import { profile } from '../content/site'
import { useHeroMotion } from '../composables/useHeroMotion'
import { useReducedMotion } from '../composables/useReducedMotion'

const root = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()

useHeroMotion(root, prefersReducedMotion)
</script>

<template>
  <section ref="root" class="relative min-h-[calc(100svh-96px)] overflow-hidden">
    <div
      data-hero-wash
      class="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(245,181,106,0.18),transparent_36%),radial-gradient(circle_at_82%_24%,rgba(96,113,143,0.24),transparent_28%),linear-gradient(180deg,#090d14_0%,#0d1117_42%,#111827_100%)]"
    />

    <div class="pointer-events-none absolute inset-0 opacity-50">
      <div class="hero-grid absolute inset-x-0 top-[12%] h-[72%]" />
      <div
        data-hero-orbit="slow"
        class="absolute right-[8%] top-[18%] h-44 w-44 rounded-full border border-white/12 bg-white/4 blur-[1px]"
      />
      <div
        data-hero-orbit="fast"
        class="absolute left-[8%] top-[56%] h-30 w-30 rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10"
      />
      <div
        data-hero-orbit="slow"
        class="absolute bottom-[14%] right-[18%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,181,106,0.2),transparent_68%)]"
      />
    </div>

    <div class="shell-frame relative z-10 flex min-h-[calc(100svh-96px)] items-end pb-12 pt-18 md:pb-18">
      <div class="grid w-full gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div class="max-w-[52rem]">
          <p data-hero-copy class="eyebrow mb-6">Portfolio Skeleton · Phase 1</p>
          <p data-hero-copy class="mb-5 text-sm tracking-[0.32em] text-[var(--color-mist)] uppercase">
            {{ profile.title }} · {{ profile.location }}
          </p>

          <div class="overflow-hidden">
            <h1 data-hero-line class="font-display text-[clamp(3rem,10vw,7.4rem)] leading-[0.92] text-white">
              {{ profile.name }}
            </h1>
          </div>
          <div class="overflow-hidden">
            <p data-hero-line class="mt-4 max-w-[16ch] font-display text-[clamp(2rem,6vw,4.2rem)] leading-[0.98] text-[var(--color-mist)]">
              用作品、动效和工程质量讲清楚自己。
            </p>
          </div>

          <p data-hero-copy class="mt-8 max-w-[38rem] text-base leading-8 text-[var(--color-muted)] md:text-lg">
            {{ profile.summary }}
          </p>

          <div data-hero-copy class="mt-10 flex flex-wrap gap-4">
            <a class="hero-button hero-button--primary" href="#featured-projects">
              查看骨架重点
            </a>
            <RouterLink class="hero-button" to="/resume">
              简历页占位
            </RouterLink>
          </div>
        </div>

        <div data-hero-copy class="hero-panel self-end">
          <div>
            <p class="eyebrow">Current Focus</p>
            <ul class="mt-5 grid gap-3 text-sm text-[var(--color-mist)]">
              <li v-for="item in profile.focus" :key="item" class="hero-panel__row">
                <span>{{ item }}</span>
                <span class="text-[var(--color-accent)]">01</span>
              </li>
            </ul>
          </div>

          <div class="mt-10 border-t border-white/10 pt-6">
            <p class="text-xs uppercase tracking-[0.32em] text-[var(--color-muted)]">Availability</p>
            <p class="mt-3 text-lg text-white">{{ profile.availability }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
