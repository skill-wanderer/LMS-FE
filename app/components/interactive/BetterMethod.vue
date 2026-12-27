<script setup lang="ts">
import { LAMPS, type LampId } from '~/utils/interactive/lamps'
import { FIELDS, VEHICLES, travel, type Field, type FieldId } from '~/utils/interactive/fields'

const { narrow, W, H, busy, calm, onTick, play, wait, tween, burst, stop } = useStage([760, 480], [360, 590])
const clipId = useId()

const START = 'Same learner, three fields. Which way of learning do you swear by? Drag it up, and use it everywhere.'
const say = ref(START)
/** First one way for all three fields, then one for each. */
const mode = ref<'swear' | 'choose'>('swear')
const each = <T,>(value: T) => ({ marketing: value, tech: value, business: value })
const chosen = reactive<Record<FieldId, LampId | null>>(each(null))
const state = reactive<Record<FieldId, 'wait' | 'run' | 'there' | 'stuck'>>(each('wait'))
/** How far along its track each learner is, from 0 to 1. */
const along = reactive<Record<FieldId, number>>(each(0))
const clock = ref(0)

const view = computed(() => narrow.value
  ? { lane: 128, size: 0.41, from: 92, to: 302, socket: { x: 33, y: 92 }, box: { x: 64, y: 61, w: 288, h: 63 }, rise: 16, tray: 384 }
  : { lane: 120, size: 0.5, from: 316, to: 682, socket: { x: 236, y: 60 }, box: { x: 270, y: 6, w: 482, h: 108 }, rise: 34, tray: 360 })

const lamp = (id: LampId) => LAMPS.find(one => one.id === id)!
function traySpot(i: number) {
  if (!narrow.value) return { x: 80 + i * 100, y: 418 }
  return i < 4 ? { x: 49 + i * 87, y: 434 } : { x: 92 + (i - 4) * 87, y: 524 }
}

const zones = computed(() => {
  if (busy.value) return []
  const { lane } = view.value
  return mode.value === 'swear'
    ? [{ id: 'all', label: 'in all three fields', x: 5, y: 3, w: W.value - 10, h: lane * 3 - 8 }]
    : FIELDS.map((field, i) => ({ id: field.id, label: field.name, x: 5, y: i * lane + 3, w: W.value - 10, h: lane - 6 }))
})

onTick((dt) => {
  clock.value += dt
  for (const { id } of FIELDS) if (state[id] === 'wait') along[id] = calm.value || along[id] < 0.003 ? 0 : along[id] * Math.exp(-7 * dt)
})

function put(token: string, zone: string) {
  const way = token as LampId
  const fields = zone === 'all' ? FIELDS : FIELDS.filter(field => field.id === zone)
  for (const { id } of fields) {
    chosen[id] = way
    state[id] = 'wait'
  }
  say.value = zone === 'all'
    ? `${lamp(way).name}, everywhere. Press Go, and see how far it takes you.`
    : `${lamp(way).name} in ${fields[0]!.name}. Change the others too, or press Go.`
}

function go() {
  const first = mode.value === 'swear'
  play(async () => {
    say.value = 'Same learner, same start...'
    const away = FIELDS.some(({ id }) => along[id] > 0.02)
    Object.assign(state, each('wait'))
    await wait(away ? 700 : 150)
    Object.assign(state, each('run'))
    await tween(4300, (part) => {
      FIELDS.forEach((field, i) => {
        along[field.id] = travel(field, chosen[field.id]!, part)
        if (state[field.id] !== 'run' || along[field.id] < 0.999) return
        state[field.id] = 'there'
        const { x, y } = spot(field, i, 1)
        burst(x + 8, y - 30, { n: 14, speed: 150, up: 110 })
      })
    }, ease.linear)
    for (const { id } of FIELDS) if (state[id] === 'run') state[id] = 'stuck'
    mode.value = 'choose'

    const good = FIELDS.filter(({ id }) => state[id] === 'there')
    const missing = FIELDS.find(({ id }) => state[id] === 'stuck')
    if (!missing) {
      burst(W.value / 2, view.value.lane * 1.5, { n: 50, speed: 340 })
      say.value = `${new Set(Object.values(chosen)).size === 3 ? 'Three fields, three different answers.' : 'Three fields, and no single answer for all of them.'} There is no best. There is only better, for one specific situation. A year from now, it may be another one.`
    }
    else if (!first) say.value = `Go to where the knowledge lives. In ${missing.name}, ${missing.lives}`
    else if (good.length) say.value = `${lamp(chosen.tech!).name} took you all the way in ${good.map(field => field.name).join(' and in ')}. Elsewhere it was the wrong vehicle. Now choose for each field on its own.`
    else say.value = `${lamp(chosen.tech!).name} got you nowhere yet, because you have to know something first. Now choose for each field on its own.`
  })
}

