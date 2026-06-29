<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const barRef = ref<HTMLElement | null>(null)
useScrollAnimation(barRef)
</script>

<template>
  <section ref="barRef" class="py-8" style="background-color: #F8FAFC">
    <div class="mx-auto max-w-[1200px] px-4 text-center md:px-6 lg:px-8">
      <p class="text-sm font-medium" style="color: #94A3B8">
        Trusted by teams at
        <span style="color: #475569">Stripe &bull; Intercom &bull; Zapier &bull; Notion &bull; Vercel</span>
      </p>
    </div>
  </section>
</template>
