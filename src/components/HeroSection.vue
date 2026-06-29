<script setup lang="ts">
import { ref } from 'vue'
import { Play } from '@lucide/vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'

const heroRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const videoPlaying = ref(false)
useScrollAnimation(heroRef, { stagger: 0.2 })

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function toggleVideo() {
  if (!videoRef.value) return
  if (videoRef.value.paused) {
    videoRef.value.play()
    videoPlaying.value = true
  } else {
    videoRef.value.pause()
    videoPlaying.value = false
  }
}
</script>

<template>
  <section ref="heroRef" class="bg-white">
    <div class="mx-auto max-w-[1200px] px-4 py-24 md:px-6 lg:px-8">
      <div class="grid items-center gap-12 md:grid-cols-2">
        <div class="space-y-6">
          <span class="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide" style="color: #92400E">
            New: AI-powered course recommendations
          </span>
          <h1 class="text-5xl font-extrabold leading-tight md:text-6xl" style="color: #1E3A5F">
            Learn from the best, build your future
          </h1>
          <p class="text-base leading-relaxed" style="color: #475569">
            Live and on-demand courses taught by industry experts. Join 50,000+ learners already growing with SkillCrest.
          </p>
          <div class="flex flex-wrap items-center gap-4">
            <button class="rounded-full px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90" style="background-color: #7C3AED" @click="scrollTo('pricing')">
              Start Free Trial
            </button>
            <button class="flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70" style="color: #1E3A5F" @click="toggleVideo">
              <Play class="h-4 w-4" /> {{ videoPlaying ? 'Pause' : 'Watch Demo' }}
            </button>
          </div>
          <p class="text-xs" style="color: #94A3B8">No credit card required &middot; 7-day free trial &middot; Cancel anytime</p>
        </div>
        <div class="relative flex items-center justify-center">
          <div class="w-full overflow-hidden rounded-2xl shadow-xl" style="background-color: #1E3A5F">
            <div class="flex h-8 items-center gap-1.5 px-4" style="background-color: #152B45">
              <span class="h-2.5 w-2.5 rounded-full bg-red-400"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-yellow-400"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-green-400"></span>
            </div>
            <div class="flex" style="background-color: #F8FAFC">
              <div class="hidden w-1/3 p-3 sm:block" style="background-color: #FFFFFF">
                <div class="flex items-center gap-2 border-b border-slate-100 pb-2 mb-2">
                  <div class="h-5 w-5 rounded" style="background-color: #7C3AED"></div>
                  <span class="text-[10px] font-bold" style="color: #1E3A5F">SkillCrest</span>
                </div>
                <div v-for="item in ['Dashboard', 'My Courses', 'Progress', 'Certificates']" :key="item" class="mb-1 rounded-md px-2 py-1.5 text-[10px] font-medium" :class="item === 'My Courses' ? 'bg-violet-50 text-violet-700' : 'text-slate-400'">
                  {{ item }}
                </div>
              </div>
              <div class="w-full p-3 sm:w-2/3">
                <div class="relative mb-2 flex items-center justify-center overflow-hidden rounded-lg" style="background-color: #0F1F35">
                  <video
                    ref="videoRef"
                    class="h-full w-full object-cover"
                    muted
                    loop
                    playsinline
                    preload="metadata"
                    src="/video/demo.mp4"
                    @click="toggleVideo"
                  ></video>
                  <div
                    v-if="!videoPlaying"
                    class="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30 transition-opacity hover:bg-black/40"
                    @click="toggleVideo"
                  >
                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg">
                      <Play class="h-5 w-5" style="color: #7C3AED" fill="#7C3AED" />
                    </div>
                  </div>
                  <span class="absolute bottom-1.5 right-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px] text-white">01:24</span>
                </div>
                <p class="text-[11px] font-semibold truncate" style="color: #1E3A5F">UI/UX Design Fundamentals — Course Preview</p>
                <div class="mt-1.5 h-1.5 w-full rounded-full" style="background-color: #E2E8F0">
                  <div class="h-1.5 w-3/5 rounded-full" style="background-color: #7C3AED"></div>
                </div>
                <div class="mt-2 flex gap-1.5">
                  <div v-for="i in 3" :key="i" class="h-8 flex-1 rounded-md" :style="{ backgroundColor: i === 1 ? '#7C3AED' : '#E2E8F0' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
