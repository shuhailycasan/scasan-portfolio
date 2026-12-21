<script setup>
import { DialogTrigger } from 'radix-vue';

const props = defineProps({ asChild: { type: Boolean, default: false } });
</script>

<template>
  <DialogTrigger :as-child="asChild">
    <slot />
  </DialogTrigger>
</template>
