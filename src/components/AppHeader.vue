<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const items = [
  { label: '首页', to: '/' },
  { label: '作品', to: '/projects' },
  { label: '简历', to: '/resume' },
  { label: '关于', to: '/about' },
  { label: '联系', to: '/contact' },
]
</script>

<template>
  <header class="sticky top-0 z-30 backdrop-blur-xl">
    <div class="shell-frame">
      <div class="mt-4 flex items-center justify-between rounded-full border border-[var(--color-line)] bg-[rgba(9,12,19,0.72)] px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.28)] md:px-6">
        <RouterLink class="font-display text-sm tracking-[0.32em] text-white uppercase" to="/">
          陈炯甫
        </RouterLink>

        <nav class="hidden items-center gap-2 text-sm text-[var(--color-mist)] md:flex">
          <RouterLink
            v-for="item in items"
            :key="item.to"
            :to="item.to"
            class="rounded-full px-3 py-2 transition duration-300 hover:bg-white/8 hover:text-white"
            :class="route.path === item.to ? 'bg-white/10 text-white' : ''"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>
    </div>
  </header>
</template>
