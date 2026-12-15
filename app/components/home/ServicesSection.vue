<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  PanelsTopLeft,
  X,
} from 'lucide-vue-next'

const services = [
  {
    title: 'Enterprise applications',
    icon: Code2,
    summary: 'Web applications that turn operational workflows into tools teams can use every day.',
    details: [
      'Transport planning and dispatch',
      'Delivery tracking and management',
      'Customer self-service portals',
    ],
    stack: 'Vue.js · TypeScript · REST APIs',
    project: 'metaphore',
  },
  {
    title: 'Frontend engineering',
    icon: PanelsTopLeft,
    summary: 'Clear, responsive interfaces for data-heavy screens and multi-step workflows.',
    details: [
      'Responsive dashboards and portals',
      'Reusable Vue components',
      'Forms, tables, and data-heavy views',
    ],
    stack: 'Vue.js · TypeScript · Tailwind CSS',
    project: 'metaphore-client',
  },
  {
    title: 'Workflow & data interfaces',
    icon: Database,
    summary: 'Interfaces that help teams work with operational data and make informed decisions.',
    details: [
      'REST API integration across business workflows',
      'Data-heavy management and reporting screens',
      'Procurement and inventory interfaces',
    ],
    stack: 'Vue.js · TypeScript · REST APIs',
    project: 'fuelms',
  },
]

const dialog = ref<HTMLDialogElement | null>(null)
const active = shallowRef<(typeof services)[number] | null>(null)
const rail = ref<HTMLElement | null>(null)
const position = ref(0)
const { prefersReduced } = useReducedMotion()
const { $gsap } = useNuxtApp()

function updatePosition() {
  const element = rail.value
  if (!element) return
  const span = element.scrollWidth - element.clientWidth
  position.value = span ? Math.min(1, Math.max(0, element.scrollLeft / span)) : 0
}

function move(direction: number) {
  const card = rail.value?.firstElementChild
  if (!card) return
  rail.value?.scrollBy({
    left: direction * card.getBoundingClientRect().width,
    behavior: prefersReduced.value ? 'instant' : 'smooth',
  })
}

useResizeObserver(rail, updatePosition)

onMounted(() => {
  const track = rail.value
  if (!track) return
  const media = $gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    $gsap.from(track.querySelectorAll('.service-art'), {
      y: 44,
      scale: 0.78,
      opacity: 0,
      stagger: 0.13,
      duration: 0.7,
      ease: 'back.out(1.4)',
      scrollTrigger: { trigger: track, start: 'top 85%', once: true },
    })
  })
  onBeforeUnmount(() => media.revert())
})

async function openService(service: (typeof services)[number]) {
  active.value = service
  await nextTick()
  dialog.value?.showModal()
}

function closeService() {
  dialog.value?.close()
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) closeService()
}
const { t } = useLocale()
</script>

