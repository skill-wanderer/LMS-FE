<script setup lang="ts">
import type { InteractiveName, Lesson } from '~/types/course'

/**
 * The Comic and Interactive tabs of a lesson. The tab buttons sit in the lesson
 * HTML (see addFormatTabs) and show a panel by its data-content, wherever it is.
 */
const props = defineProps<{ lesson: Lesson }>()

const interactives: Record<InteractiveName, Component> = {
  'teacher-jobs': defineAsyncComponent(() => import('./interactive/TeacherJobs.vue')),
  'missed-episode': defineAsyncComponent(() => import('./interactive/MissedEpisode.vue')),
  'shelf-life': defineAsyncComponent(() => import('./interactive/ShelfLife.vue')),
  'ask-well': defineAsyncComponent(() => import('./interactive/AskWell.vue')),
  'method-mix': defineAsyncComponent(() => import('./interactive/MethodMix.vue')),
  'ship-log': defineAsyncComponent(() => import('./interactive/ShipLog.vue')),
  'weigh-anchor': defineAsyncComponent(() => import('./interactive/WeighAnchor.vue')),
  'better-method': defineAsyncComponent(() => import('./interactive/BetterMethod.vue')),
  'video-gap': defineAsyncComponent(() => import('./interactive/VideoGap.vue')),
  'book-recall': defineAsyncComponent(() => import('./interactive/BookRecall.vue')),
}
const exercise = computed(() => props.lesson.interactive && interactives[props.lesson.interactive])

function openExercise() {
  const tab = document.querySelector<HTMLElement>('.format-tab[data-format="interactive"]')
  tab?.click()
  tab?.focus({ preventScroll: true })
  document.querySelector('.format-tabs')?.scrollIntoView()
}
</script>

<template>
  <!-- Pulled up over the bottom padding of the lesson HTML, so panels start where the other formats do. -->
  <div v-if="lesson.comic || exercise" class="-mt-4 px-4 pb-4 sm:-mt-6 sm:px-6 sm:pb-6 md:-mt-8 md:px-8 md:pb-8">
    <div v-if="lesson.comic" class="format-content" data-content="comic" style="display:none">
      <LessonComic :comic="lesson.comic" />
    </div>

    <template v-if="exercise">
      <div class="format-content" data-content="interactive" style="display:none">
        <component :is="exercise" />
      </div>

      <div class="invitation mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
        <p class="m-0 font-semibold">Finished? Try this lesson on something of your own.</p>
        <button type="button" class="btn btn-primary btn-sm" @click="openExercise">Open the exercise</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* The tabs show a panel by setting its inline style, so this hides the invitation inside the exercise. */
.format-content[style*="block"] + .invitation {
  display: none;
}
</style>
