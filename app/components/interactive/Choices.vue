<script setup lang="ts" generic="T extends string | number">
defineProps<{
  label: string
  options: { value: T; label: string }[]
  hideLabel?: boolean
}>()
const model = defineModel<T | null>({ required: true })
const name = useId()
</script>

<template>
  <fieldset class="m-0 min-w-0 border-0 p-0">
    <legend :class="hideLabel ? 'sr-only' : 'mb-2 p-0 text-[0.95rem] font-medium text-[#e0e0e0]'">{{ label }}</legend>
    <div class="flex flex-wrap gap-2">
      <label
        v-for="option in options"
        :key="option.value"
        class="relative cursor-pointer rounded-lg border px-3.5 py-2 text-[0.92rem] leading-snug transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-orange/70"
        :class="model === option.value
          ? 'border-brand-orange bg-brand-orange/15 text-white'
          : 'border-white/10 bg-white/[0.03] text-[rgba(224,224,224,0.8)] hover:border-brand-orange/40'"
      >
        <input v-model="model" type="radio" :name="name" :value="option.value" class="sr-only">
        {{ option.label }}
      </label>
    </div>
  </fieldset>
</template>
