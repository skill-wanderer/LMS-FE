<script setup lang="ts">
/** The learner on a bicycle. The wheels stand on (x, y), and it is about as tall as an <InteractivePerson>. */
const props = withDefaults(defineProps<{
  x: number
  y: number
  size?: number
  tilt?: number
  /** Distance covered so far, in stage units. The wheels and the legs follow it. */
  rolled?: number
  mood?: 'happy' | 'sad'
}>(), { size: 1, tilt: 0, rolled: 0, mood: 'happy' })

const HIP = [-14, -67] as const
const BONE = 29
const turned = computed(() => props.rolled / props.size)

/** A leg from the hip to a pedal, with the knee bent forwards. */
function leg(phase: number) {
  const angle = turned.value / 26 + phase
  const [fx, fy] = [-2 + Math.cos(angle) * 11, -26 + Math.sin(angle) * 11]
  const [dx, dy] = [fx - HIP[0], fy - HIP[1]]
  const long = Math.hypot(dx, dy)
  const bend = Math.sqrt(Math.max(0, BONE ** 2 - (long / 2) ** 2))
  return `M${HIP[0]} ${HIP[1]}L${HIP[0] + dx / 2 + dy / long * bend} ${HIP[1] + dy / 2 - dx / long * bend}L${fx} ${fy}`
}
</script>

<template>
  <g :transform="`translate(${x} ${y}) rotate(${tilt}) scale(${size})`" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path :d="leg(Math.PI)" stroke="#cfc6b2" stroke-width="10" />
    <g v-for="hub in [-36, 36]" :key="hub" :transform="`translate(${hub} -24) rotate(${turned / 24 * 180 / Math.PI})`" stroke="var(--cream)">
      <circle r="22" stroke-width="4.500" /><path d="M-20 0H20M0 -20V20" stroke-width="1.500" opacity=".7" />
    </g>
    <path d="M-36 -24L-15 -58L24 -62L-2 -26zM-15 -58L-2 -26M36 -24L23 -76L33 -79" stroke="var(--sun)" stroke-width="4.500" />
    <path d="M-23 -61H-7" stroke="var(--night)" stroke-width="7" />
    <path d="M-13 -70L7 -96" stroke="var(--orange)" stroke-width="23" />
    <g transform="translate(17 -12) rotate(6 0 -100)">
      <path d="M-5 -98h7v7h-7z" fill="var(--skin)" /><circle cy="-107" r="12.500" fill="var(--skin)" />
      <path d="M-13 -105.500q-2.500 -15.500 11 -16.500q4 -3 9 .5q7.500 2 6.500 15.500q-2 -5 -4.500 -7.500q-9 2.500 -16 -1q-3.500 3 -6 9z" fill="#3a2436" />
      <g fill="var(--night)"><circle cx="-1.500" cy="-107.500" r="1.500" /><circle cx="7" cy="-107.500" r="1.500" /></g>
      <path :d="mood === 'happy' ? 'M-1 -103q4 4.500 8 0' : 'M-1 -100.500q4 -4 8 0'" stroke="var(--night)" stroke-width="1.600" />
    </g>
    <path :d="leg(0)" stroke="var(--cream)" stroke-width="10.500" />
    <path d="M9 -96L17 -80L29 -80" stroke="var(--orange)" stroke-width="8.500" /><circle cx="32" cy="-80" r="4.600" fill="var(--skin)" />
  </g>
</template>
