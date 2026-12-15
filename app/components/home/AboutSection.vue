<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'

const professionalCount = projects.filter((project) => project.professional).length
const { t } = useLocale()
</script>

<template>
  <section id="about" class="container-page mt-24 md:mt-36" aria-labelledby="about-title">
    <MotionReveal
      class="grid gap-8 border-y border-border py-10 md:grid-cols-[0.65fr_1.35fr] md:py-16 lg:gap-16"
    >
      <div>
        <p class="section-label">{{ t('About') }}</p>
        <h2 id="about-title" class="heading-display mt-3 text-3xl md:text-4xl">
          {{ t('Engineering for everyday use') }}
        </h2>
      </div>
      <div>
        <MotionScrollWords
          class="font-display text-2xl leading-tight tracking-tight sm:text-3xl md:text-5xl"
          :text="t('I build software for teams managing complex operations.')"
          :accent="
            t(
              'My work spans transport planning, customer portals, and the systems that support them.',
            )
          "
        />
        <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-text-secondary">
          <p>
            <strong class="text-accent">{{ profile.yearsOfExperience }}</strong>
            {{ t('years of experience') }}
          </p>
          <p>
            <strong class="text-accent">{{ professionalCount }}</strong>
            {{ t('professional projects') }}
          </p>
          <NuxtLink to="/about" class="link-arrow">
            {{ t('More about me') }} <ArrowUpRight :size="16" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </MotionReveal>
  </section>
</template>
