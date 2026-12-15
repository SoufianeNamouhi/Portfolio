<script setup lang="ts">
import type { PortfolioLanguage } from '~/composables/useLocale'

const { locale, t } = useLocale()
const languages = [
  { id: 'en', name: 'English' },
  { id: 'fr', name: 'Français' },
] as const satisfies readonly { id: PortfolioLanguage; name: string }[]
</script>

<template>
  <div class="language-switch" role="group" :aria-label="t('Language')">
    <button
      v-for="language in languages"
      :key="language.id"
      type="button"
      :aria-label="language.name"
      :aria-pressed="locale === language.id"
      :lang="language.id"
      @click="locale = language.id"
    >
      {{ language.id.toUpperCase() }}
    </button>
  </div>
</template>

<style scoped>
.language-switch {
  display: inline-flex;
  flex: none;
  gap: 0.125rem;
  padding: 0.125rem;
  border: 1px solid var(--border-strong);
  border-radius: 2rem;
}

.language-switch button {
  min-width: 2rem;
  min-height: 2.25rem;
  border-radius: 2rem;
  padding: 0.25rem;
  color: var(--text-secondary);
  font: 600 0.65rem / 1 var(--font-mono);
  cursor: pointer;
  transition:
    color 180ms ease,
    background 180ms ease;
}

.language-switch button[aria-pressed='true'] {
  background: var(--surface-elevated);
  color: var(--accent);
}

.language-switch button:hover {
  color: var(--text-primary);
}
</style>
