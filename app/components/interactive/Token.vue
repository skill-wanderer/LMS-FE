<script setup lang="ts">
import type { StageBody, StagePoint } from '~/composables/useStage'

/**
 * Something on the stage that can be dragged.
 * Without dragging: tap it, or press Enter on it, then do the same on the place where it should go.
 */
const props = withDefaults(defineProps<{
  id: string
  /** Read out by screen readers. */
  label: string
  /** Where its middle belongs. It moves there whenever this changes. */
  x: number
  y: number
  /** Where it comes from when it first appears. */
  from?: StagePoint
  /** Falls and bounces into place instead of gliding. */
  falls?: boolean
  /** Lags behind the hand. */
  heavy?: boolean
  /** Is moved around freely, not put into a zone. A tap does not pick it up. */
  free?: boolean
  /** Only moves sideways. */
  level?: boolean
  disabled?: boolean
}>(), { from: undefined })
const emit = defineEmits<{
  /** The middle of the token while it is dragged, and how far the hand has moved it. */
  move: [at: StagePoint, by: StagePoint]
  release: [at: StagePoint]
}>()

const { calm, held, dragging, over, tokens, bodies, toStage, scrollAt, zoneAt, pickUp, putDown, drop } = useStageContext()

const el = ref<HTMLButtonElement>()
const isHeld = computed(() => held.value === props.id)

let drawn = ''
const body: StageBody = {
  x: props.from?.x ?? props.x,
  y: props.from?.y ?? props.y,
  vx: 0,
  vy: 0,
  tilt: 0,
  home: () => props,
  falls: () => props.falls,
  hand: null,
  follow: (dt) => {
    if (grab?.moved && scrollAt(grab.at.clientY, dt)) reach()
  },
  grip: props.heavy ? 9 : 45,
  draw: () => {
    const transform = `translate3d(${body.x.toFixed(2)}px, ${body.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${body.tilt.toFixed(2)}deg)`
    if (!el.value || transform === drawn) return
    drawn = transform
    el.value.style.transform = transform
  },
}

onMounted(() => {
  body.draw()
  bodies.add(body)
})
watchPostEffect(() => {
  if (el.value) tokens.set(props.id, { el: el.value, label: props.label })
})
onBeforeUnmount(() => {
  bodies.delete(body)
  tokens.delete(props.id)
  if (isHeld.value) putDown()
})

// ---- Dragging
let grab: { x: number, y: number, dx: number, dy: number, from: StagePoint, at: { clientX: number, clientY: number }, moved: boolean } | null = null
let justDragged = false

function down(event: PointerEvent) {
  if (event.button !== 0) return
  justDragged = false
  el.value!.setPointerCapture(event.pointerId)
  const at = toStage(event)
  grab = { x: event.clientX, y: event.clientY, dx: body.x - at.x, dy: body.y - at.y, from: { x: body.x, y: body.y }, at: event, moved: false }
}

function drag(event: PointerEvent) {
  if (!grab) return
  if (!grab.moved) {
    if (Math.hypot(event.clientX - grab.x, event.clientY - grab.y) < 5) return
    grab.moved = true
    pickUp(props.id, true)
  }
  grab.at = event
  reach()
}

/** Put the hand where the pointer is. */
function reach() {
  if (!grab) return
  const at = toStage(grab.at)
  body.hand = { x: at.x + grab.dx, y: props.level ? props.y : at.y + grab.dy }
  over.value = zoneAt(at)
  emit('move', body.hand, { x: body.hand.x - grab.from.x, y: body.hand.y - grab.from.y })
}

function up(event: PointerEvent) {
  if (grab?.moved && body.hand) {
    justDragged = true
    const at = body.hand
    body.hand = null
    if (calm.value) Object.assign(body, at)
    const zone = zoneAt(toStage(event))
    emit('release', at)
    drop(zone, at)
  }
  grab = null
}

/** The browser took the pointer away in the middle of a drag. */
function cancel() {
  if (!grab) return
  body.hand = null
  grab = null
  if (dragging.value && isHeld.value) putDown()
}

function tap(event: MouseEvent) {
  if (justDragged) {
    justDragged = false
    return
  }
  if (props.free) return
  if (isHeld.value) return putDown()
  pickUp(props.id, false)
  // Picked up with a key: go straight to the first place it can be put.
  if (event.detail === 0) nextTick(() => document.querySelector<HTMLElement>('.stage-zone:enabled')?.focus({ preventScroll: true }))
}
</script>

<template>
  <button
    ref="el"
    type="button"
    class="stage-token"
    :class="{ held: isHeld }"
    :disabled="disabled"
    :aria-label="label"
    :aria-pressed="free ? undefined : isHeld && !dragging"
    @pointerdown="down"
    @pointermove="drag"
    @pointerup="up"
    @pointercancel="cancel"
    @lostpointercapture="cancel"
    @click="tap"
  >
    <span class="stage-token-body"><slot :held="isHeld" /></span>
  </button>
</template>

<style>
.stage-token {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 10;
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: 1.25;
  cursor: grab;
  touch-action: none;
  will-change: transform;
}
.stage-token:disabled {
  cursor: default;
  touch-action: auto;
  pointer-events: none;
}
.stage-token.held {
  z-index: 30;
  cursor: grabbing;
}
.stage-token:focus-visible {
  outline: none;
}
.stage-token-body {
  display: block;
  transition: transform 0.18s ease, filter 0.18s ease;
  animation: stage-pop 0.4s cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
}
.stage-token:enabled:hover .stage-token-body {
  transform: translateY(-2px);
}
.stage-token.held .stage-token-body {
  transform: scale(1.1);
  filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.45));
}
.stage-token:focus-visible .stage-token-body {
  outline: 3px solid var(--sun);
  outline-offset: 4px;
  border-radius: 14px;
}

@keyframes stage-pop {
  from {
    transform: scale(0.4);
    opacity: 0;
  }
}
</style>
