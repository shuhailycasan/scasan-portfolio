<script setup>
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const props = defineProps({
  variant: { type: String, default: 'default' },
  class: { type: String, default: '' },
});

const variants = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        outline: 'border-border text-foreground',
        success: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
      },
    },
  }
);
</script>

<template>
  <span :class="cn(variants({ variant }), props.class)">
    <slot />
  </span>
</template>
