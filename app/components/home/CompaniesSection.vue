<script setup lang="ts">
const companies = [
  { name: 'CARRÉ SMTR', image: 'carre-smtr.png' },
  { name: 'LOGIPHAR', image: 'logiphar.svg' },
  { name: 'SDTM', image: 'sdtm.png' },
  { name: 'SAT', image: 'sat.png' },
  { name: 'SUPRATOURS', image: 'supratours.png' },
  { name: 'Aginode', image: 'aginode.png' },
  { name: 'DeliveryPro', image: 'deliverypro.png' },
  { name: 'MyLynx', image: 'mylynx.png' },
  { name: 'PULLMAN DU SUD', image: 'pullman.png' },
]
const { t } = useLocale()
</script>

<template>
  <section class="container-page mt-16 md:mt-24" aria-labelledby="companies-title">
    <MotionReveal>
      <div class="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
        <h2 id="companies-title" class="heading-display text-3xl md:text-4xl">
          {{ t('Companies and brands') }}
        </h2>
        <p class="max-w-sm text-sm leading-relaxed text-text-secondary">
          {{ t('Enterprise applications I’ve contributed to through my work at KAY Technology.') }}
        </p>
      </div>
      <ul class="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3 lg:grid-cols-9">
        <li v-for="company in companies" :key="company.image" class="company-logo">
          <img
            :src="`/images/companies/${company.image}`"
            :alt="company.name"
            loading="lazy"
            decoding="async"
          />
        </li>
      </ul>
    </MotionReveal>
  </section>
</template>

<style scoped>
.company-logo {
  display: grid;
  min-width: 0;
  min-height: 4.25rem;
  aspect-ratio: 1.65;
  place-items: center;
  padding: clamp(0.4rem, 1.2vw, 0.85rem);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: #fcf8ff;
}

.company-logo img {
  width: 100%;
  height: 100%;
  max-height: 3rem;
  object-fit: contain;
}
</style>
