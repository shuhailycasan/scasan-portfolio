<script setup>
import { profile } from '@/data';
</script>

<template>
  <footer class="border-t border-border/60">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
      <p>&copy; 2026 {{ profile.name }}. All rights reserved.</p>
      <p class="font-mono text-xs">Vue 3 · Vite · shadcn-vue</p>
    </div>
  </footer>
</template>
