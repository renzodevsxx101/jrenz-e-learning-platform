<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X, ChevronDown } from '@lucide/vue'

const mobileOpen = ref(false)
const dropdownOpen = ref(false)

const courseLinks = [
  'Design', 'Engineering', 'Data Science', 'Business', 'Motion Design'
]

function scrollTo(id: string) {
  mobileOpen.value = false
  dropdownOpen.value = false
  if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <nav class="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 md:px-6 lg:px-8">
      <button class="text-2xl font-extrabold tracking-tight" style="color: #1E3A5F" @click="scrollTo('top')">SkillCrest</button>

      <div class="hidden items-center gap-8 md:flex">
        <div class="group relative">
          <button
            class="flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-70"
            style="color: #1E3A5F"
            @click="scrollTo('courses')"
          >
            Explore Courses
            <ChevronDown class="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
          </button>
          <div
            class="invisible absolute left-0 top-full w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-lg opacity-0 transition-all group-hover:visible group-hover:opacity-100"
            style="margin-top: 0; top: calc(100% - 8px); padding-top: 8px;"
          >
            <button
              v-for="link in courseLinks"
              :key="link"
              class="block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-violet-50"
              style="color: #1E3A5F"
              @click="scrollTo('courses')"
            >
              {{ link }}
            </button>
          </div>
        </div>
        <button class="text-sm font-medium transition-opacity hover:opacity-70" style="color: #1E3A5F" @click="scrollTo('testimonials')">For Business</button>
        <button class="text-sm font-medium transition-opacity hover:opacity-70" style="color: #1E3A5F" @click="scrollTo('instructors')">Teach on SkillCrest</button>
        <button class="text-sm font-medium transition-opacity hover:opacity-70" style="color: #1E3A5F" @click="scrollTo('pricing')">Pricing</button>
      </div>

      <div class="flex items-center gap-4">
        <button class="hidden text-sm font-medium md:inline transition-opacity hover:opacity-70" style="color: #1E3A5F" @click="scrollTo('pricing')">Log In</button>
        <button class="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90" style="background-color: #7C3AED" @click="scrollTo('pricing')">Start Free Trial</button>
        <button class="md:hidden" @click="mobileOpen = !mobileOpen" style="color: #1E3A5F">
          <Menu v-if="!mobileOpen" class="h-6 w-6" />
          <X v-else class="h-6 w-6" />
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="border-t border-slate-100 px-4 pb-4 pt-2 md:hidden">
      <div class="flex flex-col gap-3">
        <button class="text-left text-sm font-medium" style="color: #1E3A5F" @click="scrollTo('courses')">Explore Courses</button>
        <button class="text-left text-sm font-medium" style="color: #1E3A5F" @click="scrollTo('testimonials')">For Business</button>
        <button class="text-left text-sm font-medium" style="color: #1E3A5F" @click="scrollTo('instructors')">Teach on SkillCrest</button>
        <button class="text-left text-sm font-medium" style="color: #1E3A5F" @click="scrollTo('pricing')">Pricing</button>
        <button class="text-left text-sm font-medium" style="color: #1E3A5F" @click="scrollTo('pricing')">Log In</button>
      </div>
    </div>
  </nav>
</template>
