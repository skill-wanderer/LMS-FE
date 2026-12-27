<script setup lang="ts">
import type { StagePoint } from '~/composables/useStage'
import { CHARTS, STORM, driftedHeading, legLength, plannedRoute, sailLeg, turnBetween, windOn, type Position } from '~/utils/interactive/voyage'

const CRATES = [
  { id: 'course', name: 'A course I outgrew' },
  { id: 'notes', name: 'Notes for an old version' },
  { id: 'plan', name: 'A plan from five years ago' },
  { id: 'craft', name: 'How I handle hard subjects', keep: true },
]

const { narrow, W, H, held, busy, calm, onTick, play, wait, tween, burst, stop } = useStage([760, 500], [360, 596])
const fogId = useId()
const glowId = useId()

const FOG = ['#3a3c66', '#33355c', '#454873']
const START = 'Drag the arrow to point your ship at the flag, then sail. There is no clock on board.'
const say = ref(START)
const mode = ref<'port' | 'sea' | 'arrived'>('port')

const view = computed(() => narrow.value
  ? {
      ...CHARTS.tall, hand: 60, clear: 92, rose: { x: 184, y: 226 },
      islands: [{ id: 'light', name: 'to the island with the lighthouse', ...CHARTS.tall.light }, { id: 'palm', name: 'to the island with the palm', x: 292, y: 330 }, { id: 'rock', name: 'to the rocky island', x: 84, y: 116 }],
    }
  : {
      ...CHARTS.wide, hand: 66, clear: 112, rose: { x: 424, y: 250 },
      islands: [{ id: 'light', name: 'to the island with the lighthouse', ...CHARTS.wide.light }, { id: 'palm', name: 'to the island with the palm', x: 610, y: 318 }, { id: 'rock', name: 'to the rocky island', x: 306, y: 82 }],
    })
const ship = reactive({ x: 0, y: 0 })
const heading = ref(-0.4)
const goalId = ref('light')
const goal = computed(() => view.value.islands.find(one => one.id === goalId.value)!)
const legs = ref<number[]>([])
const bearings = ref(0)
const known = ref(false)
const fog = ref(0)
const beam = ref(0)
const storm = ref(0)
const trail = ref<Position[]>([])
const plan = ref<Position[]>([])
const planned = ref(0)
let firstHeading = 0

// ---- Cargo
const hold = ref<string[]>([])
/** Crates in the water, and since when. */
const overboard = reactive<Record<string, Position & { since: number }>>({})
const weight = computed(() => hold.value.filter(id => id !== 'craft').length)
const reach = computed(() => legLength(view.value, weight.value))
const crateSpot = (i: number) => narrow.value
  ? { x: i % 2 ? 268 : 92, y: 500 + Math.floor(i / 2) * 54 }
  : { x: 104 + i * 184, y: 462 }

// ---- Weather
const clock = ref(0)
const gust = reactive({ x: 0, y: 0 })
const streaks = Array.from({ length: 12 }, (_, i) => ({ x: (i * 197) % 760, y: (i * 89) % 400 }))
const blown = ref(0)
onTick((dt) => {
  clock.value += dt
  for (const [id, { since }] of Object.entries(overboard)) if (clock.value - since > 2.6) delete overboard[id]
  const strong = Math.hypot(gust.x, gust.y)
  blown.value += dt * strong * 420
  const wanted = mode.value === 'arrived' ? 0 : legs.value.length && !busy.value ? 1 : fog.value
  fog.value += (wanted - fog.value) * (1 - Math.exp(-2.2 * dt))
})
const wrap = (value: number, size: number) => ((value % size) + size) % size
const wind = computed(() => {
  const strong = Math.hypot(gust.x, gust.y)
  if (strong < 0.05) return ''
  const [dx, dy] = [gust.x / strong, gust.y / strong]
  return streaks.map(({ x, y }, i) => {
    const far = blown.value * (0.8 + (i % 3) * 0.2)
    return `M${wrap(x + dx * far, W.value + 80) - 40} ${wrap(y + dy * far, view.value.height + 60) - 30}l${dx * 34} ${dy * 34}`
  }).join('')
})
const drops = Array.from({ length: 26 }, (_, i) => ({ x: i * 61, y: i * 83 }))
const rain = computed(() => drops.map(({ x, y }) => `M${wrap(x - clock.value * 420, W.value)} ${wrap(y + clock.value * 700, view.value.height)}l-5 15`).join(''))

