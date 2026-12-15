<script setup lang="ts">
import { ArrowRight, X } from 'lucide-vue-next'
import { profile } from '~/data/profile'

const props = defineProps<{
  open: boolean
  links: { label: string; to: string }[]
}>()

const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const route = useRoute()
const panel = ref<HTMLDialogElement | null>(null)

watch(
  () => props.open,
  (open) => {
    if (open) panel.value?.showModal()
    else if (panel.value?.open) panel.value.close()
  },
)
const { t, cvUrl } = useLocale()
</script>

<template>
  <dialog ref="panel" class="mobile-menu" aria-label="Menu" @close="emit('update:open', false)">
    <div class="container-page flex min-h-full flex-col py-4">
      <div class="flex items-center justify-between gap-3">
        <span class="font-display text-lg font-bold tracking-tight">{{ profile.name }}</span>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border border-border text-accent"
          :aria-label="t('Close menu')"
          autofocus
          @click="panel?.close()"
        >
          <X class="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav class="my-8 flex-1" :aria-label="t('Mobile')">
        <ul>
          <li v-for="link in links" :key="link.to" class="border-b border-border">
            <NuxtLink
              :to="link.to"
              class="flex items-center justify-between gap-4 py-4 font-display text-4xl font-bold tracking-tight hover:text-accent"
              :aria-current="route.path + route.hash === link.to ? 'location' : undefined"
              @click="panel?.close()"
            >
              {{ t(link.label) }}
              <ArrowRight class="size-5 text-accent" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="space-y-3 pb-3">
        <p v-if="profile.availability.show" class="text-sm text-text-secondary">
          {{ t(profile.availability.label) }}
        </p>
        <NuxtLink to="/contact" class="btn-outline w-full justify-center" @click="panel?.close()">{{
          t('Get in touch')
        }}</NuxtLink>
        <a
          v-if="cvUrl"
          :href="cvUrl"
          target="_blank"
          rel="noopener"
          class="btn-outline w-full justify-center"
        >
          {{ t('Preview CV') }}
        </a>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.mobile-menu {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--bg);
  color: var(--text-primary);
}
</style>
