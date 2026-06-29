import { onMounted, onUnmounted, type Ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  stagger?: number
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  start?: string
}

export function useScrollAnimation(
  el: Ref<HTMLElement | null>,
  options: ScrollAnimationOptions = {}
) {
  let st: ScrollTrigger | null = null

  onMounted(() => {
    if (!el.value) return

    const { stagger = 0.15, from = { y: 40, opacity: 0 }, to = { y: 0, opacity: 1 }, start = 'top 85%' } = options

    const children = el.value.children
    if (children.length) {
      gsap.fromTo(children, from, {
        ...to,
        stagger,
        scrollTrigger: {
          trigger: el.value,
          start,
        },
      })
    } else {
      st = ScrollTrigger.create({
        trigger: el.value,
        start,
        onEnter: () => {
          gsap.fromTo(el.value, from, to)
        },
      })
    }
  })

  onUnmounted(() => {
    st?.kill()
  })
}
