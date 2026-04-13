<script setup lang="ts">
import { contactLinks } from '../content/site'
</script>

<template>
  <footer class="pb-10 pt-20 text-[var(--color-mist)]">
    <div class="shell-frame">
      <div class="grid gap-8 border-t border-[var(--color-line)] pt-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p class="eyebrow">Personal Site Skeleton</p>
          <p class="mt-4 max-w-[38rem] text-sm leading-7 text-[var(--color-muted)]">
            当前版本聚焦于工程骨架、复杂动画接口、GitHub Pages 部署链路和需求文档。真实内容与 Figma
            视觉稿会在此基础上继续深化。
          </p>
        </div>

        <div class="grid gap-3 text-sm">
          <a
            v-for="item in contactLinks"
            :key="item.label"
            :href="item.href"
            class="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] py-2 text-[var(--color-mist)] transition duration-300 hover:text-white"
            :target="item.href.startsWith('http') ? '_blank' : undefined"
            :rel="item.href.startsWith('http') ? 'noreferrer' : undefined"
          >
            <span>{{ item.label }}</span>
            <span class="text-[var(--color-muted)]">{{ item.value }}</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
