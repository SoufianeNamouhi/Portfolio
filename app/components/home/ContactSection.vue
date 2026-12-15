<script setup lang="ts">
import { ArrowUpRight, MapPin } from 'lucide-vue-next'
import { profile } from '~/data/profile'
const { t } = useLocale()
</script>

<template>
  <section class="container-page mt-28 md:mt-40" aria-labelledby="contact-title">
    <MotionReveal class="contact-banner grid items-end gap-8 md:grid-cols-[1fr_auto]">
      <div>
        <p class="font-mono text-xs">Contact</p>
        <h2
          id="contact-title"
          class="mt-4 font-display text-4xl leading-none font-bold tracking-tight sm:text-6xl"
        >
          {{ t('Have something in mind?') }}
        </h2>
        <p class="mt-4 max-w-md leading-relaxed">
          {{
            t(
              'Tell me about your project, the role you’re hiring for, or the problem you’re trying to solve.',
            )
          }}
        </p>
        <p class="mt-7 flex items-center gap-2 text-sm">
          <MapPin :size="16" aria-hidden="true" /> {{ t(profile.location) }}
        </p>
      </div>
      <NuxtLink
        to="/contact"
        class="contact-action inline-flex min-h-12 w-fit items-center gap-3 rounded-full px-5 font-semibold"
      >
        {{ t('Start a conversation') }} <ArrowUpRight :size="18" aria-hidden="true" />
      </NuxtLink>
    </MotionReveal>
  </section>
</template>

<style scoped>
.contact-banner {
  border-radius: 1.25rem;
  padding: clamp(1.5rem, 5vw, 4rem);
  background: #dec3ff;
  color: #2c1143;
}

.contact-action {
  background: #2c1143;
  color: #fff;
  transition: background 0.2s ease;
}

.contact-action:hover {
  background: #5a2c81;
}
</style>