// ---- The chart
const grid = computed(() => {
  const { height } = view.value
  const lines = (size: number, line: (at: number) => string) => Array.from({ length: Math.floor(size / 60) }, (_, i) => line((i + 1) * 60)).join('')
  return lines(W.value, x => `M${x} 0V${height}`) + lines(height, y => `M0 ${y}H${W.value}`)
})
/** Ripples in three groups, so that they do not all bob at once. */
const ripples = computed(() => [0, 1, 2].map(group => Array.from({ length: 4 }, (_, i) => {
  const n = i * 3 + group + 1
  return `M${(n * 173) % (W.value - 40) + 10} ${(n * 97) % (view.value.height - 50) + 30}q6 -6 12 0t12 0`
}).join('')))

const leaving = computed(() => busy.value && legs.value.length === 1 && !bearings.value)
const clear = computed(() => fog.value < 0.4 || known.value)
const thick = computed(() => fog.value * (known.value ? 0.72 : 0.97))
/** How well an island can be seen: hardly in the fog, unless it is close, or its light has been found. */
function seen(island: Position & { id: string }) {
  const close = (view.value.clear + 30 - Math.hypot(island.x - ship.x, island.y - ship.y)) / 40
  return Math.min(1, Math.max(1 - thick.value, island.id === goalId.value ? beam.value : 0, close))
}
const zones = computed(() => {
  if (busy.value || mode.value === 'arrived') return []
  if (held.value === 'flag') return view.value.islands.map(({ id, name, x, y }) => ({ id, label: name, x: x - 44, y: y - 44, w: 88, h: 78 }))
  if (hold.value.includes(held.value ?? '')) return [{ id: 'sea', label: 'over the side', x: 6, y: 6, w: W.value - 12, h: view.value.height - 12 }]
  return []
})

function drop(token: string, zone: string, at: StagePoint) {
  if (token === 'flag') {
    if (zone === goalId.value) return
    goalId.value = zone
    say.value = 'New heading. On the liner that is called failing a year. On your own ship it is called steering.'
    return
  }
  if (token === 'craft') {
    say.value = 'Keep that one. The cargo may go over the side. The seamanship stays with you.'
    return
  }
  hold.value = hold.value.filter(id => id !== token)
  const y = Math.min(at.y, view.value.height - 30)
  overboard[token] = { x: at.x, y, since: clock.value }
  burst(at.x, y, { n: 18, colors: ['var(--cream)', '#7f93cf'], speed: 120, up: 170, gravity: 700, life: 0.8 })
  say.value = weight.value
    ? 'Over the side. The time it cost you is gone either way. The ship rides higher, and every leg now takes you further.'
    : 'Nothing left but what you need. The ship has never been this fast.'
}

function steer(at: StagePoint) {
  heading.value = Math.atan2(at.y - ship.y, at.x - ship.x)
}
function nudge(event: KeyboardEvent) {
  const turn = { ArrowLeft: -4, ArrowRight: 4 }[event.key]
  if (!turn) return
  event.preventDefault()
  heading.value += turn * Math.PI / 180
}

const near = (point: Position) => Math.hypot(point.x - goal.value.x, point.y - goal.value.y) < view.value.near

