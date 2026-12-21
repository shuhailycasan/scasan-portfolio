<script setup>
import { Mail } from '@lucide/vue';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import SectionHeading from '@/components/SectionHeading.vue';
import { profile } from '@/data';
import githubIcon from '@/assets/icons/github.svg';
import linkedinIcon from '@/assets/icons/linkedin.svg';
</script>

<template>
  <section id="contact" class="relative py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading number="05." title="Contact" />

      <Card v-reveal="45" class="relative overflow-hidden border-primary/20 bg-card/60 p-8 text-center sm:p-14">
        <div class="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"></div>

        <h3 class="relative text-2xl font-bold sm:text-3xl">Let's build something together</h3>
        <p class="relative mx-auto mt-3 max-w-xl text-muted-foreground">
          Open to opportunities and collaborations. Feel free to reach out.
        </p>

        <div class="relative mt-8 flex flex-wrap justify-center gap-3">
          <a :href="`mailto:${profile.email}`" :class="buttonVariants({ size: 'lg' })">
            <Mail class="h-4 w-4" aria-hidden="true" /> Email Me
          </a>
          <a :href="profile.linkedin" target="_blank" rel="noopener" :class="buttonVariants({ variant: 'outline', size: 'lg' })">
            <img :src="linkedinIcon" alt="" class="h-4 w-4"> LinkedIn
          </a>
          <a :href="profile.github" target="_blank" rel="noopener" :class="buttonVariants({ variant: 'outline', size: 'lg' })">
            <img :src="githubIcon" alt="" class="h-4 w-4"> GitHub
          </a>
        </div>

        <p class="relative mt-6 font-mono text-xs text-muted-foreground">{{ profile.email }}</p>
      </Card>
    </div>
  </section>
</template>
