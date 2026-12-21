<script setup>
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '@/components/SectionHeading.vue';
import { experience } from '@/data';
</script>

<template>
  <section id="experience" class="relative py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading number="02." title="Experience" />

      <div class="grid gap-6">
        <Card
          v-for="(job, index) in experience"
          :key="job.company"
          v-reveal="index * 45"
          class="group border-border/80 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 sm:p-7"
        >
          <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div class="flex items-start gap-4">
              <div class="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-white p-1.5 shadow-sm">
                <img :src="job.logo" :alt="`${job.company} logo`" class="h-full w-full object-contain" width="48" height="48" loading="lazy">
              </div>
              <div>
                <h3 class="text-lg font-semibold">{{ job.role }}</h3>
                <p class="mt-0.5 text-sm font-medium text-primary">{{ job.company }}</p>
                <p class="mt-0.5 text-xs text-muted-foreground">{{ job.location }}</p>
              </div>
            </div>
            <Badge variant="outline" class="w-fit shrink-0 font-mono text-xs text-muted-foreground">{{ job.date }}</Badge>
          </div>

          <ul class="mt-5 space-y-2.5 border-t border-border/70 pt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            <li v-for="point in job.points" :key="point" class="flex gap-3">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-accent"></span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  </section>
</template>
