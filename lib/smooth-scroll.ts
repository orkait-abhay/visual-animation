import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  lenis.on('scroll', ScrollTrigger.update)

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })

  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function initParallaxEffects() {
  // Hero blob parallax
  gsap.to('.hero-blob-1', {
    y: 200,
    scrollTrigger: {
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  })

  gsap.to('.hero-blob-2', {
    y: -150,
    scrollTrigger: {
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.8,
    },
  })

  // Feature cards parallax
  gsap.utils.toArray('.feature-card-parallax').forEach((card: any, index) => {
    gsap.to(card, {
      y: -30 * (index % 2 === 0 ? 1 : -1),
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    })
  })

  // Algorithm cards stagger
  gsap.utils.toArray('.algorithm-card-parallax').forEach((card: any, index) => {
    gsap.to(card, {
      y: -20,
      scrollTrigger: {
        trigger: card,
        start: 'top bottom-=100',
        end: 'bottom top',
        scrub: 0.5,
      },
    })
  })
}
