<script setup lang="ts">
import { ref } from 'vue'

import { profile } from '../content/site'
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
      <section class="grid gap-8 border-b border-[var(--color-line)] pb-10 md:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal>
          <p class="eyebrow">About</p>
          <h1 class="section-title mt-4 text-white">关于页负责把“做事方式”和“技术方向”讲清楚。</h1>
        </div>
        <p data-reveal class="max-w-[36rem] text-base leading-8 text-[var(--color-muted)]">
          这页会逐步补足个人背景、偏好的项目类型、合作方式和长期关注方向。现在先用骨架验证叙事结构与版面节奏。
        </p>
      </section>

      <section class="grid gap-10 py-10 lg:grid-cols-[1fr_0.9fr]">
        <article data-reveal class="border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] p-8">
          <p class="eyebrow">Profile</p>
          <h2 class="mt-4 font-display text-4xl text-white">{{ profile.name }}</h2>
          <p class="mt-4 text-lg text-[var(--color-accent)]">{{ profile.title }}</p>
          <p class="mt-6 max-w-[34rem] text-base leading-8 text-[var(--color-muted)]">{{ profile.summary }}</p>
        </article>

        <div class="grid gap-6">
          <article
            v-for="point in [
              { title: '偏好方向', text: '工程结构清晰、产品感强、需要跨端联调和持续迭代的项目。' },
              { title: '工作方式', text: '先梳理信息架构和约束，再推进实现，尽量让后续协作更轻。' },
              { title: '当前目标', text: '用一套更有识别度的个人站，把作品、简历和技术判断力讲明白。' },
            ]"
            :key="point.title"
            data-reveal
            class="border-t border-[var(--color-line)] pt-5"
          >
            <h3 class="font-display text-2xl text-white">{{ point.title }}</h3>
            <p class="mt-4 text-base leading-8 text-[var(--color-muted)]">{{ point.text }}</p>
          </article>
        </div>
      </section>
    </div>
  </main>
</template>
