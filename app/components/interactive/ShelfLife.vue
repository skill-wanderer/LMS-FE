<script setup lang="ts">
type Tier = 'principle' | 'practice' | 'tool'

/** `lasts` is in months. */
const SLABS: { id: string, name: string, tier: Tier, lasts: number }[] = [
  { id: 'app', name: 'This year\'s design app', tier: 'tool', lasts: 5 },
  { id: 'cause', name: 'Telling cause from coincidence', tier: 'principle', lasts: Infinity },
  { id: 'teams', name: 'How teams organise work', tier: 'practice', lasts: 44 },
  { id: 'button', name: 'Where the export button is', tier: 'tool', lasts: 8 },
  { id: 'break', name: 'Breaking a big problem down', tier: 'principle', lasts: Infinity },
  { id: 'tradeoffs', name: 'Trade-offs the industry accepts', tier: 'practice', lasts: 62 },
  { id: 'shortcuts', name: 'The shortcuts in version 4', tier: 'tool', lasts: 11 },
  { id: 'explain', name: 'What makes an explanation good', tier: 'principle', lasts: Infinity },
  { id: 'workflow', name: 'A professional workflow', tier: 'practice', lasts: 80 },
]
const TIERS: Record<Tier, { last: string, color: string, text: string, rubble: string[] }> = {
  principle: { last: 'decades', color: 'var(--cream)', text: 'var(--night)', rubble: ['var(--cream)'] },
  practice: { last: 'years', color: '#8f8fd0', text: 'var(--night)', rubble: ['#8f8fd0', 'var(--slate)'] },
  tool: { last: 'months', color: 'var(--orange)', text: '#fff', rubble: ['var(--orange)', 'var(--ember)'] },
}
const ROOM = 5

const { narrow, W, H, busy, onTick, play, wait, tween, burst, stop } = useStage([760, 470], [360, 590])

const START = 'You have time to learn five things. Drag five of them under your feet. You will be standing on them for the next ten years.'
const say = ref(START)
const stack = ref<string[]>([])
const gone = ref<string[]>([])
const known = ref(false)
const month = ref(0)
const years = ref(false)
const paid = ref<boolean | null>(null)
const coin = ref(0)
const you = reactive({ y: 0, vy: 0, thump: 0 })

const view = computed(() => narrow.value
  ? { x: 180, ground: 318, w: 212, h: 31 }
  : { x: 200, ground: 408, w: 236, h: 34 })
const slab = (id: string) => SLABS.find(one => one.id === id)!
const count = (tier: Tier, ids = stack.value) => ids.filter(id => slab(id).tier === tier).length
const footing = computed(() => view.value.ground - stack.value.length * view.value.h)
you.y = footing.value

function traySpot(i: number) {
  return narrow.value
    ? { x: i % 2 ? 269 : 91, y: 352 + Math.floor(i / 2) * 46 }
    : { x: 580, y: 46 + i * 43 }
}
function spot(id: string) {
  const at = stack.value.indexOf(id)
  return at < 0 ? traySpot(SLABS.findIndex(one => one.id === id)) : { x: view.value.x, y: view.value.ground - view.value.h * (at + 0.5) }
}

const zones = computed(() => {
  const { x, ground, w } = view.value
  const top = narrow.value ? 20 : 60
  return years.value ? [] : [
    { id: 'stack', label: 'under your feet', x: x - w / 2 - 12, y: top, w: w + 24, h: (narrow.value ? ground : H.value - 5) - top },
    ...(stack.value.length ? [{ id: 'tray', label: 'back with the others', x: narrow.value ? 0 : 440, y: narrow.value ? 330 : 10, w: narrow.value ? 360 : 310, h: narrow.value ? 250 : 440 }] : []),
  ]
})

onTick((dt) => {
  const floor = footing.value
  if (you.y < floor - 0.5 || you.vy < 0) {
    you.vy += 1900 * dt
    you.y = Math.min(floor, you.y + you.vy * dt)
    if (you.y >= floor) {
      if (you.vy > 330) you.thump = 1
      you.vy = 0
    }
  }
  else you.y += (floor - you.y) * (1 - Math.exp(-14 * dt))
  you.thump = Math.max(0, you.thump - dt * 3.2)
})