<template>
  <section id="services" class="container-page mt-24 md:mt-36" aria-labelledby="services-title">
    <MotionReveal>
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
        <div>
          <p class="section-label">Services</p>
          <h2 id="services-title" class="heading-display mt-3 text-4xl sm:text-5xl md:text-6xl">
            {{ t('What I build') }}
          </h2>
        </div>
        <p class="max-w-xs text-sm leading-relaxed text-text-secondary">
          {{
            t(
              'Explore the work I do across interfaces, business workflows, and the systems behind them.',
            )
          }}
        </p>
      </div>
    </MotionReveal>

    <ul
      id="service-rail"
      ref="rail"
      class="service-rail"
      :aria-label="t('Service carousel')"
      data-lenis-prevent-horizontal
      @scroll.passive="updatePosition"
    >
      <li v-for="(service, index) in services" :key="service.title">
        <button
          type="button"
          class="service-card"
          aria-haspopup="dialog"
          aria-controls="service-details"
          @click="openService(service)"
        >
          <span class="service-card-top" aria-hidden="true">
            <span
              >{{ String(index + 1).padStart(2, '0') }} /
              {{ String(services.length).padStart(2, '0') }}</span
            >
            <ArrowUpRight :size="18" />
          </span>
          <span class="service-art" aria-hidden="true">
            <component :is="service.icon" :size="92" :stroke-width="1" />
          </span>
          <span class="service-title">{{ t(service.title) }}</span>
          <span class="service-summary">{{ t(service.summary) }}</span>
        </button>
      </li>
    </ul>
    <div class="service-controls">
      <div class="service-progress" aria-hidden="true">
        <span :style="{ transform: `translateX(${position * 200}%)` }" />
      </div>
      <button
        type="button"
        :aria-label="t('Previous service')"
        aria-controls="service-rail"
        :disabled="position < 0.01"
        @click="move(-1)"
      >
        <ArrowLeft :size="20" aria-hidden="true" />
      </button>
      <button
        type="button"
        :aria-label="t('Next service')"
        aria-controls="service-rail"
        :disabled="position > 0.99"
        @click="move(1)"
      >
        <ArrowRight :size="20" aria-hidden="true" />
      </button>
    </div>

    <dialog
      id="service-details"
      ref="dialog"
      class="service-dialog"
      aria-labelledby="service-dialog-title"
      @click="onBackdropClick"
    >
      <div v-if="active" class="service-detail">
        <button
          type="button"
          class="service-close"
          :aria-label="t('Close service details')"
          autofocus
          @click="closeService"
        >
          <X :size="20" aria-hidden="true" />
        </button>
        <component
          :is="active.icon"
          :size="36"
          :stroke-width="1.5"
          class="text-accent"
          aria-hidden="true"
        />
        <h3 id="service-dialog-title" class="heading-display mt-5 text-3xl sm:text-5xl">
          {{ t(active.title) }}
        </h3>
        <p class="text-body-gray mt-4">{{ t(active.summary) }}</p>
        <ul class="mt-5 divide-y divide-border border-y border-border">
          <li v-for="detail in active.details" :key="detail" class="py-3 text-sm">
            {{ t(detail) }}
          </li>
        </ul>
        <p class="mt-4 font-mono text-xs text-accent">{{ active.stack }}</p>
        <NuxtLink :to="`/projects/${active.project}`" class="link-arrow mt-6" @click="closeService">
          {{ t('View related case study') }} <ArrowUpRight :size="18" aria-hidden="true" />
        </NuxtLink>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.service-rail {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(82%, clamp(17rem, 37vw, 29rem));
  gap: 1rem;
  overflow-x: auto;
  padding: 0.3rem;
  scroll-padding-inline: 0.3rem;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.service-rail li {
  display: flex;
  min-width: 0;
  scroll-snap-align: start;
}

.service-card {
  display: grid;
  flex: 1;
  grid-template-rows: auto 1fr auto auto;
  align-items: start;
  gap: 0.8rem;
  min-height: clamp(20rem, 36vw, 28rem);
  padding: clamp(1.25rem, 2.6vw, 2.25rem);
  text-align: left;
  border: 1px solid transparent;
  border-radius: 1.1rem;
  background: var(--service-background, #e8d2ff);
  color: var(--service-text, #2c1143);
  cursor: pointer;
  transition:
    background 0.28s ease,
    border-color 0.28s ease;
}

li:nth-child(2) .service-card {
  --service-background: #402660;
  --service-text: #f0ddff;
}

li:nth-child(3) .service-card {
  --service-background: #b991f5;
}

.service-card:hover,
.service-card:focus-visible {
  border-color: currentColor;
}

.service-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 500 0.75rem / 1 var(--font-mono);
}

.service-card-top svg {
  box-sizing: content-box;
  padding: 0.55rem;
  border: 1px solid currentColor;
  border-radius: 50%;
  transition: rotate 220ms ease;
}

.service-card:hover .service-card-top svg {
  rotate: 14deg;
}

.service-art {
  display: grid;
  place-self: center;
  place-items: center;
  width: clamp(7rem, 16vw, 12rem);
  aspect-ratio: 1;
  border: 1px solid color-mix(in srgb, currentColor 32%, transparent);
  border-radius: 39% 54% 41% 48%;
}

.service-art svg {
  width: 57%;
  height: auto;
  transition:
    scale 400ms ease,
    rotate 400ms ease;
}

.service-card:hover .service-art svg,
.service-card:focus-visible .service-art svg {
  scale: 1.18;
  rotate: -9deg;
}

.service-title {
  font: 700 clamp(1.45rem, 2.8vw, 2.45rem) / 1.05 var(--font-display);
  letter-spacing: -0.045em;
}

.service-summary {
  line-height: 1.5;
}

.service-controls {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.25rem;
}

.service-progress {
  flex: 1;
  height: 2px;
  overflow: hidden;
  background: var(--border-strong);
}

.service-progress span {
  display: block;
  height: 100%;
  width: 33.333%;
  background: var(--accent);
}

.service-controls button {
  display: grid;
  width: 2.75rem;
  min-height: 2.75rem;
  place-items: center;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  color: var(--accent);
  cursor: pointer;
}

.service-controls button:disabled {
  opacity: 0.42;
  cursor: default;
}

.service-controls button:not(:disabled):hover {
  background: var(--surface-elevated);
}

.service-dialog {
  width: min(39rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  margin: auto;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--border-strong);
  border-radius: 1.25rem;
  background: var(--surface);
  color: var(--text-primary);
}

.service-dialog::backdrop {
  background: #14091dd1;
  backdrop-filter: blur(6px);
}

.service-dialog[open] {
  animation: service-open 320ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

@keyframes service-open {
  from {
    opacity: 0;
    translate: 0 0.9rem;
    scale: 0.98;
  }

  to {
    opacity: 1;
    translate: 0 0;
    scale: 1;
  }
}

.service-detail {
  position: relative;
  padding: clamp(1.5rem, 5vw, 3rem);
}

.service-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: grid;
  width: 2.75rem;
  aspect-ratio: 1;
  place-items: center;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  cursor: pointer;
}

.service-close:hover {
  color: var(--accent);
}
</style>
