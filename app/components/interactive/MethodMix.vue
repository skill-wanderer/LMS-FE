<script setup lang="ts">
import { SIDES, LAMPS, darkSides, type LampId } from '~/utils/interactive/lamps'

const { narrow, W, H, held, busy, onTick, play, wait, burst, stop } = useStage([760, 480], [360, 590])

type Mode = 'light' | 'hearts' | 'years' | 'end'
const mode = ref<Mode>('light')
const START = 'This is something you want to learn, and all of it is dark. Hang up a lamp and see which sides it lights.'
const say = ref(START)
/** The lamps on the four hooks. */
const hooks = ref<(LampId | null)[]>([null, null, null, null])
const loved = ref<LampId[]>([])
const out = ref<LampId[]>([])
const hearts = ref<number[]>([])
const year = ref(0)
const spin = ref(0)
const speed = ref(0)
let heartCount = 0
let passes = 0

const view = computed(() => narrow.value
  ? { x: 180, y: 192, r: 108, hooks: [[47, 52], [313, 52], [47, 336], [313, 336]], tray: 408, heart: [180, 352] }
  : { x: 380, y: 186, r: 134, hooks: [[128, 92], [632, 92], [128, 280], [632, 280]], tray: 372, heart: [380, 346] })

const up = computed(() => hooks.value.filter((id): id is LampId => Boolean(id)))
const burning = computed(() => up.value.filter(id => !out.value.includes(id)))
const dark = computed(() => darkSides(burning.value))
const lamp = (id: LampId) => LAMPS.find(one => one.id === id)!

function traySpot(i: number) {
  if (!narrow.value) return { x: 80 + i * 100, y: 430 }
  return i < 4 ? { x: 49 + i * 87, y: 452 } : { x: 92 + (i - 4) * 87, y: 540 }
}
function lampSpot(id: LampId) {
  const at = hooks.value.indexOf(id)
  return at < 0 ? traySpot(LAMPS.findIndex(one => one.id === id)) : { x: view.value.hooks[at]![0]!, y: view.value.hooks[at]![1]! }
}

const holdsHeart = computed(() => held.value?.startsWith('heart'))
const zones = computed(() => {
  if (busy.value) return []
  if (mode.value === 'hearts') return up.value.map((id) => {
    const { x, y } = lampSpot(id)
    return { id, label: lamp(id).name, x: x - 44, y: y - 40, w: 88, h: 90 }
  })
  if (mode.value !== 'light') return []
  const hung = up.value.includes(held.value as LampId)
  return hung
    ? [{ id: 'tray', label: 'back on the shelf', x: 6, y: view.value.tray + 4, w: W.value - 12, h: H.value - view.value.tray - 10 }]
    : [{ id: 'hook', label: 'on a free hook', x: 6, y: 6, w: W.value - 12, h: view.value.tray - 14 }]
})

onTick((dt) => {
  spin.value += speed.value * dt
  speed.value *= Math.exp(-1.6 * dt)
  if (Math.abs(speed.value) < 1.5) {
    // Come to rest with the words the right way up.
    speed.value = 0
    const rest = Math.round(spin.value / 360) * 360
    spin.value += (rest - spin.value) * Math.min(1, dt * 7)
  }
})

function put(token: string, zone: string) {
  if (token.startsWith('heart')) return love(token, zone as LampId)
  const id = token as LampId
  if (zone === 'tray') {
    hooks.value = hooks.value.map(one => (one === id ? null : one))
    loved.value = loved.value.filter(one => one !== id)
    return
  }
  const free = hooks.value.indexOf(null)
  if (free < 0) {
    say.value = 'Four lamps are plenty for one person. Take one down first.'
    return
  }
  hooks.value[free] = id
  out.value = out.value.filter(one => one !== id)
  if (dark.value.length) {
    const left = dark.value.length
    say.value = `${lamp(id).say} ${left === 1 ? 'One side is' : `${left} sides are`} still dark.`
    return
  }
  speed.value = 420
  burst(view.value.x, view.value.y, { n: 36, speed: 300 })
  hearts.value = Array.from({ length: up.value.filter(one => !loved.value.includes(one)).length }, () => ++heartCount)
  mode.value = 'hearts'
  say.value = 'Every side is lit, and no single lamp did that. One question is left: which of these could you stand doing for years? Put a heart on those.'
}

function love(token: string, id: LampId) {
  if (loved.value.includes(id)) return
  loved.value.push(id)
  hearts.value = hearts.value.filter(n => `heart-${n}` !== token)
  const { x, y } = lampSpot(id)
  burst(x, y - 10, { n: 10, colors: ['#ff5c7a', 'var(--cream)'], speed: 110, up: 80 })
}

