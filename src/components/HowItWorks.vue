<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const gridRef = ref<HTMLElement | null>(null)
useScrollAnimation(gridRef, { stagger: 0.2 })

const steps = [
  { num: '01', title: 'Choose your path', desc: 'Browse 200+ expert-led courses across tech, design, business, and more.' },
  { num: '02', title: 'Learn by doing', desc: 'Hands-on projects, quizzes, and real-world assignments that stick.' },
  { num: '03', title: 'Advance your career', desc: 'Earn certificates, build your portfolio, and land your next role.' },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="how-it-works" class="bg-white py-24 md:py-24">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <h2 class="text-center text-4xl font-bold leading-tight" style="color: #1E3A5F">How it works</h2>
      <p class="mt-3 text-center text-base" style="color: #475569">From zero to job-ready in three simple steps</p>
      <div ref="gridRef" class="mt-16 grid gap-10 md:grid-cols-3">
        <div v-for="step in steps" :key="step.num" class="text-center">
          <span class="text-5xl font-extrabold" style="color: #7C3AED">{{ step.num }}</span>
          <h3 class="mt-4 text-xl font-semibold leading-snug" style="color: #1E3A5F">{{ step.title }}</h3>
          <p class="mt-2 text-base leading-relaxed" style="color: #475569">{{ step.desc }}</p>
        </div>
      </div>
      <div class="mt-12 text-center">
        <button class="text-sm font-semibold transition-opacity hover:opacity-70" style="color: #7C3AED" @click="scrollTo('courses')">Browse all courses &rarr;</button>
      </div>
    </div>
  </section>
</template>
