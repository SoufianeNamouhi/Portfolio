<script setup lang="ts">
const { t } = useLocale()

useSeoMeta({
  title: () => t('Front-End Developer — Enterprise Web Applications'),
  description: () =>
    t(
      'Soufiane Namouhi is a front-end developer based in Morocco, building enterprise web applications and logistics interfaces with Vue.js and TypeScript.',
    ),
})

definePerson({
  name: 'Soufiane Namouhi',
  jobTitle: 'Front-End Developer',
  address: { addressLocality: 'Casablanca', addressCountry: 'MA' },
})
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeCompaniesSection />
    <HomeAboutSection />
    <HomeServicesSection />
    <HomeTechnologyMarquee />
    <HomeSelectedWork />
    <div class="mt-12">
      <HomeProjectMarquee />
    </div>
    <HomeEngineeringProcess />
    <HomeTechnologyKeyboard />
    <HomeCareerTimeline />
    <HomeContactSection />
  </div>
</template>
