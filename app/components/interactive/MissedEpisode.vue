<script setup lang="ts">
type Where = 'queue' | 'belt' | 'wall' | 'lost' | 'shelf'

/** Each one stands on the one before it. `needs` is how many seconds it takes to sink in. */
const LESSONS = [
  { id: 'counting', name: 'Counting', needs: 0.6 },
  { id: 'adding', name: 'Adding', needs: 0.7 },
  { id: 'fractions', name: 'Fractions', needs: 17 },
  { id: 'percentages', name: 'Percentages', needs: 0.6 },
  { id: 'ratios', name: 'Ratios', needs: 0.6 },
  { id: 'algebra', name: 'Algebra', needs: 0.6 },
]
const BEYOND = [
  { id: 'depth', name: 'More depth', needs: 0.4 },
  { id: 'new', name: 'What is new', needs: 0.4 },
  { id: 'need', name: 'What you need', needs: 0.4 },
]
const ALL = [...LESSONS, ...BEYOND]
const GAP = 2.5
const CROSSING = 6.4

const { narrow, W, H, held, busy, onTick, play, wait, tween, burst, stop } = useStage([760, 470], [360, 560])

type Mode = 'ready' | 'air' | 'after' | 'stream' | 'beyond' | 'end'
const mode = ref<Mode>('ready')
const START = 'Every lesson stands on the one before it. Press start, then drag each lesson from the belt onto the wall before it leaves.'
const say = ref(START)
const where = reactive<Record<string, Where>>({})
const sunk = reactive<Record<string, number>>({})
const wall = ref<string[]>([])
const clock = ref(0)
const strip = ref(0)
const thought = ref('')
const struck = ref(false)
const rewatching = ref(0)
const you = reactive({ hop: 0 })

const view = computed(() => narrow.value
  ? { wall: 92, base: 512, w: 134, h: 33, belt: 56, shelf: 268, shelfTop: 116, you: 262, bubble: 262, screen: [268, 300] }
  : { wall: 262, base: 432, w: 156, h: 33, belt: 56, shelf: 560, shelfTop: 124, you: 104, bubble: 128, screen: [560, 316] })

const named = (id: string) => ALL.find(one => one.id === id)!.name.toLowerCase()
const wallTop = computed(() => view.value.base - wall.value.length * view.value.h)
const shelf = computed(() => ALL.filter(one => where[one.id] === 'shelf').map(one => one.id))
const stuck = computed(() => wall.value.at(-1) === 'fractions' && sunk.fractions! < 1)
const youAt = computed(() => {
  const jump = you.hop
  return {
    x: view.value.you + (view.value.wall - view.value.you) * jump,
    y: view.value.base + (wallTop.value - view.value.base) * jump - Math.sin(jump * Math.PI) * 70,
  }
})

function spot(id: string) {
  const { wall: x, base, h, belt, shelf: shelfX, shelfTop } = view.value
  switch (where[id]) {
    case 'wall': return { x, y: base - h / 2 - wall.value.indexOf(id) * h }
    case 'lost': return { x: x + (narrow.value ? 60 : 130), y: H.value + 60 }
    case 'shelf': return { x: shelfX, y: shelfTop + shelf.value.indexOf(id) * 42 }
    default: {
      const since = clock.value - LESSONS.findIndex(one => one.id === id) * GAP
      return { x: W.value + 90 - Math.max(0, since) / CROSSING * (W.value + 180), y: belt }
    }
  }
}

const zones = computed(() => {
  const { wall: x, base, w, h } = view.value
  const top = Math.max(base - 9 * h - 14, 88)
  return mode.value === 'ready' || mode.value === 'after' || mode.value === 'end' ? [] : [{ id: 'wall', label: 'on top of the wall', x: x - w / 2 - 14, y: top, w: w + 28, h: H.value - top - 5 }]
})

onTick((dt) => {
  if (mode.value === 'air') {
    clock.value += dt
    strip.value += dt * (W.value + 180) / CROSSING
    LESSONS.forEach(({ id, name }, i) => {
      const since = clock.value - i * GAP
      if (where[id] === 'queue' && since > 0) where[id] = 'belt'
      if (where[id] === 'belt' && since > CROSSING && held.value !== id) {
        where[id] = 'lost'
        say.value = `${name} went by. The channel does not stop for anybody.`
      }
    })
    if (LESSONS.every(({ id }) => where[id] === 'wall' || where[id] === 'lost')) endBroadcast()
  }
  const top = ALL.find(one => one.id === wall.value.at(-1))
  const sinking = mode.value === 'air' || mode.value === 'beyond' || (mode.value === 'stream' && top?.id !== 'fractions')
  if (top && sinking && sunk[top.id]! < 1) sunk[top.id] = Math.min(1, sunk[top.id]! + dt / top.needs)
})

