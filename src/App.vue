<script setup lang="ts">
import { RouterView } from 'vue-router'

import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="site-shell">
    <div class="site-noise" />
    <AppHeader />
    <RouterView />
    <AppFooter />
  </div>
</template>
