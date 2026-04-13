<script setup lang="ts">
import { ref } from 'vue'

import { contactLinks } from '../content/site'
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
          <p class="eyebrow">Contact</p>
          <h1 class="section-title mt-4 text-white">联系页只做一件事：把沟通入口留得足够清晰。</h1>
        </div>
        <p data-reveal class="max-w-[36rem] text-base leading-8 text-[var(--color-muted)]">
          当前阶段先保留结构和占位信息，后续会补足真实邮箱、社交渠道和更明确的投递引导。
        </p>
      </section>

      <section class="grid gap-6 py-10">
        <a
          v-for="item in contactLinks"
          :key="item.label"
          data-reveal
          :href="item.href"
          class="group grid gap-5 border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] p-6 transition duration-300 hover:border-[var(--color-accent)]/40 hover:bg-[rgba(255,255,255,0.06)] md:grid-cols-[0.6fr_1.4fr]"
          :target="item.href.startsWith('http') ? '_blank' : undefined"
          :rel="item.href.startsWith('http') ? 'noreferrer' : undefined"
        >
          <p class="eyebrow">{{ item.label }}</p>
          <div class="flex items-center justify-between gap-4">
            <p class="font-display text-3xl text-white">{{ item.value }}</p>
            <span class="text-sm text-[var(--color-accent)] transition duration-300 group-hover:translate-x-1">
              打开
            </span>
          </div>
        </a>
      </section>
    </div>
  </main>
</template>
