<script setup lang="ts">
import { ref } from 'vue'

import { projects } from '../content/site'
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
          <p class="eyebrow">Projects</p>
          <h1 class="section-title mt-4 text-white">作品页先承接结构，不抢跑最终内容。</h1>
        </div>
        <p data-reveal class="max-w-[36rem] text-base leading-8 text-[var(--color-muted)]">
          这里会逐步替换为真实项目详情、线上链接、职责边界和结果指标。第一阶段先把页面节奏、作品排布和交互动效接口搭好。
        </p>
      </section>

      <section class="grid gap-8 py-10">
        <article v-for="project in projects" :key="project.name" data-reveal class="project-band">
          <div>
            <p class="eyebrow">{{ project.role }}</p>
            <h2 class="mt-4 font-display text-4xl text-white">{{ project.name }}</h2>
            <p class="mt-6 text-base leading-8 text-[var(--color-muted)]">{{ project.description }}</p>
          </div>

          <div class="grid gap-5">
            <div class="project-meta">
              <span>结果</span>
              <p>{{ project.outcome }}</p>
            </div>
            <div class="project-meta">
              <span>亮点</span>
              <p>{{ project.highlight }}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="item in project.stack" :key="item" class="skill-pill">{{ item }}</span>
            </div>
          </div>
        </article>
      </section>
    </div>
  </main>
</template>