function pass() {
  passes++
  mode.value = 'years'
  hearts.value = []
  play(async () => {
    say.value = 'Five years of weekday evenings...'
    const tired = up.value.filter(id => !loved.value.includes(id))
    for (let n = 1; n <= 5; n++) {
      year.value = n
      await wait(650)
      const next = tired.shift()
      if (next) {
        out.value.push(next)
        const { x, y } = lampSpot(next)
        burst(x, y - 14, { n: 9, colors: ['var(--mist)', 'var(--slate)'], speed: 40, up: 70, gravity: -60, size: 9, life: 1.3 })
      }
    }
    await wait(700)
    if (!dark.value.length) {
      mode.value = 'end'
      speed.value = 620
      burst(view.value.x, view.value.y, { n: 44, speed: 320 })
      if (burning.value.length < up.value.length) say.value = 'Some lamps went out, and every side is still lit by the ones you enjoy. That is your mix.'
      else if (passes > 1) say.value = 'This time all of it is still burning, because you kept what you enjoy. That is your mix.'
      else say.value = 'All of it is still burning. You kept coming back, because you enjoyed it. Effectiveness and enjoyment are the same decision.'
      return
    }
    const names = SIDES.filter(side => dark.value.includes(side.id)).map(side => side.name)
    say.value = !burning.value.length
      ? 'You stopped within weeks. A method you do not enjoy is a method you abandon, however good it is. Hang up some that you could stand for years.'
      : passes === 1
        ? 'The ones you did not enjoy went out, and their side went dark with them. Hang up something else that you could stand for years.'
        : `Still dark with the ones you enjoy: ${names.join(', ')}. You do not have to love every lamp. Now you know what to borrow another one for.`
    await wait(900)
    hooks.value = hooks.value.map(id => (id && out.value.includes(id) ? null : id))
    year.value = 0
    mode.value = 'light'
  })
}

function restart() {
  stop()
  passes = 0
  hooks.value = [null, null, null, null]
  loved.value = []
  out.value = []
  hearts.value = []
  year.value = 0
  mode.value = 'light'
  say.value = START
}

// ---- Drawing
const point = (degrees: number, r: number) => {
  const a = (degrees - 90) * Math.PI / 180
  return { x: Math.cos(a) * r, y: Math.sin(a) * r }
}
const wedges = computed(() => SIDES.map((side, i) => {
  const [a, b] = [point(i * 60 + 1.2, view.value.r), point(i * 60 + 58.8, view.value.r)]
  return { ...side, lit: !dark.value.includes(side.id), path: `M0 0L${a.x} ${a.y}A${view.value.r} ${view.value.r} 0 0 1 ${b.x} ${b.y}z`, at: point(i * 60 + 30, view.value.r * 0.63) }
}))
const beams = computed(() => mode.value === 'years' || mode.value === 'end' || speed.value === 0
  ? hooks.value.flatMap((id, i) => {
      if (!id || out.value.includes(id)) return []
      const [hx, hy] = view.value.hooks[i]!
      return lamp(id).lights.map((side) => {
        const at = wedges.value.find(one => one.id === side)!.at
        const [x, y] = [view.value.x + at.x, view.value.y + at.y]
        const long = Math.hypot(x - hx!, y - hy!)
        const [nx, ny] = [-(y - hy!) / long * view.value.r * 0.34, (x - hx!) / long * view.value.r * 0.34]
        return { key: `${id}-${side}`, path: `M${hx} ${hy}L${x + nx} ${y + ny}L${x - nx} ${y - ny}z` }
      })
    })
  : [])
</script>

