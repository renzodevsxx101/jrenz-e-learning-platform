<script setup lang="ts">
import { ref } from 'vue'
import { Star } from '@lucide/vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const gridRef = ref<HTMLElement | null>(null)
useScrollAnimation(gridRef, { stagger: 0.2 })

const testimonials = [
  {
    quote: 'I switched careers from marketing to UX design in 5 months. SkillCrest made it possible.',
    author: 'Sarah K.',
    role: 'UX Designer at Shopify',
  },
  {
    quote: 'The AWS prep course was incredibly thorough. Passed my exam on the first try.',
    author: 'James T.',
    role: 'Cloud Engineer',
  },
  {
    quote: 'I love that I can learn at my own pace while working full-time. The projects are really practical.',
    author: 'Priya M.',
    role: 'Freelance Developer',
  },
]
</script>

<template>
  <section id="testimonials" class="py-24 md:py-24" style="background-color: #7C3AED">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <h2 class="mb-16 text-center text-4xl font-bold leading-tight text-white">What our learners say</h2>
      <div ref="gridRef" class="grid gap-6 md:grid-cols-3">
        <div
          v-for="t in testimonials"
          :key="t.author"
          class="rounded-2xl bg-white/95 p-6 shadow-sm"
        >
          <div class="flex gap-0.5">
            <Star v-for="i in 5" :key="i" class="h-4 w-4" style="color: #F59E0B" fill="#F59E0B" />
          </div>
          <p class="mt-4 text-base leading-relaxed italic" style="color: #1E3A5F">&ldquo;{{ t.quote }}&rdquo;</p>
          <div class="mt-4 border-t border-slate-100 pt-3">
            <p class="text-sm font-semibold" style="color: #1E3A5F">{{ t.author }}</p>
            <p class="text-xs" style="color: #94A3B8">{{ t.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
