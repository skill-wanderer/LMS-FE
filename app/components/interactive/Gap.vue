<script setup lang="ts">
/** How much a learner felt they knew, against what they could show. Both run from 0 to 1. */
defineProps<{ felt: number; shown: number; feltLabel: string; shownLabel: string }>()
</script>

<template>
  <dl class="m-0 mb-4 flex flex-col gap-3">
    <div v-for="bar in [
      { label: feltLabel, value: felt, color: 'bg-brand-yellow' },
      { label: shownLabel, value: shown, color: 'bg-brand-orange' },
    ]" :key="bar.label">
      <dt class="mb-1 text-sm">{{ bar.label }}</dt>
      <dd class="m-0 h-3 overflow-hidden rounded bg-white/10">
        <div class="h-full rounded transition-[width] duration-500" :class="bar.color" :style="{ width: `${bar.value * 100}%` }" />
      </dd>
    </div>
  </dl>
</template>
