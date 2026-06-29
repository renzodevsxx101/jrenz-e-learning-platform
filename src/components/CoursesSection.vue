<script setup lang="ts">
import { ref } from 'vue'
import { Star } from '@lucide/vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const gridRef = ref<HTMLElement | null>(null)
useScrollAnimation(gridRef, { stagger: 0.12 })

const courses = [
  { category: 'Design', title: 'UI/UX Design Fundamentals', instructor: 'Janet Kim', rating: 4.8, reviews: 2400, price: 199, sale: 79 },
  { category: 'Engineering', title: 'Full-Stack JavaScript Bootcamp', instructor: 'Marcos Velez', rating: 4.9, reviews: 1800, price: 249, sale: 99 },
  { category: 'Data Science', title: 'Data Science with Python', instructor: 'Dr. Aisha Patel', rating: 4.8, reviews: 3200, price: 199, sale: 79 },
  { category: 'Business', title: 'Product Management 101', instructor: 'Ryan O\'Brien', rating: 4.7, reviews: 1500, price: 149, sale: 59 },
  { category: 'Design', title: 'Motion Design in After Effects', instructor: 'Lina Choi', rating: 4.9, reviews: 980, price: 179, sale: 69 },
  { category: 'Engineering', title: 'AWS Solutions Architect Prep', instructor: 'Tom Adler', rating: 4.8, reviews: 2100, price: 229, sale: 89 },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="courses" class="py-24 md:py-24" style="background-color: #F8FAFC">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <div class="flex items-end justify-between mb-12">
        <h2 class="text-4xl font-bold leading-tight" style="color: #1E3A5F">Popular courses</h2>
        <button class="hidden text-sm font-semibold md:inline transition-opacity hover:opacity-70" style="color: #7C3AED" @click="scrollTo('courses')">View all &rarr;</button>
      </div>
      <div ref="gridRef" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="course in courses"
          :key="course.title"
          class="rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <span class="inline-block rounded-full px-3 py-1 text-xs font-semibold" style="background-color: #FEF3C7; color: #92400E">
            {{ course.category }}
          </span>
          <h3 class="mt-3 text-xl font-semibold leading-snug" style="color: #1E3A5F">{{ course.title }}</h3>
          <p class="mt-1 text-sm" style="color: #94A3B8">{{ course.instructor }}</p>
          <div class="mt-3 flex items-center gap-1 text-sm">
            <Star class="h-4 w-4" style="color: #F59E0B" fill="#F59E0B" />
            <span class="font-medium" style="color: #1E3A5F">{{ course.rating }}</span>
            <span style="color: #94A3B8">({{ (course.reviews / 1000).toFixed(1) }}k reviews)</span>
          </div>
          <div class="mt-4 flex items-center gap-2">
            <span class="text-lg font-bold" style="color: #1E3A5F">${{ course.sale }}</span>
            <span class="text-sm line-through" style="color: #94A3B8">${{ course.price }}</span>
          </div>
          <button
            class="enroll-btn mt-4 block w-full rounded-lg border py-2.5 text-center text-sm font-semibold transition-colors"
            :style="{ borderColor: '#7C3AED', color: '#7C3AED' }"
            @click="scrollTo('pricing')"
          >
            Enroll Now
          </button>
        </div>
      </div>
      <div class="mt-8 text-center md:hidden">
        <button class="text-sm font-semibold transition-opacity hover:opacity-70" style="color: #7C3AED" @click="scrollTo('courses')">View all &rarr;</button>
      </div>
    </div>
  </section>
</template>
