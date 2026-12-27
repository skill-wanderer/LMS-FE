<script setup lang="ts">
/** Someone from the lesson artwork, drawn in code so that they can move. Their feet are at (x, y). */
const props = withDefaults(defineProps<{
  x: number
  y: number
  size?: number
  flip?: boolean
  look?: 'you' | 'expert'
  pose?: 'stand' | 'wave' | 'cheer' | 'reach' | 'aim' | 'shrug' | 'slump' | 'hold'
  mood?: 'happy' | 'sad' | 'calm' | 'oh'
  /** Distance walked so far, in stage units. The legs move while this changes. */
  walked?: number | null
}>(), { size: 1, look: 'you', pose: 'stand', mood: 'happy', walked: null })

type Limb = [upper: number, lower: number]
const POSES: Record<NonNullable<typeof props.pose>, { left: Limb, right: Limb, head?: number }> = {
  stand: { left: [10, -6], right: [-10, 6] },
  wave: { left: [10, -6], right: [-140, -25] },
  cheer: { left: [150, 15], right: [-150, -15] },
  reach: { left: [-50, -25], right: [-80, -10] },
  aim: { left: [12, -8], right: [-72, -112] },
  shrug: { left: [28, 95], right: [-28, -95] },
  slump: { left: [2, -4], right: [-2, 4], head: 9 },
  hold: { left: [-18, -78], right: [18, 78] },
}

const LOOKS = {
  you: { shirt: 'var(--orange)', legs: 'var(--cream)', hair: '#3a2436', shoe: 'var(--ember)' },
  expert: { shirt: 'var(--cream)', legs: 'var(--orange)', hair: '#8b8fb5', shoe: 'var(--cream)' },
}
const MOUTHS = {
  happy: 'M-4 -103q4 4.5 8 0',
  sad: 'M-4 -100.5q4 -4 8 0',
  calm: 'M-3 -101.5h6',
  oh: 'M-2 -102a2 2.4 0 1 0 4 0a2 2.4 0 1 0 -4 0',
}

const colors = computed(() => LOOKS[props.look])
const pose = computed(() => {
  if (props.walked === null) return { ...POSES[props.pose], legs: [[3, 0], [-3, 0]] as Limb[], lift: 0 }
  const step = props.walked / 11
  const swing = Math.sin(step) * 27
  const knee = (phase: number) => Math.max(0, Math.sin(step + phase)) * 34
  return {
    left: [-swing * 0.9, -14] as Limb,
    right: [swing * 0.9, -14] as Limb,
    head: 0,
    legs: [[swing, knee(-1.2)], [-swing, knee(1.9)]] as Limb[],
    lift: Math.abs(Math.cos(step)) * 2,
  }
})
const turn = (degrees: number) => ({ transform: `rotate(${degrees}deg)` })
</script>

<template>
  <g :transform="`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`" :class="{ walking: walked !== null }">
    <ellipse cx="0" cy="1" rx="19" ry="3.5" fill="#000" opacity=".28" />
    <g :transform="`translate(0 ${-pose.lift})`">
      <g v-for="(leg, i) in pose.legs" :key="i" :transform="`translate(${i ? 6.5 : -6.5} -50)`">
        <g class="limb" :style="turn(leg[0])" fill="none" :stroke="colors.legs" stroke-width="10.5" stroke-linecap="round">
          <path d="M0 0v22" />
          <g transform="translate(0 22)">
            <g class="limb" :style="turn(leg[1])">
              <path d="M0 0v20" />
              <path d="M-5.5 27.5q0 -6.5 6 -6.5q7.500 0 8.500 6.500z" :fill="colors.shoe" stroke="none" />
            </g>
          </g>
        </g>
      </g>

      <path d="M-15.500 -82q0 -11 11 -11h9q11 0 11 11v35h-31z" :fill="colors.shirt" />
      <path d="M-4 -98h8v7q-4 3.500 -8 0z" fill="var(--skin)" />

      <g class="limb" :style="turn(pose.head ?? 0)" style="transform-origin: 0 -92px">
        <circle cx="0" cy="-107" r="12.500" fill="var(--skin)" />
        <path v-if="look === 'you'" d="M-13 -105.500q-2.500 -15.500 11 -16.500q4 -3 9 .5q7.500 2 6.500 15.500q-2 -5 -4.500 -7.500q-9 2.500 -16 -1q-3.500 3 -6 9z" :fill="colors.hair" />
        <path v-else d="M-13 -104q-2 -17 13 -17q15 0 13 17q-1.500 -7 -5 -10.500q-8 3 -16 0q-3.500 3.500 -5 10.500z" :fill="colors.hair" />
        <g fill="var(--night)">
          <circle cx="-4.300" cy="-107.500" r="1.500" /><circle cx="4.300" cy="-107.500" r="1.500" />
        </g>
        <path :d="MOUTHS[mood]" fill="none" stroke="var(--night)" stroke-width="1.600" stroke-linecap="round" />
        <g v-if="look === 'expert'" fill="none" stroke="var(--night)" stroke-width="1.100">
          <circle cx="-4.500" cy="-107.500" r="3.700" /><circle cx="4.500" cy="-107.500" r="3.700" /><path d="M-.8 -107.500h1.600" />
        </g>
      </g>

      <g v-for="side in (['left', 'right'] as const)" :key="side" :transform="`translate(${side === 'left' ? -13.5 : 13.5} -86)`">
        <g class="limb" :style="turn(pose[side][0])" fill="none" :stroke="colors.shirt" stroke-width="8.500" stroke-linecap="round">
          <path d="M0 0v18" />
          <g transform="translate(0 18)">
            <g class="limb" :class="{ waving: pose[side] === POSES.wave.right }" :style="turn(pose[side][1])">
              <path d="M0 0v13" />
              <circle cx="0" cy="18.500" r="4.600" fill="var(--skin)" stroke="none" />
            </g>
          </g>
        </g>
      </g>
      <slot />
    </g>
  </g>
</template>

<style>
.limb {
  transition: transform 0.35s cubic-bezier(0.3, 1.3, 0.5, 1);
}
.walking .limb {
  transition: none;
}
.waving {
  animation: stage-wave 0.55s ease-in-out infinite alternate;
}
@keyframes stage-wave {
  from {
    transform: rotate(-42deg);
  }
  to {
    transform: rotate(8deg);
  }
}
</style>
