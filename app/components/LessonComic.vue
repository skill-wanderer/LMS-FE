<script setup lang="ts">
import type { LessonComic } from '~/types/course'

const props = defineProps<{ comic: LessonComic }>()

const current = ref(0)
const zoomed = ref(false)
const page = ref<HTMLAnchorElement>()

const imageUrl = (index: number) => `${props.comic.baseUrl}/page-${index + 1}.webp`

function show(index: number) {
  if (index < 0 || index >= props.comic.pages.length) return
  zoomed.value = false
  current.value = index
}

async function toggleZoom(event: MouseEvent) {
  // Let the browser open the full-size page in a new tab.
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const frame = page.value
  if (!frame) return

  const box = frame.getBoundingClientRect()
  zoomed.value = !zoomed.value
  await nextTick()
  if (!zoomed.value || !event.detail) return
  // Keep the panel the reader tapped in view.
  frame.scrollLeft = (event.clientX - box.left) / box.width * frame.scrollWidth - frame.clientWidth / 2
  frame.scrollTop = (event.clientY - box.top) / box.height * frame.scrollHeight - frame.clientHeight / 2
}

function onKeydown(event: KeyboardEvent) {
  // While zoomed, the arrow keys scroll the page.
  if (zoomed.value || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'ArrowLeft') show(current.value - 1)
  if (event.key === 'ArrowRight') show(current.value + 1)
}
</script>

<template>
  <section :aria-label="comic.title" class="text-[#e0e0e0]" @keydown="onKeydown">
    <h2 class="m-0 border-b border-brand-orange/15 pb-2 text-2xl font-bold">&#128172; {{ comic.title }}</h2>
    <p class="mb-4 mt-4 text-[rgba(224,224,224,0.7)]">Tap a panel to zoom in. Tap again to zoom out.</p>

    <a
      ref="page"
      :href="imageUrl(current)"
      target="_blank"
      rel="noopener noreferrer"
      class="block overflow-auto rounded-lg border border-white/10 [contain:inline-size]"
      :class="zoomed ? 'max-h-[65vh] cursor-zoom-out' : 'cursor-zoom-in'"
      :aria-label="`${zoomed ? 'Zoom out' : 'Zoom in'}. ${comic.pages[current]}`"
      @click="toggleZoom"
    >
      <img
        :key="current"
        :src="imageUrl(current)"
        :alt="comic.pages[current]"
        width="2688"
        height="1512"
        loading="lazy"
        class="h-auto"
        :class="zoomed ? 'w-[1250px] max-w-none' : 'w-full'"
      >
    </a>

    <div class="mt-4 flex items-center justify-between gap-2">
      <button type="button" class="btn btn-outline btn-sm disabled:cursor-default disabled:opacity-40" :disabled="current === 0" @click="show(current - 1)">Previous</button>
      <span aria-live="polite" class="text-sm text-[rgba(224,224,224,0.7)]">Page {{ current + 1 }} of {{ comic.pages.length }}</span>
      <button type="button" class="btn btn-outline btn-sm disabled:cursor-default disabled:opacity-40" :disabled="current === comic.pages.length - 1" @click="show(current + 1)">Next</button>
    </div>

    <p v-if="comic.pdfUrl" class="m-0 mt-4 text-sm">
      <a :href="comic.pdfUrl" target="_blank" rel="noopener noreferrer">Download the complete comic (PDF<template v-if="comic.pdfSize">, {{ comic.pdfSize }}</template>)</a>
    </p>
  </section>
</template>
