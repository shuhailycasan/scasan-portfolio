<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowUpRight, Mail, MapPin, Sparkles } from '@lucide/vue';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { profile, roles } from '@/data';
import profileImg from '@/assets/profile.jpg';
import githubIcon from '@/assets/icons/github.svg';
import linkedinIcon from '@/assets/icons/linkedin.svg';

const roleIndex = ref(0);
let timer;

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % roles.length;
  }, 2800);
});

onUnmounted(() => clearInterval(timer));
</script>

<template>
  <section id="home" class="relative flex min-h-screen items-center overflow-hidden pb-16 pt-24">
    <div class="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="hero-copy">
        <Badge variant="outline" class="mb-6 gap-2 border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-300">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
          </span>
          Open to opportunities
        </Badge>

        <p class="mb-3 font-mono text-sm text-primary">Hello, I'm</p>
        <h1 class="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Shuhaily <span class="text-gradient">Casan</span>
        </h1>

        <p class="mt-5 flex h-7 items-center gap-2 text-lg text-muted-foreground sm:text-xl">
          <span class="font-mono text-primary">&gt;</span>
          <Transition name="fade" mode="out-in">
            <span :key="roleIndex" class="font-medium text-foreground">{{ roles[roleIndex] }}</span>
          </Transition>
          <span class="animate-pulse text-primary">_</span>
        </p>

        <p class="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {{ profile.summary }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" :class="buttonVariants({ size: 'lg' })">
            View My Work <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#contact" :class="buttonVariants({ variant: 'outline', size: 'lg' })">
            Get in Touch <Mail class="h-4 w-4" aria-hidden="true" />
          </a>
          <div class="ml-1 flex items-center gap-1">
            <a :href="profile.github" target="_blank" rel="noopener" aria-label="GitHub" :class="buttonVariants({ variant: 'ghost', size: 'icon' })">
              <img :src="githubIcon" alt="" class="h-[18px] w-[18px]">
            </a>
            <a :href="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn" :class="buttonVariants({ variant: 'ghost', size: 'icon' })">
              <img :src="linkedinIcon" alt="" class="h-[18px] w-[18px]">
            </a>
          </div>
        </div>

        <div class="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin class="h-4 w-4 text-primary" aria-hidden="true" />
          {{ profile.location }}
        </div>
      </div>

      <div class="hero-visual relative mx-auto w-full max-w-sm lg:max-w-none">
        <div class="relative mx-auto aspect-square w-full max-w-[22rem]">
          <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/30 via-transparent to-accent/30 blur-2xl"></div>
          <div class="absolute -inset-3 rotate-[-5deg] rounded-[2rem] border border-primary/40"></div>
          <img
            :src="profileImg"
            alt="Shuhaily Casan"
            class="relative h-full w-full rounded-[1.75rem] border border-border object-cover shadow-2xl shadow-black/50"
            width="455"
            height="455"
          >
          <div class="absolute -left-4 top-8 animate-float rounded-xl border border-border bg-card/80 px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md sm:-left-8">
            <span class="text-primary">PHP</span> · Laravel
          </div>
          <div class="absolute -right-3 top-1/3 animate-float rounded-xl border border-border bg-card/80 px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md [animation-delay:-5s] sm:-right-6">
            Vue <span class="text-emerald-300">3</span>
          </div>
          <div class="absolute -bottom-4 left-6 rounded-xl border border-border bg-card/80 px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md">
            <Sparkles class="mr-1 inline h-3.5 w-3.5 text-accent" aria-hidden="true" /> AI Tooling
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
