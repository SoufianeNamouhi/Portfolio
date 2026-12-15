<script setup lang="ts">
import { ArrowUpRight, Menu } from 'lucide-vue-next'
import { profile } from '~/data/profile'

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

const links = [
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Work', to: '/#work' },
  { label: 'Stack', to: '/stack' },
]

function isActive(to: string) {
  const current = route.path + route.hash
  return current === to || (to === '/#work' && /^\/projects(?:\/|$)/.test(route.path))
}

function updateMenu(open: boolean) {
  menuOpen.value = open
  if (!open) menuButton.value?.focus()
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
const { t } = useLocale()
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40">
    <div class="container-page pt-3 md:pt-5">
      <div
        class="navigation flex items-center justify-between gap-3 rounded-full py-1.5 pl-2.5 pr-1.5 sm:pl-3"
      >
        <NuxtLink
          to="/"
          class="flex items-center gap-2 rounded-full font-display font-bold tracking-tight"
          :aria-label="`${profile.name}, ${t('home')}`"
        >
          <span
            class="brand-mark grid size-9 shrink-0 place-items-center rounded-full text-sm"
            aria-hidden="true"
            >{{ profile.monogram }}</span
          >
          <span class="hidden whitespace-nowrap lg:inline">{{ profile.name }}</span>
        </NuxtLink>

        <nav class="hidden items-center gap-1 md:flex" :aria-label="t('Primary')">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="nav-link rounded-full px-4 py-2 text-sm font-medium"
            :aria-current="isActive(link.to) ? 'location' : undefined"
            >{{ t(link.label) }}</NuxtLink
          >
        </nav>

        <div class="flex items-center gap-2">
          <LayoutLanguageSwitch />
          <NuxtLink
            to="/contact"
            class="nav-contact hidden xs:inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-semibold"
          >
            Contact <ArrowUpRight :size="16" aria-hidden="true" />
          </NuxtLink>
          <button
            ref="menuButton"
            type="button"
            class="nav-link grid size-10 place-items-center rounded-full md:hidden"
            :aria-label="t('Open menu')"
            aria-haspopup="dialog"
            :aria-expanded="menuOpen"
            @click="updateMenu(true)"
          >
            <Menu :size="19" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <LayoutMobileNavigation :open="menuOpen" :links="links" @update:open="updateMenu" />
  </header>
</template>

<style scoped>
.navigation {
  border: 1px solid var(--border-strong);
  background: color-mix(in srgb, var(--surface) 86%, transparent);
  backdrop-filter: blur(20px);
}

.brand-mark,
.nav-contact {
  background: var(--accent);
  color: var(--bg);
}

.nav-contact:hover {
  background: var(--highlight);
}

.nav-link {
  color: var(--text-secondary);
}

.nav-link:hover,
.nav-link[aria-current] {
  background: var(--surface-elevated);
  color: var(--text-primary);
}
</style>