function put(id: string, zone: string) {
  if (zone === 'tray') {
    stack.value = stack.value.filter(one => one !== id)
    return
  }
  if (stack.value.includes(id)) return
  if (stack.value.length === ROOM) {
    say.value = 'There is only time for five. Put one back first.'
    return
  }
  stack.value.push(id)
  const left = ROOM - stack.value.length
  say.value = left ? `${left} more.` : 'Five things, and you are standing on them. Now let time pass.'
}

function run() {
  years.value = true
  gone.value = []
  month.value = 0
  play(async () => {
    say.value = 'Monday morning. There is a job to do today.'
    await wait(900)
    paid.value = count('tool') > 0
    if (paid.value) {
      await tween(700, p => (coin.value = p))
      burst(view.value.x, you.y - 60, { n: 12, colors: ['var(--sun)'] })
      say.value = 'You knew the tool, so you got paid. That is what tools are for.'
    }
    else say.value = 'You did not know a single tool, so somebody else got the job.'
    await wait(2300)
    say.value = 'Now let the years go by...'
    await tween(8200, (p) => {
      month.value = 120 * p ** 2.2
      const due = stack.value.find(id => slab(id).lasts <= month.value)
      if (due) crumble(due)
    }, p => p)
    for (const id of stack.value.filter(one => slab(one).lasts < Infinity)) crumble(id)
    await wait(700)
    known.value = true
    settle()
  })
}

function crumble(id: string) {
  const { x, w } = view.value
  burst(x, spot(id).y, { n: 16, colors: TIERS[slab(id).tier].rubble, wide: w, speed: 90, up: 60, gravity: 900, size: 11, life: 0.9 })
  gone.value.push(id)
  stack.value = stack.value.filter(one => one !== id)
}

function settle() {
  const left = stack.value.length
  const tools = gone.value.filter(id => slab(id).tier === 'tool').length
  if (left >= 3 && paid.value) {
    burst(view.value.x, you.y - 60, { n: 40, speed: 280 })
    say.value = 'Paid on Monday, and still standing ten years later. Most of your time on principles, some on practices, and only the tools that today\'s work needs.'
  }
  else if (left >= 3) say.value = 'You are standing high, but nobody paid you on Monday. The job in front of you needs at least one tool. Try again, now that you can see what lasts.'
  else if (!left) say.value = 'All of it is gone. You worked just as hard as anybody, and you are back on the ground. Try again, now that you can see what lasts.'
  else say.value = `${left} of 5 still ${left === 1 ? 'holds' : 'hold'} you up. ${tools > 1 ? 'The tools went in the first year.' : 'The practices took a few years to go.'} Try again, now that you can see what lasts.`
}

function again() {
  stop()
  stack.value = []
  gone.value = []
  years.value = false
  paid.value = null
  coin.value = 0
  month.value = 0
  say.value = known.value ? 'Cream lasts decades, purple lasts years, orange lasts months. Build one that gets you paid on Monday and still holds in ten years.' : START
}

const date = computed(() => month.value < 12 ? `Month ${Math.floor(month.value)}` : `Year ${Math.floor(month.value / 12)}`)
const sun = computed(() => {
  const angle = Math.PI + (month.value / 12) * Math.PI
  return { x: W.value / 2 + Math.cos(angle) * (W.value * 0.46), y: view.value.ground + Math.sin(angle) * (view.value.ground - 44) }
})
const tree = computed(() => 0.35 + Math.min(1, month.value / 120) * 0.75)
</script>

