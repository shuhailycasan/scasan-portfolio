<script setup>
import { Mail, MapPin, GraduationCap, Sparkles } from '@lucide/vue';
import { Card, CardContent } from '@/components/ui/card';
import SectionHeading from '@/components/SectionHeading.vue';
import { aboutParagraphs, profile, education } from '@/data';

const facts = [
  { icon: MapPin, label: 'Location', value: 'Legazpi, Bicol Region, Philippines' },
  { icon: Sparkles, label: 'Focus', value: 'Laravel · Vue · AI Tooling' },
  { icon: GraduationCap, label: 'Education', value: education.degree },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
];
</script>

<template>
  <section id="about" class="relative py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading number="01." title="About Me" />

      <div class="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card v-reveal="45" class="border-border/80 bg-card/60">
          <CardContent class="space-y-4 p-6 text-base leading-relaxed text-muted-foreground sm:p-8">
            <p v-for="paragraph in aboutParagraphs" :key="paragraph">{{ paragraph }}</p>
          </CardContent>
        </Card>

        <Card v-reveal="90" class="border-border/80 bg-card/60">
          <CardContent class="space-y-5 p-6 sm:p-8">
            <div v-for="fact in facts" :key="fact.label" class="flex items-start gap-3">
              <div class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <component :is="fact.icon" class="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <div class="min-w-0">
                <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">{{ fact.label }}</p>
                <a v-if="fact.href" :href="fact.href" class="break-all text-sm font-medium text-foreground transition hover:text-primary">{{ fact.value }}</a>
                <p v-else class="text-sm font-medium text-foreground">{{ fact.value }}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