function start() {
  restart()
  mode.value = 'air'
  say.value = 'On air. The first lesson is on its way.'
}

function build(id: string) {
  const below = wall.value.at(-1)
  const next = LESSONS[wall.value.length]
  const ready = !below || sunk[below]! >= 1
  const fits = mode.value === 'beyond' ? BEYOND.some(one => one.id === id) : next?.id === id

  if (fits && ready) {
    where[id] = 'wall'
    wall.value.push(id)
    if (mode.value === 'air') say.value = id === 'fractions' ? 'Fractions is a big one. It needs time to sink in...' : 'It is in. Here comes the next one.'
    else if (mode.value === 'stream') climb(id)
    else if (!shelf.value.length) play(finish)
    return
  }
  const missing = fits ? below! : next?.id ?? 'algebra'
  if (mode.value === 'air') {
    where[id] = 'lost'
    say.value = fits
      ? `${ALL.find(one => one.id === id)!.name} stands on ${named(missing)}, and ${named(missing)} has not sunk in yet. It slides straight off.`
      : `There is nothing under it. ${ALL.find(one => one.id === id)!.name} needs ${named(missing)} first.`
  }
  else say.value = fits
    ? `Not yet. ${ALL.find(one => one.id === missing)!.name} has not sunk in. Nobody is waiting on you, so watch it again.`
    : `That one stands on ${named(missing)}. No hurry, it will still be here.`
}

function endBroadcast() {
  mode.value = 'after'
  const missed = stuck.value ? 'fractions' : LESSONS[wall.value.length]?.id ?? 'fractions'
  play(async () => {
    await wait(700)
    say.value = 'The broadcast is over, and this is as far as the wall got.'
    thought.value = 'I am just not a maths person.'
    await wait(2600)
    struck.value = true
    await wait(1100)
    struck.value = false
    thought.value = `I missed ${named(missed)}.`
    say.value = missed === 'fractions'
      ? 'One lesson needed longer than the channel gave it, and everything after it had nothing to stand on. That is a fact about the schedule, not a verdict on you.'
      : 'One lesson went by, and everything after it had nothing to stand on. That is a fact about the schedule, not a verdict on you.'
  })
}

function stream() {
  stop()
  thought.value = ''
  mode.value = 'stream'
  for (const { id } of LESSONS) if (where[id] !== 'wall') where[id] = 'shelf'
  if (stuck.value) sunk.fractions = Math.min(sunk.fractions!, 0.45)
  say.value = stuck.value
    ? 'Now the lessons wait for you. Fractions never really landed, so go back and watch it again.'
    : 'Now the lessons wait for you. Take them from the shelf, at your own speed.'
}

function rewatch() {
  play(async () => {
    say.value = 'Same lesson, a different teacher, as many times as you like...'
    await tween(2400, p => (rewatching.value = p), p => p)
    rewatching.value = 0
    sunk.fractions = 1
    burst(view.value.wall, wallTop.value + 16, { n: 22 })
    say.value = 'There it is. Now the rest has something to stand on.'
  })
}

function climb(id: string) {
  if (id === 'fractions') {
    sunk.fractions = 0.45
    say.value = 'Fractions is still shaky. On your own, you can simply watch it again.'
  }
  else if (wall.value.length < LESSONS.length) say.value = 'It holds. Take the next one whenever you are ready.'
  else play(async () => {
    await wait(700)
    mode.value = 'beyond'
    for (const one of BEYOND) where[one.id] = 'shelf'
    burst(view.value.wall, wallTop.value, { n: 24 })
    say.value = 'That is the floor school gives you, and it is worth having. It was never designed to be a ceiling. Keep going, in any order you like.'
  })
}

async function finish() {
  await wait(500)
  await tween(900, p => (you.hop = p))
  mode.value = 'end'
  burst(view.value.wall, wallTop.value - 60, { n: 44, speed: 300 })
  say.value = 'Formal education gives you a floor. The ceiling is yours to build.'
}

function restart() {
  stop()
  ALL.forEach(({ id }) => {
    where[id] = LESSONS.some(one => one.id === id) ? 'queue' : 'lost'
    sunk[id] = 0
  })
  wall.value = []
  clock.value = 0
  thought.value = ''
  struck.value = false
  rewatching.value = 0
  you.hop = 0
  mode.value = 'ready'
  say.value = START
}
restart()

