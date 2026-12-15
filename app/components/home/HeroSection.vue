<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-vue-next'
import { profile } from '~/data/profile'

const { t, cvUrl } = useLocale()
const stage = ref<HTMLElement | null>(null)
const introDone = useState('intro-done', () => false)
const nameParts = profile.name.split(' ')
const { $gsap } = useNuxtApp()

onMounted(() => {
  const hero = stage.value
  if (!hero) return

  const media = $gsap.matchMedia(hero)
  const start = watch(
    introDone,
    (ready) => {
      if (!ready) return

      media.add('(prefers-reduced-motion: no-preference)', () => {
        $gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero-visual', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, duration: 0.95 }, 0)
          .from('.hero-letter', { yPercent: 105, rotate: 8, duration: 0.75, stagger: 0.028 }, 0.12)
          .from(
            '.hero-introduction > *, .hero-location',
            { y: 20, opacity: 0, duration: 0.52, stagger: 0.08 },
            0.34,
          )

        $gsap.to('.hero-visual', {
          yPercent: 17,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })

        $gsap.to('.hero-trajectory', {
          xPercent: -12,
          rotate: -12,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
        })
      })
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    start()
    media.revert()
  })
})
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div ref="stage" class="hero-stage">
      <div class="hero-trajectory" aria-hidden="true">
        <span />
        <span />
      </div>
      <img
        v-if="profile.portraitUrl"
        :src="profile.portraitUrl"
        :alt="`${t('Portrait of')} ${profile.name}`"
        class="hero-visual hero-portrait"
        width="717"
        height="896"
        fetchpriority="high"
      />
      <div v-else class="hero-visual hero-monogram" aria-hidden="true">{{ profile.monogram }}</div>

      <div class="hero-content container-page">
        <div class="hero-introduction">
          <p class="hero-meta">{{ t(profile.title) }}</p>
          <p class="hero-description">
            {{
              t(
                'I build enterprise interfaces with Vue.js and TypeScript. Outside work, I build mobile apps with Flutter and prototype games in Unity.',
              )
            }}
          </p>
          <div class="hero-actions">
            <NuxtLink to="/#work" class="hero-action">
              {{ t('Explore my work') }} <ArrowDownRight :size="18" aria-hidden="true" />
            </NuxtLink>
            <NuxtLink to="/contact" class="hero-contact">
              {{ t('Get in touch') }} <ArrowUpRight :size="16" aria-hidden="true" />
            </NuxtLink>
            <a v-if="cvUrl" :href="cvUrl" target="_blank" rel="noopener" class="hero-contact">
              {{ t('Download CV') }} <Download :size="16" aria-hidden="true" />
            </a>
          </div>
        </div>

        <h1 id="hero-title" class="hero-name">
          <span class="sr-only">{{ profile.name }}</span>
          <span v-for="word in nameParts" :key="word" class="hero-word" aria-hidden="true">
            <span v-for="(character, index) in Array.from(word)" :key="index" class="hero-letter">{{
              character
            }}</span>
          </span>
        </h1>
        <p class="hero-location hero-meta">
          <MapPin :size="15" aria-hidden="true" /> {{ t(profile.location) }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-stage {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: end;
  min-height: max(42rem, 90svh);
  padding-top: 7rem;
  overflow: clip;
  border-bottom: 1px solid #4b3267;
  background: radial-gradient(ellipse at 78% 15%, #47246d, transparent 61%), #160e22;
  color: #fcf6ff;
}

.hero-stage::before {
  position: absolute;
  z-index: -2;
  inset: 0;
  background: radial-gradient(circle, #e8c8ff 0.8px, transparent 1px) 0 0 / 28px 28px;
  mask-image: linear-gradient(130deg, transparent 12%, black 72%);
  opacity: 0.23;
  content: '';
}

.hero-content {
  position: relative;
  padding-bottom: clamp(2rem, 5vw, 4rem);
}

.hero-visual {
  position: absolute;
  z-index: -1;
  right: max(1vw, calc((100vw - 84rem) / 2));
  bottom: 0;
  width: min(53vw, 39rem);
  height: auto;
  max-height: 88%;
  object-fit: contain;
  object-position: right bottom;
  pointer-events: none;
}

.hero-portrait {
  mask-image: linear-gradient(black 64%, transparent 98%);
}

.hero-monogram {
  display: grid;
  place-items: center;
  bottom: 18%;
  aspect-ratio: 1;
  color: #e0bcff;
  font: 700 clamp(5rem, 21vw, 19rem) / 1 var(--font-display);
}

.hero-trajectory {
  position: absolute;
  z-index: -2;
  top: 9%;
  left: 28%;
  width: 76%;
  aspect-ratio: 2 / 1;
  transform: rotate(-24deg);
  pointer-events: none;
}

.hero-trajectory span {
  position: absolute;
  inset: 12% 0;
  border: 1px solid #dcb4ff55;
  border-radius: 50%;
}

.hero-trajectory span + span {
  transform: translate(-8%, 18%) rotate(24deg);
}

.hero-trajectory span::after {
  position: absolute;
  top: 10%;
  left: 22%;
  width: 0.55rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #f1ddff;
  box-shadow: 0 0 1.1rem #dba7ff;
  content: '';
}

.hero-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #e1c1ff;
  font: 500 0.75rem / 1.4 var(--font-mono);
}

.hero-description {
  max-width: 24rem;
  margin-top: 0.85rem;
  color: #f0e3f9;
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  line-height: 1.55;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 1.2rem;
  margin-top: 1.25rem;
}

.hero-action,
.hero-contact {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.65rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.hero-action {
  padding-inline: 1rem;
  background: #e1c1ff;
  color: #231035;
}

.hero-action:hover {
  background: #f4e4ff;
}
.hero-contact:hover {
  color: #e1c1ff;
}

.hero-name {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.16em;
  margin: clamp(1.35rem, 4vw, 3.5rem) 0 0 -0.05em;
  font: 700 clamp(3rem, 9.7vw, 8.45rem) / 0.98 var(--font-display);
  letter-spacing: -0.085em;
}

.hero-word {
  display: flex;
  overflow: clip;
  overflow-clip-margin: 0.075em;
  padding-inline: 0.05em 0.085em;
}

.hero-word + .hero-word {
  color: #dcb4ff;
}

.hero-letter {
  display: block;
}

.hero-location {
  margin-top: clamp(1.2rem, 3vw, 2.25rem);
}

@media (max-width: 767px) {
  .hero-stage {
    min-height: max(42rem, 91svh);
    padding-top: clamp(14rem, 59vw, 25rem);
  }

  .hero-visual {
    top: 4rem;
    right: 0;
    width: min(68vw, 22rem);
    max-height: none;
  }

  .hero-trajectory {
    top: 9rem;
    left: 12%;
    width: 104%;
  }

  .hero-description {
    max-width: 20rem;
  }
  .hero-name {
    font-size: clamp(3rem, 13vw, 6rem);
  }
}
</style>
