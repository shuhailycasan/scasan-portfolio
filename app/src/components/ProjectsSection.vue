<script setup>
import { ArrowUpRight } from '@lucide/vue';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '@/components/SectionHeading.vue';
import { projects } from '@/data';
</script>

<template>
  <section id="projects" class="relative py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading number="03." title="Projects" subtitle="Things I've built, shipped, and am currently working on." />

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="(project, index) in projects"
          :key="project.name"
          v-reveal="(index % 3) * 45"
          class="group relative flex flex-col overflow-hidden border-border/80 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_-12px_var(--primary)]"
        >
          <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

          <div class="mb-3 flex items-center justify-between gap-3">
            <p class="font-mono text-xs text-primary">{{ project.tag }}</p>
            <Badge v-if="project.status" variant="success">{{ project.status }}</Badge>
          </div>

          <h3 class="text-xl font-semibold">{{ project.name }}</h3>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{{ project.description }}</p>

          <div v-if="project.links.length" class="mt-5 flex flex-wrap gap-4 border-t border-border/70 pt-4">
            <a
              v-for="link in project.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-foreground"
            >
              {{ link.label }} <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
              <span class="sr-only">(opens in new tab)</span>
            </a>
          </div>
          <p v-else-if="project.note" class="mt-5 border-t border-border/70 pt-4 text-xs text-muted-foreground">{{ project.note }}</p>
        </Card>
      </div>
    </div>
  </section>
</template>
