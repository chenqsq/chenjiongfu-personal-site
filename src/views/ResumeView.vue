<script setup lang="ts">
import { ref } from 'vue'

import { experiences, skillGroups } from '../content/site'
import { usePageTransition } from '../composables/usePageTransition'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useScrollReveal } from '../composables/useScrollReveal'

const root = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()

usePageTransition(root, prefersReducedMotion)
useScrollReveal(root, prefersReducedMotion)
</script>

<template>
  <main ref="root" class="shell-frame pt-16 md:pt-24">
    <div data-page-shell>
      <section class="grid gap-8 border-b border-[var(--color-line)] pb-10 md:grid-cols-[1fr_0.8fr]">
        <div data-reveal>
          <p class="eyebrow">Resume</p>
          <h1 class="section-title mt-4 text-white">简历页会做成更适合快速筛选的结构化页面。</h1>
        </div>
        <p data-reveal class="max-w-[36rem] text-base leading-8 text-[var(--color-muted)]">
          当前先使用占位数据验证布局、信息层级和页面节奏。后续会补充真实经历、项目结果、教育信息以及 PDF 下载入口。
        </p>
      </section>

      <section class="grid gap-12 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal>
          <p class="eyebrow">Experience</p>
          <div class="mt-6 grid gap-8">
            <article v-for="item in experiences" :key="item.title" class="border-l border-[var(--color-line)] pl-5">
              <p class="text-xs uppercase tracking-[0.28em] text-[var(--color-muted)]">{{ item.period }}</p>
              <h2 class="mt-3 font-display text-3xl text-white">{{ item.title }}</h2>
              <p class="mt-2 text-sm text-[var(--color-accent)]">{{ item.company }}</p>
              <p class="mt-4 text-base leading-8 text-[var(--color-muted)]">{{ item.summary }}</p>
            </article>
          </div>
        </div>

        <div class="grid gap-8">
          <article
            v-for="group in skillGroups"
            :key="group.label"
            data-reveal
            class="border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] p-6"
          >
            <p class="eyebrow">{{ group.label }}</p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span v-for="item in group.items" :key="item" class="skill-pill">{{ item }}</span>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>
</template>
