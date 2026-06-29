<script setup lang="ts">
import { ref } from 'vue'
import { Check } from '@lucide/vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const gridRef = ref<HTMLElement | null>(null)
useScrollAnimation(gridRef, { stagger: 0.2 })

const tiers = [
  {
    name: 'Free',
    price: '0',
    period: '/mo',
    desc: 'Get started with the basics',
    features: ['5 free lessons', 'Community access', 'Basic quizzes'],
    cta: 'Get started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: '/mo',
    desc: 'For serious learners',
    features: ['Unlimited courses', 'Certificates', 'Projects & portfolio', 'Priority support'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Teams',
    price: '99',
    period: '/mo',
    desc: 'For organizations',
    features: ['All Pro features', 'Team dashboards', 'Custom learning paths', 'Analytics & reports'],
    cta: 'Contact Sales',
    popular: false,
  },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="pricing" class="py-24 md:py-24" style="background-color: #F8FAFC">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
      <h2 class="mb-16 text-center text-4xl font-bold leading-tight" style="color: #1E3A5F">Simple, transparent pricing</h2>
      <div ref="gridRef" class="grid gap-8 md:grid-cols-3 items-start">
        <div
          v-for="tier in tiers"
          :key="tier.name"
          class="relative rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          :class="{ 'ring-2 ring-[#7C3AED] ring-offset-2 scale-105 md:scale-105': tier.popular }"
        >
          <div v-if="tier.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold text-white" style="background-color: #F59E0B">
            Most popular
          </div>
          <h3 class="text-xl font-semibold" style="color: #1E3A5F">{{ tier.name }}</h3>
          <p class="mt-1 text-sm" style="color: #475569">{{ tier.desc }}</p>
          <div class="mt-6 flex items-baseline gap-1">
            <span class="text-4xl font-extrabold" style="color: #1E3A5F">${{ tier.price }}</span>
            <span class="text-sm" style="color: #94A3B8">{{ tier.period }}</span>
          </div>
          <ul class="mt-6 space-y-3">
            <li v-for="feature in tier.features" :key="feature" class="flex items-start gap-2 text-sm" style="color: #475569">
              <Check class="mt-0.5 h-4 w-4 shrink-0" style="color: #7C3AED" />
              {{ feature }}
            </li>
          </ul>
          <button
            class="mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
            :style="{ backgroundColor: tier.popular ? '#7C3AED' : '#1E3A5F' }"
            @click="scrollTo('pricing')"
          >
            {{ tier.cta }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