function restart() {
  stop()
  Object.assign(chosen, each(null))
  Object.assign(state, each('wait'))
  mode.value = 'swear'
  say.value = START
}

// ---- Drawing
const top = (i: number) => i * view.value.lane + view.value.box.y
const bottom = (i: number) => top(i) + view.value.box.h
const waterline = (i: number) => bottom(i) - (narrow.value ? 28 : 40)

/** Where the ground is at this point of the track. */
function spot(field: Field, i: number, t: number) {
  const { from, to, rise } = view.value
  const x = from + (to - from) * t
  if (field.ground === 'road') return { x, y: bottom(i) - (narrow.value ? 9 : 17) }
  if (field.ground === 'sea') return { x, y: waterline(i) + Math.sin(clock.value * 2 + i) * 1.5 }
  return { x, y: bottom(i) - 8 - rise * t }
}

const learners = computed(() => FIELDS.map((field, i) => {
  const { size, from, to, rise } = view.value
  const way = chosen[field.id]
  const vehicle = way ? VEHICLES[way] : 'feet'
  const now = state[field.id]
  const t = along[field.id]
  const at = spot(field, i, t)
  const gone = at.x - from
  const moving = now === 'run'
  const slope = field.ground === 'rock' ? -Math.atan2(rise, to - from) * 180 / Math.PI : 0
  const wobble = Math.sin(clock.value * 1.7 + i)
  let { x, y } = at
  let tilt = slope
  if (vehicle === 'boat') {
    const hop = moving && field.ground !== 'sea' ? Math.sin(gone / 7) : 0
    if (field.ground !== 'sea') y -= 13 * size + Math.abs(hop) * 5
    tilt = field.ground === 'sea' ? wobble * 3 : slope + hop * 5 + (moving ? 0 : 5)
  }
  else if (field.ground === 'sea') {
    // Everything without a hull goes under. A swimmer who gets there climbs out onto the island.
    const under = vehicle === 'bike' ? 58 + 30 * Math.min(1, t * 2.5) : 74 + wobble * 3
    y += under * size * (1 - Math.max(0, (t - 0.93) / 0.07)) - 4
    tilt = vehicle === 'bike' ? 5 + wobble * 5 : 0
  }
  return {
    field, vehicle, x, y, tilt, slope, gone, now, moving,
    size,
    walked: moving ? gone : null,
    pose: now === 'there' ? 'cheer' as const : now === 'stuck' ? (field.ground === 'sea' ? 'wave' as const : 'slump' as const) : 'stand' as const,
    mood: now === 'stuck' ? 'sad' as const : 'happy' as const,
    sail: field.ground === 'sea' && now !== 'wait' ? Math.min(1, t * 9) : 0,
    flag: spot(field, i, 1),
  }
}))
const waves = (i: number, deep: number, speed: number) => {
  const { x, w } = view.value.box
  return `M${x - 60 + ((clock.value * speed) % 40)} ${waterline(i) + deep}${'q10 -5 20 0t20 0'.repeat(Math.ceil(w / 40) + 2)}V${bottom(i) + 4}H${x - 60}z`
}
</script>

