<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const ctaRef = ref<HTMLElement | null>(null)
useScrollAnimation(ctaRef)

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section ref="ctaRef" class="py-20 md:py-20 text-center" style="background-color: #1E3A5F">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <h2 class="text-4xl font-bold leading-tight text-white">Ready to level up your skills?</h2>
      <p class="mt-3 text-base" style="color: #94A3B8">Join 50,000+ learners and start building your future today.</p>
      <button
        class="mt-8 inline-block rounded-full px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
        style="background-color: #7C3AED"
        @click="scrollTo('pricing')"
      >
        Start Your Free Trial
      </button>
    </div>
  </section>
</template>
