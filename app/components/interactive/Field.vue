<script setup lang="ts">
defineProps<{
  label: string
  placeholder?: string
  rows?: number
  type?: 'text' | 'date'
}>()
const model = defineModel<string>({ required: true })
const id = useId()

const control = 'mt-1.5 block w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-base text-[#e0e0e0] placeholder:text-[rgba(224,224,224,0.45)] focus:border-brand-orange/50 focus:outline-none focus:ring-2 focus:ring-brand-orange/50'
</script>

<template>
  <div>
    <label :for="id" class="text-[0.95rem] font-medium text-[#e0e0e0]">{{ label }}</label>
    <textarea v-if="rows" :id="id" v-model="model" :rows="rows" :placeholder="placeholder" :class="control" />
    <input
      v-else
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      autocomplete="off"
      :class="[control, type === 'date' && 'max-w-[220px] [color-scheme:dark]']"
    >
  </div>
</template>
