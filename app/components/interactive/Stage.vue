<script setup lang="ts">
import type { StagePoint, StageZone } from '~/composables/useStage'

const props = defineProps<{
  zones?: StageZone[]
  /** Shows a hand dragging from the first point to the second, until something is picked up. */
  hint?: [StagePoint, StagePoint] | null
}>()
const emit = defineEmits<{ drop: [token: string, zone: string, at: StagePoint] }>()

const { ruler, frame, world, ready, framed, W, H, scale, held, dragging, over, touched, zones, tokens, drop, putDown, listen } = useStageContext()

watchEffect(() => {
  zones.value = props.zones ?? []
})
listen((token, zone, at) => emit('drop', token, zone, at))

// Picked up with a tap or a key: the places it can go become buttons.
const choosing = computed(() => Boolean(held.value) && !dragging.value)

function choose(zone: StageZone, event: MouseEvent) {
  const token = held.value!
  drop(zone.id, { x: zone.x + zone.w / 2, y: zone.y + zone.h / 2 })
  // Pressed with a key, not a pointer: keep the focus on the stage.
  if (event.detail === 0) nextTick(() => {
    const el = tokens.get(token)?.el
    const next = el?.matches(':enabled') ? el : world.value?.querySelector<HTMLElement>('.stage-token:enabled')
    const target = next ?? frame.value
    target?.focus({ preventScroll: true })
  })
}

function cancel() {
  const token = held.value
  putDown()
  if (token) tokens.get(token)?.el.focus({ preventScroll: true })
}
</script>

<template>
  <div>
    <div ref="ruler" />
    <div
      ref="frame"
      tabindex="-1"
      class="stage relative mx-auto overflow-hidden outline-none"
      :class="{ choosing, 'mt-6 rounded-xl': framed }"
      :style="ready ? { width: `${W * scale}px`, height: `${H * scale}px` } : { height: '420px' }"
      @keydown.esc="cancel"
    >
      <div
        v-if="ready"
        ref="world"
        class="absolute left-0 top-0 origin-top-left"
        :style="{ width: `${W}px`, height: `${H}px`, transform: `scale(${scale})` }"
      >
        <svg class="absolute inset-0 h-full w-full overflow-visible" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <slot name="scene" />
        </svg>

        <button
          v-for="zone in zones"
          :key="zone.id"
          type="button"
          class="stage-zone"
          :class="{ open: held, over: over === zone.id }"
          :style="{ left: `${zone.x}px`, top: `${zone.y}px`, width: `${zone.w}px`, height: `${zone.h}px` }"
          :disabled="!choosing"
          :aria-hidden="!choosing"
          :aria-label="`${tokens.get(held ?? '')?.label ?? ''}: put it here, ${zone.label}`"
          @click="choose(zone, $event)"
        />

        <slot />

        <svg class="pointer-events-none absolute inset-0 z-40 h-full w-full overflow-visible" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <slot name="front" />
          <InteractiveSparks />
        </svg>

        <InteractiveHand v-if="hint && !touched" :from="hint[0]" :to="hint[1]" />
      </div>
    </div>
  </div>
</template>

<style>
/* The palette of the lesson artwork. */
.stage {
  --night: #1a1a2e;
  --dusk: #262648;
  --slate: #45456f;
  --mist: #a3a6c7;
  --sea: #22335c;
  --cream: #f7f1e3;
  --skin: #ffe6d0;
  --orange: #ff6b35;
  --ember: #c9491c;
  --sun: #ffd93d;
  --leaf: #7bd389;
  background: var(--night);
  color: var(--cream);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

.stage-zone {
  position: absolute;
  z-index: 5;
  border: 2px dashed transparent;
  border-radius: 18px;
  background: transparent;
  pointer-events: none;
  transition: border-color 0.2s, background-color 0.2s;
}
.stage-zone.open {
  border-color: rgba(247, 241, 227, 0.35);
}
.stage-zone.over {
  border-color: var(--sun);
  background: rgba(255, 217, 61, 0.1);
}
.stage.choosing .stage-zone {
  z-index: 35;
  cursor: pointer;
  pointer-events: auto;
}
.stage.choosing .stage-zone:hover,
.stage.choosing .stage-zone:focus-visible {
  outline: none;
  border-color: var(--sun);
  background: rgba(255, 217, 61, 0.14);
}
.stage.choosing .stage-token:not(.held) {
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .stage *,
  .stage *::before,
  .stage *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
</style>