const onAir = computed(() => mode.value === 'air')
const shown = computed(() => ALL.filter(one => !(where[one.id] === 'lost' && BEYOND.includes(one)) && where[one.id] !== 'queue'))
const pie = computed(() => [0, 90, 180, 270].map(at => ({ at, out: Math.sin(Math.min(1, rewatching.value * 1.6) * Math.PI / 2) * 7, lit: rewatching.value > 0.5 && at / 90 < Math.floor((rewatching.value - 0.4) * 7) })))
</script>

<template>
  <InteractiveScene
    title="The Channel Does Not Wait"
    intro="Build a wall of maths while a channel broadcasts the lessons. Then build it again on your own terms."
    :say="say"
  >
    <InteractiveStage :zones="zones" @drop="build">
      <template #scene>
        <rect :y="view.base" :width="W" :height="H - view.base" fill="var(--dusk)" />
        <path :d="`M0 ${view.base}H${W}`" stroke="var(--slate)" stroke-width="2" />

        <!-- The channel -->
        <g class="belt" :class="{ away: mode === 'stream' || mode === 'beyond' || mode === 'end' }">
          <rect y="24" :width="W" height="64" fill="#0d0d1b" />
          <g fill="var(--slate)">
            <rect v-for="n in Math.ceil(W / 26) + 2" :key="n" :x="n * 26 - 26 - (strip % 26)" y="29" width="12" height="7" rx="2" />
            <rect v-for="n in Math.ceil(W / 26) + 2" :key="-n" :x="n * 26 - 26 - (strip % 26)" y="76" width="12" height="7" rx="2" />
          </g>
          <g :transform="`translate(${narrow ? 18 : 24} 11)`">
            <circle r="5" :fill="onAir ? '#ff4040' : 'var(--slate)'" :class="{ blink: onAir }" />
            <text x="12" y="4.500" font-size="12" font-weight="700" letter-spacing="1" :fill="onAir ? 'var(--cream)' : 'var(--mist)'">{{ onAir ? 'ON AIR' : 'OFF AIR' }}</text>
          </g>
        </g>

        <!-- The mast, and where the wall will go -->
        <g v-if="!narrow" class="mast" :class="{ away: mode === 'stream' || mode === 'beyond' || mode === 'end' }" :transform="`translate(610 ${view.base})`">
          <g fill="none" stroke="var(--cream)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M-34 0L0 -170L34 0M-27 -36L20 -70M27 -36L-20 -70M-20 -70L13 -105M20 -70L-13 -105M-27 -36h54M-20 -70h40M-13 -105h26M0 -170v-22" />
            <g v-if="onAir" stroke="var(--orange)" class="waves">
              <path v-for="n in 3" :key="n" :d="`M${-10 * n - 4} ${-204 - 8 * n}a${14 * n} ${14 * n} 0 0 0 0 ${24 + 16 * n - 16}M${10 * n + 4} ${-204 - 8 * n}a${14 * n} ${14 * n} 0 0 1 0 ${24 + 16 * n - 16}`" :style="{ animationDelay: `${n * 0.18}s` }" />
            </g>
          </g>
          <circle cy="-196" r="6" :fill="onAir ? 'var(--orange)' : 'var(--slate)'" />
        </g>
        <rect
          v-for="n in Math.max(0, LESSONS.length - wall.length)" :key="n" :x="view.wall - view.w / 2 + 1" :y="view.base - view.h * (wall.length + n) + 2" :width="view.w - 2" :height="view.h - 4"
          rx="6" fill="none" stroke="var(--slate)" stroke-width="1.500" stroke-dasharray="5 6" opacity=".55"
        />

        <!-- The shelf -->
        <g v-if="mode === 'stream' || mode === 'beyond'" class="rise">
          <rect :x="view.shelf - view.w / 2 - 14" :y="view.shelfTop - 66" :width="view.w + 28" height="318" rx="14" fill="var(--dusk)" />
          <text :x="view.shelf" :y="view.shelfTop - 38" text-anchor="middle" font-size="14" font-weight="700" fill="var(--cream)">{{ mode === 'beyond' ? 'Whatever you choose' : 'On demand' }}</text>
        </g>

        <!-- Watching it again -->
        <g v-if="rewatching" :transform="`translate(${view.screen[0]} ${view.screen[1]})`">
          <rect x="-66" y="-46" width="132" height="92" rx="10" fill="#0d0d1b" stroke="var(--cream)" stroke-width="3" />
          <path v-for="slice in pie" :key="slice.at" d="M0 0L0 -26A26 26 0 0 1 26 0z" :fill="slice.lit ? 'var(--orange)' : 'var(--cream)'" :transform="`translate(0 -4) rotate(${slice.at}) translate(${slice.out / 2} ${-slice.out / 2})`" />
          <rect x="-54" y="34" width="108" height="4" rx="2" fill="var(--slate)" />
          <rect x="-54" y="34" :width="108 * rewatching" height="4" rx="2" fill="var(--orange)" />
        </g>

        <!-- The line school draws -->
        <g v-if="mode === 'beyond' || mode === 'end'" class="rise">
          <path :d="`M${view.wall - view.w / 2 - 30} ${view.base - 6 * view.h}h${view.w + 60}`" stroke="var(--sun)" stroke-width="3" stroke-dasharray="7 6" />
          <text :x="view.wall + (narrow ? 1 : -1) * (view.w / 2 + (narrow ? 12 : 36))" :y="view.base - 6 * view.h + (narrow ? -7 : 5)" :text-anchor="narrow ? 'start' : 'end'" font-size="13" font-weight="700" fill="var(--sun)">the floor</text>
        </g>

        <InteractivePerson
          :x="youAt.x" :y="youAt.y" :size="narrow ? 0.88 : 1"
          :pose="mode === 'end' ? 'cheer' : thought && !struck ? 'slump' : onAir ? 'reach' : 'stand'"
          :mood="thought ? 'sad' : 'happy'"
        />
      </template>

      <InteractiveToken
        v-for="lesson in shown"
        :id="lesson.id"
        :key="lesson.id"
        v-bind="spot(lesson.id)"
        :label="lesson.name"
        :from="where[lesson.id] === 'shelf' ? { x: W + 100, y: view.shelfTop } : undefined"
        :falls="where[lesson.id] === 'lost'"
        :disabled="busy || where[lesson.id] === 'wall' || where[lesson.id] === 'lost' || mode === 'after'"
      >
        <span
          class="relative grid place-items-center overflow-hidden rounded-md border-2 text-[14px] font-bold"
          :style="{ width: `${view.w}px`, height: `${view.h - 1}px` }"
          :class="BEYOND.includes(lesson) ? 'border-[--sun] bg-[--sun] text-[--night]' : 'border-[--cream] bg-[--dusk] text-[--cream]'"
        >
          <span v-if="LESSONS.includes(lesson)" class="absolute inset-y-0 left-0 bg-[--orange]" :style="{ width: `${sunk[lesson.id]! * 100}%` }" />
          <span class="relative">{{ lesson.name }}</span>
        </span>
      </InteractiveToken>

      <div v-if="thought" class="bubble" :style="{ left: `${view.bubble}px`, top: `${view.base - (narrow ? 158 : 178)}px` }">
        <span :class="{ struck }">{{ thought }}</span>
      </div>
    </InteractiveStage>

    <template #actions>
      <button v-if="mode === 'ready'" type="button" class="btn btn-primary btn-sm" @click="start">Start the broadcast</button>
      <button v-if="mode === 'after'" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="stream">Switch to streaming</button>
      <button v-if="mode === 'stream' && stuck" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="rewatch">Watch fractions again</button>
      <button v-if="mode === 'after' || mode === 'end'" type="button" class="btn btn-outline btn-sm" @click="start">Broadcast it again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.belt {
  transition: transform 0.7s ease;
}
.belt.away {
  transform: translateY(-110px);
}
.mast {
  transition: opacity 0.5s;
}
.mast.away {
  opacity: 0;
}
.waves path {
  animation: waves 1.2s ease-out infinite;
}
.blink {
  animation: blink 1s steps(2, jump-none) infinite;
}
.rise {
  animation: rise 0.5s ease backwards;
}
.bubble {
  position: absolute;
  z-index: 20;
  width: max-content;
  max-width: 168px;
  transform: translate(-50%, -100%);
  border-radius: 14px;
  background: var(--cream);
  padding: 8px 14px;
  color: var(--night);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
  animation: rise 0.35s ease backwards;
}
.bubble::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -7px;
  border: 7px solid transparent;
  border-top-color: var(--cream);
  border-bottom: 0;
  transform: translateX(-50%);
}
.bubble span {
  background: linear-gradient(var(--ember), var(--ember)) no-repeat 0 55% / 0 3px;
  transition: background-size 0.7s ease;
}
.bubble .struck {
  background-size: 100% 3px;
}
@keyframes waves {
  0%,
  100% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
}
@keyframes blink {
  to {
    opacity: 0.25;
  }
}
@keyframes rise {
  from {
    opacity: 0;
    translate: 0 12px;
  }
}
</style>
