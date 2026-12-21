<script setup>
import { DialogRoot, useForwardPropsEmits } from 'radix-vue';

const props = defineProps({ open: { type: Boolean, default: undefined } });
const emit = defineEmits(['update:open']);
const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <DialogRoot v-bind="forwarded">
    <slot />
  </DialogRoot>
</template>
