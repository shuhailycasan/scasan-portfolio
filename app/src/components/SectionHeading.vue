<script setup>
defineProps({
  number: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
});
</script>

<template>
  <div v-reveal class="mb-10 max-w-2xl">
    <p class="flex items-center gap-3 font-mono text-sm font-medium text-primary">
      {{ number }}
      <span class="h-px w-12 bg-gradient-to-r from-primary to-transparent"></span>
    </p>
    <h2 class="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{{ title }}</h2>
    <p v-if="subtitle" class="mt-3 max-w-xl text-pretty text-muted-foreground">{{ subtitle }}</p>
  </div>
</template>
