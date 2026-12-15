<script setup lang="ts">
const props = defineProps<{ text: string; accent?: string }>()
const paragraph = ref<HTMLElement | null>(null)
const { $gsap } = useNuxtApp()
const fragments = computed(() =>
  [props.text, props.accent].flatMap((phrase, index) =>
    (phrase?.split(/\s+/) ?? []).map((word) => ({ word, accent: index === 1 })),
  ),
)

onMounted(() => {
  const media = $gsap.matchMedia()
  const stop = watch(
    fragments,
    () => {
      media.revert()
      const trigger = paragraph.value
      if (!trigger) return

      media.add('(prefers-reduced-motion: no-preference)', () => {
        $gsap.from(trigger.querySelectorAll('.scroll-word'), {
          opacity: 0.38,
          y: 9,
          stagger: 0.07,
          ease: 'none',
          scrollTrigger: { trigger, start: 'top 92%', end: 'bottom 54%', scrub: 0.35 },
        })
      })
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => {
    stop()
    media.revert()
  })
})
</script>

<template>
  <p ref="paragraph">
    <span class="sr-only">{{ text }} {{ accent }}</span>
    <span aria-hidden="true">
      <template v-for="(fragment, index) in fragments" :key="index">
        <span class="scroll-word inline-block" :class="{ 'text-accent': fragment.accent }">{{
          fragment.word
        }}</span>{{ ' ' }}
      </template>
    </span>
  </p>
</template>