<template>
  <InteractiveScene
    title="Light Every Side"
    intro="Every way of learning lights some sides of a subject and leaves the others in the dark. Hang up lamps until nothing is hiding from you."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="[traySpot(0), { x: view.hooks[0]![0]!, y: view.hooks[0]![1]! }]" @drop="put">
      <template #scene>
        <rect :y="view.tray" :width="W" :height="H - view.tray" fill="var(--dusk)" />
        <g v-for="(hook, i) in view.hooks" :key="i">
          <path :d="`M${hook[0]} 0V${hook[1]! - 26}`" stroke="var(--slate)" stroke-width="2" />
          <circle v-if="!hooks[i]" :cx="hook[0]" :cy="hook[1]" r="25" fill="none" stroke="var(--slate)" stroke-width="2" stroke-dasharray="5 6" />
        </g>
        <path v-for="beam in beams" :key="beam.key" :d="beam.path" fill="var(--sun)" class="beam" />

        <g :transform="`translate(${view.x} ${view.y}) rotate(${spin})`">
          <circle :r="view.r + 7" fill="var(--slate)" />
          <g v-for="wedge in wedges" :key="wedge.id" :class="{ lit: wedge.lit }" class="wedge">
            <path :d="wedge.path" />
            <g :transform="`translate(${wedge.at.x} ${wedge.at.y})`">
              <g v-if="!wedge.lit" class="eyes" :style="{ animationDelay: `${(wedge.at.x % 7) * 0.3}s` }">
                <ellipse cx="-9" cy="-10" rx="5" ry="6.500" fill="var(--cream)" /><ellipse cx="9" cy="-10" rx="5" ry="6.500" fill="var(--cream)" />
                <circle cx="-8" cy="-9" r="2.400" fill="#000" /><circle cx="10" cy="-9" r="2.400" fill="#000" />
              </g>
              <text :y="wedge.lit ? 6 : 17" text-anchor="middle" font-weight="800" :font-size="wedge.lit ? (narrow ? 19 : 22) : (narrow ? 14 : 15)">{{ wedge.name }}</text>
            </g>
          </g>
          <circle r="9" fill="var(--slate)" />
        </g>
        <text v-if="year" :x="view.x" :y="narrow ? 38 : 34" text-anchor="middle" font-size="25" font-weight="800" fill="var(--cream)">Year {{ year }}</text>
      </template>

      <InteractiveToken
        v-for="one in LAMPS"
        :id="one.id"
        :key="one.id"
        v-bind="lampSpot(one.id)"
        :label="one.name"
        :disabled="mode !== 'light' || busy"
      >
        <span class="relative flex w-[86px] flex-col items-center gap-1">
          <span
            class="lamp grid h-[52px] w-[52px] place-items-center rounded-full border-2 text-[25px]"
            :class="hooks.includes(one.id) && !out.includes(one.id) ? 'on' : out.includes(one.id) ? 'dead' : ''"
          ><Icon :name="one.icon" /></span>
          <span class="text-center text-[12.5px] font-semibold leading-tight">{{ one.name }}</span>
          <Icon v-if="loved.includes(one.id) && hooks.includes(one.id)" name="mdi:heart" class="absolute -top-2 right-1 text-[25px] text-[#ff5c7a]" />
        </span>
      </InteractiveToken>

      <InteractiveToken
        v-for="(n, i) in hearts"
        :id="`heart-${n}`"
        :key="`heart-${n}`"
        :x="view.heart[0]! + (i - (hearts.length - 1) / 2) * 46"
        :y="view.heart[1]!"
        label="A heart"
      >
        <Icon name="mdi:heart" class="heart block text-[38px] text-[#ff5c7a]" :class="{ still: holdsHeart }" />
      </InteractiveToken>
    </InteractiveStage>

    <template #actions>
      <button v-if="mode === 'hearts' || mode === 'years'" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="pass">Let five years pass</button>
      <button v-if="up.length" type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Start again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.wedge path {
  fill: #0e0e1c;
  transition: fill 0.5s;
}
.wedge text {
  fill: #6b6d92;
}
.wedge.lit path {
  fill: var(--sun);
}
.wedge.lit text {
  fill: var(--night);
}
.beam {
  opacity: 0.16;
  animation: beam 0.5s ease backwards;
}
.eyes {
  animation: eyes 4.2s infinite;
}
.lamp {
  border-color: var(--mist);
  background: #34345f;
  transition: background-color 0.3s, box-shadow 0.3s, color 0.3s;
}
.lamp.on {
  border-color: var(--cream);
  background: var(--sun);
  color: var(--night);
  box-shadow: 0 0 26px 6px rgba(255, 217, 61, 0.5);
}
.lamp.dead {
  border-color: var(--slate);
  background: #1f1f38;
  color: var(--slate);
}
.heart {
  animation: heart 1s ease-in-out infinite alternate;
}
.heart.still {
  animation: none;
}
@keyframes beam {
  from {
    opacity: 0;
  }
}
@keyframes eyes {
  0%,
  91%,
  100% {
    transform: none;
  }
  95% {
    transform: translateY(-10px) scaleY(0.1);
  }
}
@keyframes heart {
  from {
    transform: scale(0.92);
  }
  to {
    transform: scale(1.08);
  }
}
</style>
