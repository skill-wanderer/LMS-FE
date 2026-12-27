<script setup lang="ts">
defineProps<{
  title: string
  intro: string
  /** What just happened, or what to do next. Shown under the stage and read out by screen readers. */
  say: string
}>()

const { world, calm } = useStageContext()

/** On a small screen the buttons sit far below the top of the picture. Go back up, so that what they start can be seen. */
function reveal() {
  const top = world.value?.getBoundingClientRect().top ?? 0
  if (top < 0) window.scrollBy({ top: top - 60, behavior: calm.value ? 'instant' : 'smooth' })
}
</script>

<template>
  <section :aria-label="title" class="text-[#e0e0e0]">
    <h2 class="m-0 border-b border-brand-orange/15 pb-2 text-2xl font-bold">&#129513; {{ title }}</h2>
    <p class="mb-5 mt-4 max-w-[65ch] leading-relaxed text-[rgba(224,224,224,0.8)]">{{ intro }}</p>

    <!-- As wide as the lesson card on phones and tablets: undoes the padding of LessonFormatPanels. -->
    <div class="-mx-4 overflow-hidden border-y border-white/10 bg-[#14142a] sm:-mx-6 md:-mx-8 xl:mx-0 xl:rounded-2xl xl:border-x">
      <slot />
      <div class="border-t border-white/10 px-4 py-4 sm:px-6">
        <p role="status" class="m-0 min-h-[6.2rem] leading-relaxed sm:min-h-[3.3rem]">
          <Transition name="say" mode="out-in"><span :key="say" class="block">{{ say }}</span></Transition>
        </p>
        <div class="scene-actions mt-3 flex min-h-[42px] flex-wrap gap-3" @click="reveal">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.scene-actions .btn-outline {
  border: 1px solid rgba(255, 107, 53, 0.45);
}
.scene-actions .btn:disabled {
  cursor: default;
  opacity: 0.4;
  pointer-events: none;
}
.say-enter-active,
.say-leave-active {
  transition: opacity 0.18s, transform 0.18s;
}
.say-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.say-leave-to {
  opacity: 0;
}
</style>
