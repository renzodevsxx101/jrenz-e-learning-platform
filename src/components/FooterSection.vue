<script setup lang="ts">
function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <footer style="background-color: #1E3A5F">
    <div class="mx-auto max-w-[1200px] px-4 py-16 md:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-4">
        <div>
          <span class="text-2xl font-extrabold tracking-tight text-white">SkillCrest</span>
          <p class="mt-3 text-sm" style="color: #94A3B8">Learn without limits.</p>
          <div class="mt-5 flex gap-3">
            <button class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-opacity hover:opacity-70" style="background-color: rgba(255,255,255,0.1); color: #94A3B8">X</button>
            <button class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-opacity hover:opacity-70" style="background-color: rgba(255,255,255,0.1); color: #94A3B8">in</button>
            <button class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-opacity hover:opacity-70" style="background-color: rgba(255,255,255,0.1); color: #94A3B8">f</button>
            <button class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-opacity hover:opacity-70" style="background-color: rgba(255,255,255,0.1); color: #94A3B8">yt</button>
          </div>
        </div>
        <div>
          <h4 class="mb-4 text-sm font-semibold text-white">Courses</h4>
          <ul class="space-y-2 text-sm" style="color: #94A3B8">
            <li><button class="transition-colors hover:text-white" @click="scrollTo('courses')">Design</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('courses')">Engineering</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('courses')">Data Science</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('courses')">Business</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('courses')">Motion Design</button></li>
          </ul>
        </div>
        <div>
          <h4 class="mb-4 text-sm font-semibold text-white">Company</h4>
          <ul class="space-y-2 text-sm" style="color: #94A3B8">
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">About</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Blog</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Careers</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Press</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Partners</button></li>
          </ul>
        </div>
        <div>
          <h4 class="mb-4 text-sm font-semibold text-white">Support</h4>
          <ul class="space-y-2 text-sm" style="color: #94A3B8">
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Help Center</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Contact Us</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Refund Policy</button></li>
            <li><button class="transition-colors hover:text-white" @click="scrollTo('pricing')">Accessibility</button></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10 py-6">
      <div class="mx-auto max-w-[1200px] px-4 text-center text-sm md:px-6 lg:px-8" style="color: #94A3B8">
        &copy; 2026 SkillCrest, Inc. All rights reserved.
      </div>
    </div>
  </footer>
</template>
