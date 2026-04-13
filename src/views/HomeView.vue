<script setup lang="ts">
import { ref } from 'vue'

import HeroStage from '../components/HeroStage.vue'
import { projects, skillGroups } from '../content/site'
import { usePageTransition } from '../composables/usePageTransition'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useScrollReveal } from '../composables/useScrollReveal'

const root = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()

usePageTransition(root, prefersReducedMotion)
useScrollReveal(root, prefersReducedMotion)
</script>

<template>
  <main ref="root">
    <div data-page-shell>
      <HeroStage />

      <section id="featured-projects" class="shell-frame pt-14 md:pt-22">
        <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal>
            <p class="eyebrow">Hero Support</p>
            <h2 class="section-title mt-4 text-white">第一阶段先搭可扩展骨架，而不是急着堆内容。</h2>
          </div>

          <div data-reveal class="grid gap-8">
            <p class="max-w-[42rem] text-base leading-8 text-[var(--color-muted)]">
              当前版本强调三件事：结构足够稳、部署链路先通、复杂动画和性能约束提前落地。这样后续无论是补真实项目，还是接
              Figma 视觉稿，都不用再推翻工程重来。
            </p>
            <div class="grid gap-4 md:grid-cols-3">
              <article
                v-for="card in [
                  { title: '复杂动画', value: '主需求', text: 'Hero、转场、滚动 reveal 和作品交互都作为正式需求入档。' },
                  { title: '性能优化', value: '硬约束', text: '默认考虑桌面与移动端，支持 reduced motion 与懒加载。' },
                  { title: 'GitHub Pages', value: '已预置', text: '项目仓路径、404 fallback 与 Actions 工作流同步搭好。' },
                ]"
                :key="card.title"
                class="border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] p-5"
              >
                <p class="text-xs uppercase tracking-[0.32em] text-[var(--color-muted)]">{{ card.title }}</p>
                <p class="mt-4 font-display text-3xl text-white">{{ card.value }}</p>
                <p class="mt-4 text-sm leading-7 text-[var(--color-muted)]">{{ card.text }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="shell-frame pt-22">
        <div class="flex items-end justify-between gap-6 border-b border-[var(--color-line)] pb-8">
          <div data-reveal>
            <p class="eyebrow">Featured Projects</p>
            <h2 class="section-title mt-4 text-white">用结构化项目数据承接后续真实作品录入。</h2>
          </div>
          <RouterLink class="text-sm text-[var(--color-accent)]" to="/projects">查看全部</RouterLink>
        </div>

        <div class="mt-8 grid gap-8">
          <article
            v-for="project in projects.slice(0, 2)"
            :key="project.name"
            data-reveal
            class="project-band"
          >
            <div>
              <p class="eyebrow">{{ project.role }}</p>
              <h3 class="mt-4 font-display text-4xl text-white">{{ project.name }}</h3>
              <p class="mt-5 max-w-[34rem] text-base leading-8 text-[var(--color-muted)]">
                {{ project.description }}
              </p>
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
        </div>
      </section>

      <section class="shell-frame pt-22">
        <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal>
            <p class="eyebrow">Capability</p>
            <h2 class="section-title mt-4 text-white">简历页和关于页会基于同一份能力模型继续展开。</h2>
          </div>
          <div class="grid gap-6">
            <article
              v-for="group in skillGroups"
              :key="group.label"
              data-reveal
              class="border-t border-[var(--color-line)] pt-5"
            >
              <div class="flex items-start justify-between gap-6">
                <h3 class="font-display text-2xl text-white">{{ group.label }}</h3>
                <div class="flex flex-wrap justify-end gap-2">
                  <span v-for="item in group.items" :key="item" class="skill-pill">{{ item }}</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>
