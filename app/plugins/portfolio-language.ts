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
    watch(locale, (language) => {
      preference.value = language
    })
  },
})
