<script setup>
import { cn } from '@/lib/utils';

const props = defineProps({ class: { type: String, default: '' } });
</script>

<template>
  <div :class="cn('rounded-2xl border border-border bg-card/70 text-card-foreground shadow-sm backdrop-blur-md', props.class)">
    <slot />
  </div>
</template>
