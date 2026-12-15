<script setup lang="ts">
import { Pause, Play, Sparkles } from 'lucide-vue-next'
import { technologies } from '~/data/technologies'

const { t } = useLocale()
const { prefersReduced } = useReducedMotion()
const paused = ref(false)
const tools = technologies.filter((technology) =>
  [
    'vue',
    'typescript',
    'vuetify',
    'tailwind',
    'spring-boot',
    'postgresql',
    'flutter',
    'unity',
    'csharp',
  ].includes(technology.id),
)
</script>

<template>
  <section class="technology-strip mt-14 md:mt-20" :aria-label="t('Tools I use')">
    <div class="container-page strip-toolbar flex items-center justify-between gap-3">
      <p class="section-label">{{ t('Tools I use') }}</p>
      <button
        v-if="!prefersReduced"
        type="button"
        class="grid size-11 place-items-center rounded-full border border-border-strong text-accent hover:bg-surface-elevated"
        :aria-label="t(paused ? 'Play animation' : 'Pause animation')"
        @click="paused = !paused"
      >
        <component :is="paused ? Play : Pause" :size="16" aria-hidden="true" />
      </button>
    </div>
    <div class="strip-viewport">
      <div class="technology-track" :data-paused="paused">
        <ul
          v-for="copy in 2"
          :key="copy"
          class="technology-lane"
          :aria-hidden="copy > 1 ? 'true' : undefined"
        >
          <li v-for="tool in tools" :key="tool.id">
            {{ tool.name }} <Sparkles :size="20" aria-hidden="true" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.technology-strip {
  padding-block: 1rem 1.25rem;
  border-block: 1px solid var(--border);
  color: var(--highlight);
}

.strip-viewport {
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, black 9%, black 91%, transparent);
}

.technology-track,
.technology-lane {
  display: flex;
  width: max-content;
}

.technology-track {
  animation: marquee-x 34s linear infinite;
}

.technology-track[data-paused='true'],
.strip-viewport:hover .technology-track {
  animation-play-state: paused;
}

.technology-lane li {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  padding: 0.55rem 1.75rem 0.6rem 0;
  font: 600 clamp(1.5rem, 4vw, 3.35rem) / 1.1 var(--font-display);
  letter-spacing: -0.04em;
  white-space: nowrap;
}

.technology-lane svg {
  color: var(--accent);
}

@media (prefers-reduced-motion: reduce) {
  .strip-viewport {
    mask-image: none;
  }
  .technology-track,
  .technology-lane {
    width: auto;
  }
  .technology-track {
    animation: none;
  }
  .technology-lane {
    flex-wrap: wrap;
    padding-inline: 1.25rem;
  }
  .technology-lane[aria-hidden='true'] {
    display: none;
  }
}
</style>