function sail() {
  const from = { ...ship }
  const set = heading.value
  const leg = legs.value.length
  const distance = reach.value
  const blind = fog.value > 0.5 && !known.value
  if (!leg) firstHeading = set
  legs.value.push(distance)
  mode.value = 'sea'
  known.value = false
  beam.value = 0
  Object.assign(gust, windOn(leg))
  play(async () => {
    if (!leg) say.value = 'You are off. There are voices from the shore. They are on the shore. You are not.'
    else if (leg === STORM) say.value = 'A storm. You do not get through it by being clever. You get through it by still being afloat.'
    else say.value = blind ? 'Sailing blind...' : 'Steady...'
    let landed = false
    await tween(leg === STORM ? 2600 : 1800, (p) => {
      if (landed) return
      const at = sailLeg(from, set, distance, leg, p)
      heading.value = driftedHeading(set, leg, p)
      ship.x = Math.min(W.value - 24, Math.max(24, at.x))
      ship.y = Math.min(view.value.height - 24, Math.max(24, at.y))
      storm.value = leg === STORM ? Math.sin(p * Math.PI) : 0
      const last = trail.value.at(-1)
      if (!last || Math.hypot(last.x - ship.x, last.y - ship.y) > 9) trail.value.push({ ...ship })
      landed = near(ship)
    }, p => p)
    storm.value = 0
    if (landed) return arrive()
    Object.assign(gust, { x: gust.x * 0.25, y: gust.y * 0.25 })
    if (!leg) say.value = 'The wind pushed you off your line, and now there is fog. You cannot tell whether you are getting closer. Take a bearing.'
    else if (weight.value === 3 && leg === 1) say.value = 'You are slow. Look in the hold. If you were loading this ship today, would you take all of it aboard? Drag what you would leave behind into the sea.'
    else if (blind) say.value = 'You are somewhere else now, and that is all you know. A bearing would tell you where.'
    else if (leg === STORM) say.value = 'It blew you back, and you are still afloat. That is not failure, that is weather. Take a bearing.'
    else say.value = 'You used what you had and moved. Now find out what it was worth. Take a bearing.'
  })
}

function look() {
  bearings.value++
  play(async () => {
    say.value = 'You look for the light...'
    await tween(900, p => (beam.value = p))
    known.value = true
    const off = Math.round(Math.abs(turnBetween(heading.value, Math.atan2(goal.value.y - ship.y, goal.value.x - ship.x))))
    say.value = off > 6
      ? `There it is. You are ${off} degrees off. Turn the arrow towards the light, allow for the wind, and sail again.`
      : 'There it is, and you are pointing straight at it. Hold this heading.'
  })
}

async function arrive() {
  Object.assign(gust, { x: 0, y: 0 })
  mode.value = 'arrived'
  const from = { ...ship }
  await tween(500, (p) => {
    ship.x = from.x + (goal.value.x - 6 - from.x) * p
    ship.y = from.y + (goal.value.y + 30 - from.y) * p
  })
  burst(goal.value.x, goal.value.y, { n: 44, speed: 280 })
  say.value = `You are here, after ${legs.value.length} ${legs.value.length === 1 ? 'leg' : 'legs'} and ${bearings.value} ${bearings.value === 1 ? 'bearing' : 'bearings'}, and nobody was holding a stopwatch.`
  await wait(2200)
  plan.value = plannedRoute(view.value.start, firstHeading, legs.value)
  await tween(1600, p => (planned.value = p), p => p)
  const end = plan.value.at(-1)!
  say.value = near(end)
    ? 'The grey line is the plan you made in port. This once, it would have made it too. Do not count on that.'
    : 'The grey line is where the plan you made in port would have taken you. A timetable has to guess the weather. A navigator can look out of the window.'
}

function restart() {
  stop()
  Object.assign(ship, view.value.start)
  heading.value = -0.75
  goalId.value = 'light'
  legs.value = []
  bearings.value = 0
  known.value = false
  fog.value = 0
  beam.value = 0
  storm.value = 0
  trail.value = []
  plan.value = []
  planned.value = 0
  hold.value = CRATES.map(crate => crate.id)
  for (const id of Object.keys(overboard)) delete overboard[id]
  Object.assign(gust, { x: 0, y: 0 })
  mode.value = 'port'
  say.value = START
}
restart()
// The two layouts are different charts, so turning the phone starts a new voyage.
watch(narrow, restart)

