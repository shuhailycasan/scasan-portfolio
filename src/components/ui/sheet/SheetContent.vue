<script setup>
import { DialogContent, DialogOverlay, DialogPortal } from 'radix-vue';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const props = defineProps({
  side: { type: String, default: 'right' },
  class: { type: String, default: '' },
});

const variants = cva(
  'fixed z-50 flex flex-col gap-4 border-border bg-background text-foreground shadow-2xl shadow-black/50 transition ease-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-200 data-[state=open]:duration-300',
  {
    variants: {
      side: {
        left: 'inset-y-0 left-0 h-full w-72 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
        right:
          'inset-y-0 right-0 h-full w-72 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
      },
    },
  }
);
</script>

<template>
  <DialogPortal>
    <DialogOverlay class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
    <DialogContent :class="cn(variants({ side }), props.class)">
      <slot />
    </DialogContent>
  </DialogPortal>
</template>
