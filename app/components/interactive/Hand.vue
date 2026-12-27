<script setup lang="ts">
import type { StagePoint } from '~/composables/useStage'

/** A hand that shows what can be dragged where. */
defineProps<{ from: StagePoint, to: StagePoint }>()
</script>

<template>
  <span
    class="stage-hand"
    aria-hidden="true"
    :style="{ '--fx': `${from.x}px`, '--fy': `${from.y}px`, '--tx': `${to.x}px`, '--ty': `${to.y}px` }"
  >
    <Icon name="mdi:hand-pointing-up" />
  </span>
</template>

<style>
.stage-hand {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 45;
  display: grid;
  font-size: 34px;
  color: var(--cream);
  filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.7));
  pointer-events: none;
  opacity: 0;
  animation: stage-hand 3.4s ease-in-out 1s infinite;
}

@keyframes stage-hand {
  0% {
    transform: translate(calc(var(--fx) - 12px), calc(var(--fy) + 14px));
    opacity: 0;
  }
  12%,
  22% {
    transform: translate(calc(var(--fx) - 12px), var(--fy));
    opacity: 1;
  }
  68%,
  78% {
    transform: translate(calc(var(--tx) - 12px), var(--ty));
    opacity: 1;
  }
  90%,
  100% {
    transform: translate(calc(var(--tx) - 12px), calc(var(--ty) + 10px));
    opacity: 0;
  }
}
</style>