<template>
  <InteractiveScene
    title="Ten Years in Ten Seconds"
    intro="Everything you learn has a shelf life, and it is not printed on the label. Choose what to stand on, then let time pass and see what is left."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="[traySpot(4), { x: view.x, y: view.ground - 30 }]" @drop="put">
      <template #scene>
        <circle v-if="years && !known || years && month < 120" :cx="sun.x" :cy="sun.y" r="17" fill="var(--sun)" />
        <rect :y="view.ground" :width="W" :height="H - view.ground" fill="var(--dusk)" />
        <path :d="`M0 ${view.ground}H${W}`" stroke="var(--slate)" stroke-width="2" />

        <g :transform="`translate(${narrow ? 42 : 48} ${view.ground}) scale(${tree * (narrow ? 0.85 : 1)})`">
          <path d="M-5 0q3 -30 1 -58h8q-2 28 1 58z" fill="var(--slate)" />
          <circle cy="-84" r="34" fill="#35356a" /><circle cx="-20" cy="-64" r="20" fill="#35356a" /><circle cx="21" cy="-66" r="21" fill="#2f2f60" />
        </g>

        <rect v-for="n in ROOM - stack.length" v-show="!years" :key="n" :x="view.x - view.w / 2" :y="view.ground - view.h * (stack.length + n) + 2" :width="view.w" :height="view.h - 4" rx="6" fill="none" stroke="var(--slate)" stroke-width="1.500" stroke-dasharray="5 6" :opacity="0.75 - n * 0.1" />

        <g v-if="known" class="appear" :transform="`translate(${narrow ? 34 : 84} ${narrow ? 577 : 444})`">
          <g v-for="(tier, i) in (['tool', 'practice', 'principle'] as const)" :key="tier" :transform="`translate(${i * (narrow ? 104 : 116)} 0)`">
            <rect y="-11" width="14" height="14" rx="3" :fill="TIERS[tier].color" /><text x="21" y="1" font-size="13" font-weight="600" fill="var(--cream)">{{ TIERS[tier].last }}</text>
          </g>
        </g>

        <g v-if="years" class="appear">
          <text :x="narrow ? 344 : view.x" :y="narrow ? 34 : 40" :text-anchor="narrow ? 'end' : 'middle'" :font-size="narrow ? 22 : 27" font-weight="800" fill="var(--cream)">{{ date }}</text>
        </g>
        <g v-if="paid !== null" :transform="`translate(${narrow ? 344 : view.x} ${narrow ? 54 : 62})`" class="appear">
          <text :text-anchor="narrow ? 'end' : 'middle'" font-size="13" font-weight="700" :fill="paid ? 'var(--sun)' : 'var(--mist)'">{{ paid ? 'Paid on Monday' : 'Not paid on Monday' }}</text>
        </g>
        <g v-if="coin > 0 && coin < 1" :transform="`translate(${W - (W - view.x) * coin} ${you.y - 60 - Math.sin(coin * Math.PI) * 90})`">
          <circle r="13" fill="var(--sun)" stroke="#b98d00" stroke-width="2.500" /><path d="M0 -6v12M-3.500 -3h5a2.500 2.500 0 0 1 0 6h-5" fill="none" stroke="#7a5c00" stroke-width="2" />
        </g>

        <InteractivePerson
          :x="view.x" :y="you.y" :size="(narrow ? 0.92 : 1.05)"
          :pose="you.vy > 200 ? 'cheer' : known && years && stack.length >= 3 && paid ? 'cheer' : years && known && stack.length < 3 ? 'shrug' : 'stand'"
          :mood="you.vy > 200 || you.thump > 0.2 ? 'oh' : years && known && stack.length < 3 || paid === false ? 'sad' : 'happy'"
        />
      </template>

      <InteractiveToken
        v-for="one in SLABS"
        :id="one.id"
        :key="one.id"
        v-bind="spot(one.id)"
        :label="known ? `${one.name}, lasts ${TIERS[one.tier].last}` : one.name"
        :falls="stack.includes(one.id)"
        :disabled="years"
      >
        <span
          class="grid items-center rounded-md border-2 px-2 text-center font-semibold leading-tight transition-colors duration-500"
          :class="[narrow ? 'text-[12.5px]' : 'text-[14px]', { 'opacity-30': gone.includes(one.id) }]"
          :style="{
            width: `${stack.includes(one.id) || !narrow ? view.w : 170}px`,
            height: `${stack.includes(one.id) || !narrow ? view.h - 2 : 40}px`,
            background: known ? TIERS[one.tier].color : '#34345f',
            borderColor: known ? TIERS[one.tier].color : 'var(--mist)',
            color: known ? TIERS[one.tier].text : 'var(--cream)',
          }"
        >{{ one.name }}</span>
      </InteractiveToken>
    </InteractiveStage>

    <template #actions>
      <button v-if="!years" type="button" class="btn btn-primary btn-sm" :disabled="stack.length < ROOM" @click="run">Let ten years pass</button>
      <button v-else type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="again">Build another one</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.appear {
  animation: appear 0.4s ease backwards;
}
@keyframes appear {
  from {
    opacity: 0;
  }
}
</style>
