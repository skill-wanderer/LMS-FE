<script setup lang="ts">
/** The small ship from the lesson artwork, seen from the side. Its waterline is at (x, y). */
withDefaults(defineProps<{
  x: number
  y: number
  size?: number
  /** How far the sails are up, from 0 to 1. */
  sail?: number
  tilt?: number
}>(), { size: 1, sail: 1, tilt: 0 })
</script>

<template>
  <g :transform="`translate(${x} ${y}) rotate(${tilt}) scale(${size})`">
    <path d="M2 -18V-132" stroke="var(--cream)" stroke-width="4.500" stroke-linecap="round" />
    <path d="M2 -28H56" stroke="var(--cream)" stroke-width="4" stroke-linecap="round" />
    <g :transform="`translate(0 -126) scale(1 ${Math.max(sail, 0.04)})`">
      <path d="M7 0Q58 52 53 93H7z" fill="var(--orange)" />
      <path d="M-3 6Q-20 62 -50 93H-3z" fill="var(--cream)" />
    </g>
    <path d="M2 -132q12 -6 22 1l-6 5l6 6q-10 -5 -22 0z" fill="var(--orange)" />
    <g transform="translate(-34 -16)"><InteractivePerson :x="0" :y="0" :size="0.4" :pose="sail > 0.5 ? 'wave' : 'reach'" /></g>
    <path d="M-68 -18H72Q64 8 44 16H-40Q-60 8 -68 -18z" fill="var(--cream)" />
    <path d="M-66 -10H69.500L66 -1H-62z" fill="var(--orange)" />
  </g>
</template>
