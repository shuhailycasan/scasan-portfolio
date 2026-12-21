<script setup>
import { ref } from 'vue';
import { Menu, X } from '@lucide/vue';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { navLinks, profile } from '@/data';
import githubIcon from '@/assets/icons/github.svg';
import linkedinIcon from '@/assets/icons/linkedin.svg';

defineProps({ activeId: { type: String, default: 'home' } });

const open = ref(false);
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <a href="#home" class="flex items-center gap-2 text-lg font-extrabold tracking-tight">
        <span class="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-sm font-black text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)]">S</span>
        <span>SC<span class="text-primary">.</span></span>
      </a>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            :class="cn(
              'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              activeId === link.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            )"
          >
            {{ link.label }}
            <span
              v-if="activeId === link.id"
              class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-primary to-accent"
            ></span>
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener"
          aria-label="GitHub"
          class="hidden h-9 w-9 place-items-center rounded-lg border border-border bg-card/50 text-muted-foreground transition hover:border-primary/50 hover:text-foreground sm:grid"
        >
          <img :src="githubIcon" alt="" class="h-4 w-4">
        </a>

        <Sheet v-model:open="open">
          <SheetTrigger as-child>
            <Button variant="outline" size="icon" class="md:hidden" aria-label="Open navigation">
              <Menu class="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" class="w-72 border-border bg-background/95 p-6 backdrop-blur-xl">
            <SheetTitle class="sr-only">Navigation</SheetTitle>
            <SheetDescription class="sr-only">Site sections</SheetDescription>
            <div class="flex items-center justify-between">
              <span class="text-lg font-extrabold">SC<span class="text-primary">.</span></span>
              <SheetClose as-child>
                <Button variant="ghost" size="icon-sm" aria-label="Close navigation">
                  <X class="h-5 w-5" />
                </Button>
              </SheetClose>
            </div>
            <ul class="mt-6 flex flex-col gap-1">
              <li v-for="link in navLinks" :key="link.id">
                <a
                  :href="`#${link.id}`"
                  :class="cn(
                    'block rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                    activeId === link.id
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )"
                  @click="open = false"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
            <div class="mt-auto flex items-center gap-2 border-t border-border pt-4">
              <a :href="profile.github" target="_blank" rel="noopener" class="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/50 hover:text-foreground">
                <img :src="githubIcon" alt="" class="h-4 w-4"> GitHub
              </a>
              <a :href="profile.linkedin" target="_blank" rel="noopener" class="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/50 hover:text-foreground">
                <img :src="linkedinIcon" alt="" class="h-4 w-4"> LinkedIn
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  </header>
</template>
