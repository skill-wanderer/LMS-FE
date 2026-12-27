<script setup lang="ts">
defineProps<{ text: string; label: string; disabled?: boolean }>()
const { copy, copied } = useClipboard({ legacy: true })
</script>

<template>
  <button type="button" class="btn btn-primary btn-sm self-start disabled:cursor-default disabled:opacity-40" :disabled="disabled" @click="copy(text)">
    <Icon :name="copied ? 'mdi:check' : 'mdi:content-copy'" />
    <span aria-live="polite">{{ copied ? 'Copied' : label }}</span>
  </button>
</template>
