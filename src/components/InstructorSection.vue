<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const gridRef = ref<HTMLElement | null>(null)
useScrollAnimation(gridRef, { stagger: 0.2 })

const instructors = [
  {
    initials: 'AP',
    name: 'Dr. Aisha Patel',
    role: 'Lead Data Scientist at Google',
    bio: 'Making complex data concepts simple for everyone.',
  },
  {
    initials: 'MV',
    name: 'Marcos Velez',
    role: 'Senior Engineer at Vercel',
    bio: 'I teach the stack I use every day to ship production apps.',
  },
  {
    initials: 'LC',
    name: 'Lina Choi',
    role: 'Motion Designer at Airbnb',
    bio: 'Bring your creative ideas to life with motion.',
  },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="instructors" class="bg-white py-24 md:py-24">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <h2 class="mb-16 text-center text-4xl font-bold leading-tight" style="color: #1E3A5F">Learn from industry experts</h2>
      <div ref="gridRef" class="grid gap-10 md:grid-cols-3">
        <div v-for="instructor in instructors" :key="instructor.name" class="text-center">
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full" style="background-color: #F3E8FF">
            <span class="text-lg font-bold" style="color: #7C3AED">{{ instructor.initials }}</span>
          </div>
          <h3 class="mt-4 text-xl font-semibold leading-snug" style="color: #1E3A5F">{{ instructor.name }}</h3>
          <p class="mt-1 text-sm" style="color: #94A3B8">{{ instructor.role }}</p>
          <p class="mt-2 text-base leading-relaxed" style="color: #475569">{{ instructor.bio }}</p>
          <button class="mt-3 inline-block text-sm font-semibold transition-opacity hover:opacity-70" style="color: #7C3AED" @click="scrollTo('courses')">View courses &rarr;</button>
        </div>
      </div>
    </div>
  </section>
</template>
