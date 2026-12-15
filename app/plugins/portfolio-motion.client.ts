import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default defineNuxtPlugin({
  name: 'portfolio-motion',
  setup(nuxtApp) {
    gsap.registerPlugin(ScrollTrigger)
    const { locale } = useLocale()
    watch(locale, () => ScrollTrigger.refresh(true), { flush: 'post' })
    nuxtApp.hook('page:finish', () => ScrollTrigger.refresh(true))

    nuxtApp.hook('app:mounted', () => {
      const media = gsap.matchMedia()
      media.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({
          lerp: 0.12,
          anchors: false,
          stopInertiaOnNavigate: true,
          virtualScroll: () => !document.querySelector('dialog[open]'),
        })
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (seconds: number) => lenis.raf(seconds * 1000)
        gsap.ticker.add(tick)

        return () => {
          gsap.ticker.remove(tick)
          lenis.destroy()
        }
      })
    })

    return { provide: { gsap, scrollTrigger: ScrollTrigger } }
  },
})
