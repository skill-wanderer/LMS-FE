<script setup lang="ts">
defineProps<{ n?: number; title: string; hint?: string }>()
</script>

<template>
  <div>
    <h3 class="m-0 flex items-baseline gap-3 text-lg font-semibold text-[#e0e0e0]">
      <span v-if="n" class="shrink-0 text-brand-orange">{{ n }}.</span>
      {{ title }}
    </h3>
    <p v-if="hint" class="m-0 mt-1 max-w-[65ch] text-[0.95rem] leading-relaxed text-[rgba(224,224,224,0.65)]">{{ hint }}</p>
    <div class="mt-4 flex flex-col gap-4">
      <slot />
    </div>
  </div>
</template>
