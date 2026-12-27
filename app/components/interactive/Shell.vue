<script setup lang="ts">
defineProps<{ title: string; intro: string }>()
const emit = defineEmits<{ clear: [] }>()

const confirming = ref(false)

function clear() {
  emit('clear')
  confirming.value = false
}
</script>

<template>
  <section :aria-label="title" class="text-[#e0e0e0]">
    <h2 class="m-0 border-b border-brand-orange/15 pb-2 text-2xl font-bold">&#129513; {{ title }}</h2>
    <p class="mb-8 mt-4 max-w-[65ch] leading-relaxed text-[rgba(224,224,224,0.8)]">{{ intro }}</p>

    <div class="flex flex-col gap-8">
      <slot />
    </div>

    <footer class="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/[0.06] pt-4 text-sm text-[rgba(224,224,224,0.6)]">
      <span>Your answers are saved in this browser only.</span>
      <button v-if="!confirming" type="button" class="link-button" @click="confirming = true">Clear my answers</button>
      <span v-else class="flex items-center gap-4">
        <button type="button" class="link-button text-semantic-failure" @click="clear">Yes, clear them</button>
        <button type="button" class="link-button" @click="confirming = false">Keep them</button>
      </span>
    </footer>
  </section>
</template>

<style scoped>
.link-button {
  @apply cursor-pointer border-none bg-transparent px-0 py-2 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand-orange;
}
</style>