<template>
  <InteractiveScene
    title="Better for What?"
    intro="A bicycle is excellent on a road and useless at sea. Pick a way of learning, press Go, and see how far it takes you in three different fields."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="[traySpot(0), { x: W / 2, y: view.lane * 1.5 }]" @drop="put">
      <template #scene>
        <defs>
          <clipPath v-for="i in 3" :id="`${clipId}-${i}`" :key="i"><rect :x="view.box.x" :y="top(i - 1)" :width="view.box.w" :height="view.box.h" rx="13" /></clipPath>
        </defs>

        <!-- The road -->
        <g :clip-path="`url(#${clipId}-1)`">
          <rect :x="view.box.x" :y="top(0)" :width="view.box.w" :height="view.box.h" fill="#2b2b50" />
          <g v-for="n in 9" :key="n" :transform="`translate(${view.box.x + n * 56 - 44} ${bottom(0)})`">
            <rect :y="-(34 + (n * 29) % (view.box.h - 46))" width="38" :height="view.box.h" fill="#393965" />
            <rect v-for="m in 2" :key="m" :x="m * 14 - 5" :y="-(26 + (n * 29) % (view.box.h - 46))" width="6" height="7" fill="var(--sun)" :opacity="(n + m) % 3 ? 0.55 : 0.12" />
          </g>
          <rect :x="view.box.x" :y="bottom(0) - (narrow ? 15 : 25)" :width="view.box.w" height="40" fill="#4a4a78" />
          <path :d="`M${view.box.x} ${bottom(0) - (narrow ? 4 : 9)}h${view.box.w}`" stroke="var(--cream)" stroke-width="2.500" stroke-dasharray="16 14" opacity=".55" />
        </g>
        <!-- The sea -->
        <g :clip-path="`url(#${clipId}-2)`">
          <rect :x="view.box.x" :y="top(1)" :width="view.box.w" :height="view.box.h" fill="#1d2a52" />
          <circle :cx="view.box.x + view.box.w * 0.34" :cy="top(1) + (narrow ? 15 : 25)" :r="narrow ? 8 : 12" fill="var(--cream)" opacity=".85" />
          <path :d="waves(1, -4, 9)" fill="#2f4687" />
          <path :d="`M${view.to - 16} ${waterline(1) + 3}q10 -14 36 -12q36 0 62 14q-8 20 -46 24q-40 -4 -52 -26z`" fill="var(--cream)" />
        </g>
        <!-- The rock -->
        <g :clip-path="`url(#${clipId}-3)`">
          <rect :x="view.box.x" :y="top(2)" :width="view.box.w" :height="view.box.h" fill="#2a2648" />
          <path :d="`M${view.box.x} ${bottom(2)}l${view.box.w * 0.24} ${-view.box.h * 0.66}l${view.box.w * 0.13} ${view.box.h * 0.32}l${view.box.w * 0.17} ${-view.box.h * 0.52}l${view.box.w * 0.46} ${view.box.h * 0.9}z`" fill="#3b376a" />
          <path :d="`M${view.box.x} ${bottom(2) - 8}H${view.from}L${view.to} ${bottom(2) - 8 - view.rise}H${view.box.x + view.box.w}V${bottom(2)}H${view.box.x}z`" fill="#7778bd" />
          <path :d="`M${view.box.x} ${bottom(2) - 7}H${view.from}L${view.to} ${bottom(2) - 7 - view.rise}H${view.box.x + view.box.w}`" fill="none" stroke="var(--cream)" stroke-width="3" stroke-linejoin="round" />
        </g>

        <g v-for="one in learners" :key="one.field.id">
          <g :transform="`translate(${one.flag.x + 80 * view.size} ${one.flag.y - (one.field.ground === 'sea' ? 6 : 0)}) scale(${view.size * 2})`">
            <path d="M0 0V-34" stroke="var(--cream)" stroke-width="2.500" stroke-linecap="round" /><path d="M1 -34q8 -4 16 1l-4 5l4 5q-8 -4 -16 0z" fill="var(--orange)" />
          </g>
          <path v-if="one.vehicle === 'rope' && one.field.ground === 'rock'" :d="`M${one.flag.x + 80 * view.size} ${one.flag.y - 6}Q${(one.x + one.flag.x) / 2 + 12} ${(one.y + one.flag.y) / 2 - 14} ${one.x + 8} ${one.y - 76 * one.size}`" fill="none" stroke="var(--sun)" stroke-width="2.500" />

          <InteractiveBike v-if="one.vehicle === 'bike'" :x="one.x" :y="one.y" :size="one.size" :tilt="one.tilt" :rolled="one.gone" :mood="one.mood" />
          <InteractiveBoat v-else-if="one.vehicle === 'boat'" :x="one.x" :y="one.y" :size="one.size * 0.84" :tilt="one.tilt" :sail="one.sail" />
          <InteractivePerson v-else :x="one.x" :y="one.y" :size="one.size" :walked="one.walked" :pose="one.pose" :mood="one.mood">
            <g v-if="one.vehicle === 'rope'" transform="rotate(36 0 -68)" fill="none" stroke="var(--sun)" stroke-width="3"><ellipse cx="-2" cy="-68" rx="8" ry="24" /><ellipse cx="3" cy="-68" rx="8" ry="24" /></g>
          </InteractivePerson>
        </g>

        <g :clip-path="`url(#${clipId}-2)`">
          <path :d="waves(1, 5, 20)" fill="#263a72" opacity=".84" />
          <template v-if="learners[1]!.moving && learners[1]!.vehicle !== 'boat'">
            <circle v-for="n in 4" :key="n" :cx="learners[1]!.x + n * 7 - 20" :cy="bottom(1) - ((clock * 26 + n * 9) % (narrow ? 22 : 32))" :r="1.500 + n % 2" fill="none" stroke="var(--cream)" stroke-width="1.200" opacity=".7" />
          </template>
        </g>

        <rect :y="view.tray" :width="W" :height="H - view.tray" fill="var(--dusk)" />
        <circle v-for="(field, i) in FIELDS" :key="field.id" :cx="view.socket.x" :cy="i * view.lane + view.socket.y" r="23" fill="none" stroke="var(--slate)" stroke-width="2" stroke-dasharray="5 6" />
      </template>

      <div v-for="(field, i) in FIELDS" :key="field.id" class="pointer-events-none">
        <div class="absolute leading-tight" :style="narrow ? { left: '14px', top: `${i * view.lane + 4}px`, width: '332px' } : { left: '18px', top: `${i * view.lane + 14}px`, width: '188px' }">
          <b class="mr-2 text-[--cream]" :class="narrow ? 'text-[14.5px]' : 'block text-[17px]'">{{ field.name }}</b>
          <span class="text-[13px] text-[--mist]">{{ field.question }}</span>
          <p v-if="chosen[field.id] && (state[field.id] === 'there' || state[field.id] === 'stuck')" class="why m-0 text-[13px] leading-[1.22]" :class="narrow ? 'mt-0.5 max-w-[284px]' : 'mt-1'">
            <Icon :name="state[field.id] === 'there' ? 'mdi:check-circle' : 'mdi:close-circle'" class="mb-0.5 mr-1 inline-block align-middle text-[15px]" :class="state[field.id] === 'there' ? 'text-[--leaf]' : 'text-[--orange]'" />{{ field.ways[chosen[field.id]!].why }}
          </p>
        </div>
        <span v-if="chosen[field.id]" :key="chosen[field.id]!" class="socket" :style="{ left: `${view.socket.x - 23}px`, top: `${i * view.lane + view.socket.y - 23}px` }"><Icon :name="lamp(chosen[field.id]!).icon" /></span>
      </div>

      <InteractiveToken v-for="(one, i) in LAMPS" :id="one.id" :key="one.id" v-bind="traySpot(i)" :label="one.name" :disabled="busy">
        <span class="flex w-[86px] flex-col items-center gap-1">
          <span class="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-[--mist] bg-[#34345f] text-[25px]"><Icon :name="one.icon" /></span>
          <span class="text-center text-[12.5px] font-semibold leading-tight">{{ one.name }}</span>
        </span>
      </InteractiveToken>
    </InteractiveStage>

    <template #actions>
      <button type="button" class="btn btn-primary btn-sm" :disabled="busy || !chosen.tech" @click="go">Go</button>
      <button v-if="mode === 'choose'" type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Start again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.socket {
  position: absolute;
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border: 2px solid var(--cream);
  border-radius: 50%;
  background: var(--sun);
  color: var(--night);
  font-size: 23px;
  animation: plug 0.4s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.why {
  animation: why 0.5s ease backwards;
}
@keyframes plug {
  from {
    transform: scale(0.3);
  }
}
@keyframes why {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
</style>
