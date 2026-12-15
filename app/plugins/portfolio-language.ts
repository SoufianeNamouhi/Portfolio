import type { PortfolioLanguage } from '~/composables/useLocale'

export default defineNuxtPlugin({
  name: 'portfolio-language',
  setup() {
    const { locale } = useLocale()
    const preference = useCookie<PortfolioLanguage>('portfolio-language', {
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365,
    })

    updateSiteConfig({ currentLocale: locale })

    // A prerendered page starts with the build locale. Apply the browser preference after hydration.
    onNuxtReady(() => {
      if (preference.value === 'en' || preference.value === 'fr') {
        locale.value = preference.value
      }
    })

    watch(locale, (language) => {
      preference.value = language
    })
  },
})
