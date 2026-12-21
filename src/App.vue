<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import GeometricBackground from '@/components/GeometricBackground.vue';
import SiteNav from '@/components/SiteNav.vue';
import HeroSection from '@/components/HeroSection.vue';
import AboutSection from '@/components/AboutSection.vue';
import ExperienceSection from '@/components/ExperienceSection.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';
import SkillsSection from '@/components/SkillsSection.vue';
import ContactSection from '@/components/ContactSection.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import { navLinks } from '@/data';

const activeId = ref('home');
let observer;

onMounted(() => {
  const sections = navLinks.map((link) => document.getElementById(link.id)).filter(Boolean);
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeId.value = entry.target.id;
      }
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip">
    <GeometricBackground />
    <SiteNav :active-id="activeId" />
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