const handle = computed(() => ({ x: ship.x + Math.cos(heading.value) * view.value.hand, y: ship.y + Math.sin(heading.value) * view.value.hand }))
const line = (points: Position[]) => points.map((point, i) => `${i ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join('')
const shownPlan = computed(() => plan.value.slice(0, Math.ceil(plan.value.length * planned.value)))
const lightTurn = computed(() => (calm.value ? 200 : clock.value * 70))
</script>

<template>
  <InteractiveScene
    title="Your Own Ship"
    intro="No timetable, no route, and nobody waiting on the other side with a stopwatch. Point the ship, sail a little, find out where you are, and correct."
    :say="say"
  >
    <InteractiveStage :zones="zones" @drop="drop">
      <template #scene>
        <defs>
          <!-- Fog in three colours, with a clear circle around the ship -->
          <radialGradient v-for="(color, i) in FOG" :id="`${fogId}${i}`" :key="color" gradientUnits="userSpaceOnUse" :cx="ship.x" :cy="ship.y" :r="view.clear">
            <stop offset=".55" :stop-color="color" stop-opacity="0" /><stop offset="1" :stop-color="color" />
          </radialGradient>
          <radialGradient :id="glowId"><stop offset=".55" stop-color="#1d2a52" /><stop offset="1" stop-color="#1d2a52" stop-opacity="0" /></radialGradient>
        </defs>

        <rect :width="W" :height="view.height" fill="#1d2a52" />
        <path :d="grid" stroke="#2b3b6d" stroke-width="1" />
        <g fill="none" stroke="#4a5d99" stroke-width="2" stroke-linecap="round">
          <path v-for="(ripple, i) in ripples" :key="i" :d="ripple" :transform="`translate(0 ${Math.sin(clock * 1.4 + i * 2) * 2.5})`" />
        </g>

        <g :transform="`translate(${view.rose.x} ${view.rose.y})`" opacity=".5">
          <circle r="32" fill="none" stroke="var(--mist)" stroke-width="1.500" /><path v-for="n in 4" :key="n" d="M0 -29L5 -5H-5z" :fill="n === 4 ? 'var(--orange)' : 'var(--mist)'" :transform="`rotate(${n * 90})`" />
        </g>

        <!-- Port, and the people who stay there -->
        <path :d="`M0 ${view.start.y - 46}q30 4 36 26q34 8 30 34q30 10 26 ${view.height - view.start.y - 14}H0z`" fill="#5d5f97" stroke="var(--mist)" stroke-width="2.500" />
        <g :transform="`translate(17 ${view.start.y + 16}) scale(.37)`">
          <InteractivePerson v-for="n in 2" :key="n" :x="(n - 1) * 47" :y="0" look="expert" :pose="leaving ? 'shrug' : 'stand'" mood="calm" />
        </g>
        <g v-if="leaving" class="voices">
          <rect x="10" :y="view.start.y - 112" width="178" height="32" rx="10" fill="var(--cream)" /><path :d="`M30 ${view.start.y - 81}l4 12l10 -12z`" fill="var(--cream)" />
          <text x="99" :y="view.start.y - 91" text-anchor="middle" font-size="12.500" font-weight="700" fill="var(--night)">Why not a proper course?</text>
        </g>

        <!-- Where you have been -->
        <path v-if="trail.length" :d="line([...trail, ship])" fill="none" stroke="var(--orange)" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" />
        <path v-if="wind" :d="wind" stroke="var(--cream)" stroke-width="2" stroke-linecap="round" :opacity="busy ? 0.55 : 0.18" />

        <g v-if="thick > 0.01" :opacity="thick">
          <rect :width="W" :height="view.height" :fill="`url(#${fogId}0)`" />
          <ellipse v-for="n in 9" :key="n" :cx="wrap((n * 131) + clock * (6 + n), W + 240) - 120" :cy="(n * 71) % view.height" rx="118" ry="34" :fill="`url(#${fogId}${1 + n % 2})`" fill-opacity=".75" />
        </g>
        <!-- The light, once you have looked for it -->
        <g v-if="beam" :opacity="fog">
          <path :d="`M${ship.x} ${ship.y}L${goal.x - 30} ${goal.y - 30}L${goal.x + 30} ${goal.y + 30}z`" fill="#1d2a52" :opacity="beam * 0.8" />
          <circle :cx="goal.x" :cy="goal.y" :r="96 * beam" :fill="`url(#${glowId})`" />
        </g>
        <path v-if="known" :d="`M${ship.x} ${ship.y}L${goal.x} ${goal.y}`" stroke="var(--sun)" stroke-width="2" stroke-dasharray="6 7" />

        <g v-for="island in view.islands" :key="island.id" :transform="`translate(${island.x} ${island.y})`" :opacity="seen(island)">
          <ellipse cy="13" rx="44" ry="17" fill="#2b3f78" /><path d="M-34 12q4 -20 26 -20q8 -8 22 -2q20 2 20 20q-32 10 -68 2z" fill="var(--cream)" />
          <template v-if="island.id === 'light'">
            <g v-if="known || mode === 'arrived' || !fog" :transform="`translate(-8 -42) rotate(${lightTurn})`"><path d="M0 0L74 -15V15z" fill="var(--sun)" opacity=".28" /><path d="M0 0L-74 -15V15z" fill="var(--sun)" opacity=".28" /></g>
            <path d="M-15 -4L-12 -36h8L-1 -4z" fill="var(--orange)" /><path d="M-14 -14h12l-.6 -8h-10.800z" fill="var(--cream)" /><circle cx="-8" cy="-42" r="6" fill="var(--sun)" />
          </template>
          <template v-else-if="island.id === 'palm'">
            <path d="M-12 -4q-2 -18 5 -30" fill="none" stroke="var(--ember)" stroke-width="4" stroke-linecap="round" /><path d="M-7 -34q-14 -6 -19 6M-7 -34q-10 -14 -22 -8M-7 -34q2 -14 14 -10M-7 -34q14 -4 18 8" fill="none" stroke="var(--leaf)" stroke-width="4.500" stroke-linecap="round" />
          </template>
          <path v-else d="M-24 2L-12 -26L-2 -10L6 -22L18 2z" fill="#8f8fd0" />
        </g>
        <!-- Where the plan would have gone -->
        <path v-if="shownPlan.length" :d="line(shownPlan)" fill="none" stroke="var(--mist)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" />
        <g v-if="planned === 1" :transform="`translate(${plan.at(-1)!.x} ${plan.at(-1)!.y})`" stroke="var(--mist)" stroke-width="4" stroke-linecap="round"><path d="M-7 -7L7 7M7 -7L-7 7" /></g>
        <g v-if="storm" :opacity="storm">
          <rect :width="W" :height="view.height" fill="#0c0f22" opacity=".45" />
          <path :d="rain" stroke="#9fb0e6" stroke-width="2" stroke-linecap="round" />
        </g>

        <!-- The ship -->
        <path v-if="mode !== 'arrived' && !busy" :d="`M${ship.x} ${ship.y}L${handle.x} ${handle.y}`" stroke="var(--cream)" stroke-width="2.500" stroke-dasharray="4 6" />
        <g :transform="`translate(${ship.x} ${ship.y}) rotate(${heading * 180 / Math.PI + Math.sin(clock * (storm ? 9 : 2)) * (storm ? 14 : 2.5)})`">
          <path d="M27 0Q12 -12 -19 -9.500Q-23 0 -19 9.500Q12 12 27 0z" fill="var(--cream)" stroke="#14142a" stroke-width="1.500" />
          <path d="M-13 -5.500h20v11h-20z" fill="#d8cdb4" /><rect v-for="n in weight" :key="n" :x="-19 + n * 7" y="-3" width="5.500" height="6" fill="var(--ember)" />
          <path d="M3 -17Q17 0 3 17Q-3 0 3 -17z" fill="var(--orange)" stroke="#14142a" stroke-width="1.500" />
        </g>

        <!-- The hold -->
        <rect :y="view.height" :width="W" :height="H - view.height" fill="var(--dusk)" />
        <text x="18" :y="view.height + 25" font-size="13.500" font-weight="700" fill="var(--cream)">In the hold</text>
        <g :transform="`translate(${W - 18} ${view.height + 21})`">
          <text x="-62" y="4" text-anchor="end" font-size="13.500" font-weight="600" fill="var(--mist)">Speed</text>
          <path v-for="n in 4" :key="n" :d="`M${(n - 4) * 14 - 10} -6l8 6l-8 6z`" :fill="n <= 4 - weight ? 'var(--sun)' : 'var(--slate)'" />
        </g>
      </template>

      <InteractiveToken
        v-if="mode !== 'arrived' && !busy"
        id="heading"
        free
        :x="handle.x"
        :y="handle.y"
        label="The heading of your ship. Turn it with the left and right arrow keys."
        @move="steer"
        @keydown="nudge"
      >
        <span class="grid h-11 w-11 place-items-center rounded-full border-2 border-[--night] bg-[--sun] text-[26px] text-[--night]" :class="{ beckon: mode === 'port' }"><Icon name="mdi:navigation" :style="{ transform: `rotate(${heading * 180 / Math.PI + 90}deg)` }" /></span>
      </InteractiveToken>

      <InteractiveToken id="flag" :x="goal.x + 14" :y="goal.y - 28" label="The flag on the island you are sailing to" :disabled="busy || mode === 'arrived' || !clear">
        <span class="grid h-11 w-11 place-items-center transition-opacity duration-500" :class="{ 'opacity-0': !clear && mode !== 'arrived' }">
          <svg width="30" height="40" viewBox="0 0 30 40" class="overflow-visible"><path d="M4 39V3" stroke="var(--night)" stroke-width="7" stroke-linecap="round" /><path d="M4 39V3" stroke="var(--cream)" stroke-width="3.500" stroke-linecap="round" /><path d="M5 3q11 -5 22 1l-6 7l6 7q-11 -5 -22 0z" fill="var(--orange)" stroke="var(--night)" stroke-width="1.500" /></svg>
        </span>
      </InteractiveToken>

      <template v-for="(crate, i) in CRATES" :key="crate.id">
        <InteractiveToken
          v-if="hold.includes(crate.id) || overboard[crate.id]"
          :id="crate.id"
          :x="overboard[crate.id]?.x ?? crateSpot(i).x"
          :y="overboard[crate.id] ? overboard[crate.id]!.y + Math.sin(clock * 3) * 4 : crateSpot(i).y"
          :label="crate.name"
          :disabled="busy || mode === 'arrived' || Boolean(overboard[crate.id])"
        >
          <span class="crate" :class="[narrow ? 'w-[166px] text-[13px]' : 'w-[172px] text-[13.5px]', { sinking: overboard[crate.id] }]">{{ crate.name }}</span>
        </InteractiveToken>
      </template>
    </InteractiveStage>

    <template #actions>
      <template v-if="mode !== 'arrived'">
        <button type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="sail">{{ legs.length ? 'Sail on' : 'Set sail' }}</button>
        <button v-if="legs.length" type="button" class="btn btn-outline btn-sm" :disabled="busy || known" @click="look">Take a bearing</button>
      </template>
      <button v-if="legs.length" type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Start a new voyage</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.crate {
  display: grid;
  height: 44px;
  place-items: center;
  border: 2px solid var(--cream);
  border-radius: 5px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0 5px, transparent 5px calc(100% - 5px), rgba(0, 0, 0, 0.22) calc(100% - 5px)), var(--ember);
  padding: 0 10px;
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
}
.beckon {
  animation: beckon 1.4s ease-out infinite;
}
.sinking {
  animation: sink 2.6s ease-in forwards;
}
.voices {
  animation: voices 1.8s ease both;
}
@keyframes beckon {
  from {
    box-shadow: 0 0 0 0 rgba(255, 217, 61, 0.6);
  }
  to {
    box-shadow: 0 0 0 18px rgba(255, 217, 61, 0);
  }
}
@keyframes sink {
  40% {
    opacity: 1;
    transform: rotate(-4deg);
  }
  100% {
    opacity: 0;
    transform: rotate(9deg) scale(0.6);
  }
}
@keyframes voices {
  0%,
  100% {
    opacity: 0;
  }
  20%,
  80% {
    opacity: 1;
  }
}
</style>
