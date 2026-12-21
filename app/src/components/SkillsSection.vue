<script setup>
import { Award, Brain, Cloud, Code2, GraduationCap, Server } from '@lucide/vue';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '@/components/SectionHeading.vue';
import { certifications, education, skillGroups } from '@/data';

const icons = { Code2, Server, Brain, Cloud };
</script>

<template>
  <section id="skills" class="relative py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading number="04." title="Skills & Credentials" />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          v-for="(group, index) in skillGroups"
          :key="group.title"
          v-reveal="index * 45"
          class="border-border/80 bg-card/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
        >
          <div class="flex items-center gap-3">
            <div class="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
              <component :is="icons[group.icon]" class="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <h3 class="text-sm font-semibold">{{ group.title }}</h3>
          </div>
          <div class="mt-4 flex flex-wrap gap-2">
            <Badge
              v-for="item in group.items"
              :key="item.name"
              variant="outline"
              class="border-primary/25 bg-primary/[0.07] px-2.5 py-1 text-xs font-medium text-foreground/90"
            >
              <img
                v-if="item.logo"
                :src="item.logo"
                alt=""
                class="h-4 w-4 object-contain"
                :class="item.light && 'rounded-sm bg-white p-px'"
                width="16"
                height="16"
                loading="lazy"
              >
              {{ item.name }}
            </Badge>
          </div>
        </Card>
      </div>

      <div class="mt-6 grid gap-6 lg:grid-cols-2">
        <Card v-reveal="45" class="border-border/80 bg-card/60">
          <CardContent class="p-6 sm:p-7">
            <div class="mb-4 flex items-center gap-3">
              <div class="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <Award class="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <h3 class="text-base font-semibold">Certifications</h3>
            </div>
            <ul class="space-y-2.5 text-sm text-muted-foreground">
              <li v-for="cert in certifications" :key="cert" class="flex gap-3">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-accent"></span>
                <span>{{ cert }}</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card v-reveal="90" class="border-border/80 bg-card/60">
          <CardContent class="p-6 sm:p-7">
            <div class="mb-4 flex items-center gap-3">
              <div class="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap class="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <h3 class="text-base font-semibold">Education</h3>
            </div>
            <p class="text-base font-semibold text-foreground">{{ education.degree }}</p>
            <p class="mt-1 text-sm text-muted-foreground">{{ education.school }}</p>
            <p class="mt-1 font-mono text-xs text-primary">{{ education.years }}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
