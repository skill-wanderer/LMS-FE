<script setup lang="ts">
import { DECOYS, PRICES, check, levelNextWeek, levelToday, type Session } from '~/utils/interactive/recall'

const { narrow, W, H, busy, calm, onTick, play, wait, tween, burst, stop } = useStage([760, 500], [360, 624])
const headId = useId()

const READ = 'Two pages, five things. Read them, and when you feel that you know them, close the book.'
const say = ref(READ)
const phase = ref<'read' | 'recall' | 'check' | 'plan'>('read')
const closed = ref(false)
const cards = ref<{ id: string, text: string }[]>([])
/** The five lines of the page they fill in. */
const lines = ref<(string | null)[]>([])
const verdict = reactive<Record<string, 'right' | 'wrong' | 'missing'>>({})

const view = computed(() => narrow.value
  ? {
      page: { w: 168, h: 250 }, book: { read: [180, 300, 1.04], recall: [180, 62, 0.42], check: [180, 487, 1], plan: [180, 62, 0.1] },
      sheet: { x: 180, y: 122, w: 336, h: 226, first: 170, gap: 38 }, line: [316, 33], card: [164, 54], tray: 360,
      head: { x: 180, y: 318, r: 94 }, slot: (i: number) => ({ x: 48 + i * 88, y: 58 }), days: { x: 180, y: 176 }, supply: [[96, 536], [264, 536]],
    }
  : {
      page: { w: 200, h: 236 }, book: { read: [380, 246, 1.42], recall: [198, 166, 1.06], check: [194, 166, 0.9], plan: [200, 166, 0.1] },
      sheet: { x: 566, y: 20, w: 356, h: 292, first: 84, gap: 48 }, line: [330, 41], card: [176, 56], tray: 330,
      head: { x: 572, y: 184, r: 112 }, slot: (i: number) => ({ x: 74 + i * 98, y: 112 }), days: { x: 221, y: 240 }, supply: [[276, 414], [484, 414]],
    })
const book = computed(() => view.value.book[phase.value] as [number, number, number])

const missed = computed(() => Object.values(verdict).some(one => one !== 'right'))
const onPage = computed(() => lines.value.filter((id): id is string => Boolean(id)))
function cardSpot(id: string, i: number) {
  const { sheet } = view.value
  const line = lines.value.indexOf(id)
  if (verdict[id] === 'wrong') return { x: sheet.x + (line - 2) * 30, y: H.value + 90 }
  if (line >= 0) return { x: sheet.x, y: sheet.first + line * sheet.gap }
  return narrow.value ? { x: i % 2 ? 266 : 94, y: 394 + Math.floor(i / 2) * 60 } : { x: 101 + (i % 4) * 186, y: 376 + Math.floor(i / 4) * 68 }
}

// ---- Four evenings and a week
const evenings = ref<(Session | null)[]>(['read', null, null, null])
const level = ref(0)
const leaking = ref(false)
const day = ref(0)
/** The plan that was tried before this one, and what was left of it. */
const before = ref<{ recalls: number, level: number } | null>(null)
const recalls = computed(() => evenings.value.filter(one => one === 'recall').length)
const planned = computed(() => evenings.value.every(Boolean))
const clock = ref(0)
const SUPPLIES = [
  { id: 'read' as const, name: 'Read it again', icon: 'mdi:book-open-variant' },
  { id: 'recall' as const, name: 'Close it and recall', icon: 'mdi:head-lightbulb-outline' },
]
onTick((dt) => {
  clock.value += dt
  if (phase.value === 'plan' && !busy.value && !day.value) level.value += (levelToday(evenings.value) - level.value) * (calm.value ? 1 : 1 - Math.exp(-3 * dt))
})

const zones = computed(() => {
  if (busy.value) return []
  if (phase.value === 'plan') return [1, 2, 3].map((i) => {
    const { x, y } = view.value.slot(i)
    return { id: `evening-${i}`, label: `evening ${i + 1}`, x: x - 41, y: y - 41, w: 82, h: 82 }
  })
  if (phase.value !== 'recall') return []
  const { sheet, tray } = view.value
  return [
    { id: 'page', label: 'on your page', x: sheet.x - sheet.w / 2, y: sheet.y, w: sheet.w, h: sheet.h },
    ...(lines.value.length && cards.value.length ? [{ id: 'tray', label: 'back with the other cards', x: 5, y: tray + 4, w: W.value - 10, h: H.value - tray - 9 }] : []),
  ]
})

function put(token: string, zone: string) {
  if (zone.startsWith('evening')) return plan(Number(zone.at(-1)), token as Session)
  if (zone === 'tray') {
    lines.value = lines.value.map(id => (id === token ? null : id))
    return
  }
  if (lines.value.includes(token)) return
  const free = lines.value.indexOf(null)
  if (free < 0) {
    say.value = 'Five things, five lines. Take one off first, or open the book and check.'
    return
  }
  lines.value[free] = token
  say.value = lines.value.includes(null)
    ? 'Is that one from the book, or does it only sound familiar? Keep going, or open the book and check.'
    : 'Your page is full. Open the book and check.'
}

// ---- Recall
function deal() {
  const deck = [...PRICES, ...DECOYS].map(({ id, text }) => ({ id, text, at: Math.random() }))
  cards.value = deck.sort((a, b) => a.at - b.at)
  lines.value = PRICES.map(() => null)
  for (const id of Object.keys(verdict)) delete verdict[id]
}

function shut() {
  play(async () => {
    say.value = 'Clap.'
    closed.value = true
    await wait(650)
    burst(book.value[0], book.value[1] + 30, { n: 12, colors: ['var(--cream)', 'var(--mist)'], speed: 90, up: 30, gravity: 60, size: 5, life: 1 })
    await wait(300)
    deal()
    phase.value = 'recall'
    say.value = 'What were the five prices of the page? Drag what you remember onto your own page. Three of these cards never were in the book.'
  })
}

function openAndCheck() {
  const found = check(onPage.value)
  play(async () => {
    say.value = 'Let us see...'
    phase.value = 'check'
    await wait(500)
    closed.value = false
    await wait(1000)
    for (const id of onPage.value) {
      verdict[id] = found.wrong.includes(id) ? 'wrong' : 'right'
      const at = cardSpot(id, 0)
      if (verdict[id] === 'right') burst(at.x, view.value.sheet.first + lines.value.indexOf(id) * view.value.sheet.gap, { n: 8, speed: 110, up: 70, size: 5, life: 0.7 })
      await wait(480)
    }
    for (const id of found.missing) verdict[id] = 'missing'
    const { right, wrong, missing } = found
    if (!missing.length && !wrong.length) {
      burst(W.value / 2, 150, { n: 46, speed: 320 })
      say.value = 'Five out of five, with the book closed. That is not recognising, that is knowing. Will it still be there in a week?'
    }
    else if (wrong.length) say.value = `${right.length} out of 5. ${wrong.length === 1 ? 'One card' : `${wrong.length} cards`} only felt familiar: that was the lesson about video. Reread the orange lines, and only those.`
    else say.value = `${right.length} out of 5, and nothing invented. The orange lines are what you have not learned yet. Reread them, and only them.`
  })
}

function again() {
  play(async () => {
    say.value = 'Clap.'
    closed.value = true
    await wait(850)
    deal()
    phase.value = 'recall'
    say.value = 'Once more, from memory. What were the five prices of the page?'
  })
}

// ---- A week later
function toPlan() {
  phase.value = 'plan'
  closed.value = true
  evenings.value = ['read', null, null, null]
  before.value = null
  level.value = 0
  day.value = 0
  say.value = 'This is your head, with three leaks in it. One evening of reading is in. What do you do with the other three evenings?'
}

function plan(i: number, session: Session) {
  if (day.value) before.value = { recalls: recalls.value, level: level.value }
  day.value = 0
  evenings.value[i] = session
  const { x, y } = view.value.slot(i)
  burst(x, y, { n: 8, colors: session === 'read' ? ['#6d9bf5', 'var(--cream)'] : ['var(--sun)', 'var(--cream)'], speed: 100, up: 60, size: 5, life: 0.6 })
  say.value = planned.value
    ? 'Four evenings, planned. Now let a week pass.'
    : session === 'read' ? 'Reading pours more in.' : 'Recalling pours in a little less, and it closes a leak.'
}

function passWeek() {
  const left = levelNextWeek(evenings.value)
  play(async () => {
    say.value = 'Life goes on...'
    if (day.value) {
      day.value = 0
      await tween(500, p => (level.value += (levelToday(evenings.value) - level.value) * p))
    }
    const full = levelToday(evenings.value)
    level.value = full
    leaking.value = true
    for (let n = 1; n <= 7; n++) {
      day.value = n
      const [from, to] = [level.value, full + (left - full) * (1 - (1 - n / 7) ** 1.7)]
      await tween(430, p => (level.value = from + (to - from) * p), ease.linear)
    }
    leaking.value = false
    await wait(250)
    if (recalls.value === 3) burst(view.value.head.x, view.value.head.y - view.value.head.r, { n: 40, speed: 280 })
    say.value = [
      'On the day, nothing was fuller. A week later, more than half of it is gone. Swap some reading for recall, and run the week again.',
      'One recall closed one leak, and after a week that beats four evenings of reading. Would a second one help?',
      'A little less on the day, and more of it stays. Try all three.',
      'On the day, rereading holds more. After a week, this does. So read it once, close the book, and get it out of your own head.',
    ][recalls.value]!
  })
}

function restart() {
  stop()
  phase.value = 'read'
  closed.value = false
  leaking.value = false
  day.value = 0
  cards.value = []
  lines.value = []
  for (const id of Object.keys(verdict)) delete verdict[id]
  say.value = READ
}

// ---- Drawing
const LEAKS = [[90, 44], [-90, 44], [71, 71]] as const
const water = computed(() => {
  const y = 100 - level.value * 200
  const x = -((clock.value * 46) % 80) - 120
  return `M${x} ${y}${'q20 -9 40 0t40 0'.repeat(5)}V110H${x}z`
})
const mouth = computed(() => level.value > 0.58 ? 'M-4 -103q4 4.500 8 0' : level.value > 0.45 || !day.value ? 'M-3 -101.500h6' : 'M-4 -100.500q4 -4 8 0')
</script>

<template>
  <InteractiveScene
    title="Close the Book"
    intro="Read the two pages, close the book, and see what is really in your head. Then find out what is left of it in a week."
    :say="say"
  >
    <InteractiveStage
      :zones="zones"
      :hint="phase === 'recall' ? [cardSpot(cards[0]!.id, 0), { x: view.sheet.x, y: view.sheet.first }] : phase === 'plan' ? [{ x: view.supply[1]![0]!, y: view.supply[1]![1]! }, view.slot(1)] : null"
      @drop="put"
    >
      <template #scene>
        <rect :width="W" :height="H" fill="#20203c" />
        <rect v-if="phase === 'recall' || phase === 'plan'" :y="phase === 'plan' ? view.tray + (narrow ? 100 : 12) : view.tray" :width="W" :height="H" fill="var(--dusk)" />

        <!-- The page they fill in -->
        <g v-if="phase === 'recall' || phase === 'check'" class="sheet">
          <rect :x="view.sheet.x - view.sheet.w / 2" :y="view.sheet.y" :width="view.sheet.w" :height="view.sheet.h" rx="10" fill="var(--cream)" />
          <text :x="view.sheet.x" :y="view.sheet.y + (narrow ? 21 : 27)" text-anchor="middle" :font-size="narrow ? 14 : 16" font-weight="800" fill="var(--night)">What I remember</text>
          <path v-for="n in 5" :key="n" :d="`M${view.sheet.x - view.line[0]! / 2} ${view.sheet.first + (n - 1) * view.sheet.gap + view.line[1]! / 2}h${view.line[0]}`" stroke="#cbbfa4" stroke-width="1.500" stroke-dasharray="4 5" />
        </g>

        <InteractivePerson
          v-if="phase === 'check' && !narrow"
          :x="380"
          :y="486"
          :size="1.15"
          :pose="busy ? 'hold' : missed ? 'shrug' : 'cheer'"
          :mood="missed && !busy ? 'calm' : 'happy'"
        />

        <!-- The head -->
        <g v-if="phase === 'plan'" :transform="`translate(${view.head.x} ${view.head.y}) scale(${view.head.r / 100})`" class="sheet">
          <defs><clipPath :id="headId"><circle r="98" /></clipPath></defs>
          <path d="M-20 88h40v26q26 6 46 30h-132q20 -24 46 -30z" fill="var(--orange)" />
          <circle r="100" fill="#2f3160" />
          <g :clip-path="`url(#${headId})`">
            <path :d="water" fill="#4a7de0" /><path :d="water" transform="translate(30 7)" fill="#6d9bf5" opacity=".5" />
            <path v-if="before" :d="`M-100 ${100 - before.level * 200}H100`" stroke="var(--sun)" stroke-width="3" stroke-dasharray="7 7" />
          </g>
          <circle r="100" fill="none" stroke="var(--cream)" stroke-width="6" />
          <g transform="scale(8) translate(0 107)">
            <path d="M-13 -105.500q-2.500 -15.500 11 -16.500q4 -3 9 .5q7.500 2 6.500 15.500q-2 -5 -4.500 -7.500q-9 2.500 -16 -1q-3.500 3 -6 9z" fill="#4b2f46" />
            <circle cx="-4.300" cy="-106.500" r="1.500" fill="var(--cream)" /><circle cx="4.300" cy="-106.500" r="1.500" fill="var(--cream)" />
            <path :d="mouth" fill="none" stroke="var(--cream)" stroke-width="1.300" stroke-linecap="round" />
          </g>
          <g v-for="(leak, i) in LEAKS" :key="i" :transform="`translate(${leak[0]} ${leak[1]})`">
            <path v-if="leaking && i >= recalls" :d="`M0 0q${leak[0] > 0 ? 30 : -30} 0 ${leak[0] > 0 ? 40 : -40} 66`" fill="none" stroke="#6d9bf5" stroke-width="6" stroke-linecap="round" class="leak" />
            <circle r="10" fill="var(--night)" stroke="var(--cream)" stroke-width="3" />
            <g v-if="i < recalls" :transform="`rotate(${Math.atan2(leak[1], leak[0]) * 180 / Math.PI})`"><path d="M-9 -8L17 -11V11L-9 8z" fill="var(--sun)" stroke="var(--night)" stroke-width="2" class="plug" /></g>
          </g>
          <text v-if="before" :x="narrow ? 112 : 116" :y="105 - before.level * 200" :font-size="narrow ? 13 : 12" font-weight="700" fill="var(--sun)">{{ before.recalls === 1 ? '1 recall' : `${before.recalls} recalls` }}</text>
        </g>
        <template v-if="phase === 'plan'">
          <g v-for="i in 4" :key="i">
            <rect :x="view.slot(i - 1).x - 37" :y="view.slot(i - 1).y - 37" width="74" height="74" rx="14" :fill="evenings[i - 1] ? 'var(--slate)' : 'none'" stroke="var(--slate)" stroke-width="2" :stroke-dasharray="evenings[i - 1] ? undefined : '5 6'" />
            <text :x="view.slot(i - 1).x" :y="view.slot(i - 1).y + 55" text-anchor="middle" font-size="12.500" fill="var(--mist)">Evening {{ i }}</text>
          </g>
          <text v-if="day" :x="view.days.x" :y="view.days.y" text-anchor="middle" :font-size="narrow ? 21 : 32" font-weight="800" fill="var(--cream)">{{ day < 7 ? `Day ${day}` : 'One week later' }}</text>
          <text :x="W / 2" :y="H - 12" text-anchor="middle" font-size="11.500" fill="var(--mist)" opacity=".8">Drawn after an experiment by Roediger and Karpicke, 2006</text>
        </template>
      </template>

      <!-- The book -->
      <div
        class="book"
        :class="{ closed, gone: phase === 'plan' }"
        :style="{ width: `${view.page.w * 2}px`, height: `${view.page.h}px`, transform: `translate(${book[0]}px, ${book[1]}px) translate(${closed ? -50 - 25 * book[2] : -50}%, -50%) scale(${book[2]})`, fontSize: narrow ? '13.5px' : '14.5px' }"
      >
        <div class="half right">
          <p v-for="price in PRICES.slice(2)" :key="price.id" :class="verdict[price.id]"><b>{{ price.text }}.</b> {{ price.more }}</p>
        </div>
        <div class="half left">
          <div class="face">
            <h3>The price<br>of the page</h3>
            <p v-for="price in PRICES.slice(0, 2)" :key="price.id" :class="verdict[price.id]"><b>{{ price.text }}.</b> {{ price.more }}</p>
          </div>
          <div class="face cover"><span>The Price<br>of the Page</span><Icon name="mdi:book-open-variant" class="text-[46px]" /></div>
        </div>
      </div>

      <template v-if="phase === 'recall' || phase === 'check'">
        <template v-for="(card, i) in cards" :key="card.id">
          <InteractiveToken
            v-if="phase === 'recall' || lines.includes(card.id)"
            :id="card.id"
            v-bind="cardSpot(card.id, i)"
            :from="{ x: cardSpot(card.id, i).x, y: -60 }"
            :falls="verdict[card.id] === 'wrong'"
            :label="card.text"
            :disabled="busy || phase !== 'recall'"
          >
            <span class="card" :class="[{ written: lines.includes(card.id) }, verdict[card.id]]" :style="lines.includes(card.id) ? { width: `${view.line[0]}px`, height: `${view.line[1]}px` } : { width: `${view.card[0]}px`, height: `${view.card[1]}px` }">
              <Icon v-if="verdict[card.id]" :name="verdict[card.id] === 'right' ? 'mdi:check-bold' : 'mdi:close-thick'" class="shrink-0 text-[18px]" />{{ card.text }}
            </span>
          </InteractiveToken>
        </template>
      </template>

      <template v-if="phase === 'plan'">
        <span v-for="(session, i) in evenings" :key="`${i}-${session}`" class="evening" :style="{ left: `${view.slot(i).x - 37}px`, top: `${view.slot(i).y - 37}px` }"><Icon v-if="session" :name="SUPPLIES[session === 'read' ? 0 : 1]!.icon" :class="session === 'read' ? 'text-[#8fb3ff]' : 'text-[--sun]'" /></span>
        <InteractiveToken v-for="(one, i) in SUPPLIES" :id="one.id" :key="one.id" :x="view.supply[i]![0]!" :y="view.supply[i]![1]!" :label="one.name" :disabled="busy">
          <span class="flex h-[88px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-[--mist] bg-[#34345f] text-[14px] font-bold" :class="narrow ? 'w-[150px]' : 'w-[180px]'"><Icon :name="one.icon" class="text-[34px]" :class="one.id === 'read' ? 'text-[#8fb3ff]' : 'text-[--sun]'" />{{ one.name }}</span>
        </InteractiveToken>
      </template>
    </InteractiveStage>

    <template #actions>
      <button v-if="phase === 'read'" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="shut">Close the book</button>
      <button v-else-if="phase === 'recall'" type="button" class="btn btn-primary btn-sm" :disabled="busy || !onPage.length" @click="openAndCheck">Open it and check</button>
      <template v-else-if="phase === 'check'">
        <button type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="toPlan">What is left in a week?</button>
        <button type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="again">Close it and try again</button>
      </template>
      <template v-else>
        <button type="button" class="btn btn-primary btn-sm" :disabled="busy || !planned" @click="passWeek">Let a week pass</button>
        <button type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Back to the book</button>
      </template>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.sheet {
  animation: appear 0.6s ease backwards;
}
.book {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 4;
  color: var(--night);
  line-height: 1.32;
  perspective: 1500px;
  transition: transform 0.9s cubic-bezier(0.5, 0, 0.2, 1), opacity 0.4s;
}
.book.gone {
  opacity: 0;
}
.half {
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
}
.half.right {
  right: 0;
  border-radius: 3px 10px 10px 3px;
  background: linear-gradient(90deg, #d9cfb8, var(--cream) 16%);
  box-shadow: 0 0 0 5px var(--ember), 0 14px 26px rgba(0, 0, 0, 0.45);
  padding: 16px 14px 0 20px;
}
.half.left {
  left: 0;
  transform-origin: right center;
  transform-style: preserve-3d;
  transition: transform 0.9s cubic-bezier(0.5, 0, 0.3, 1);
}
.closed .half.left {
  transform: rotateY(180deg);
}
.face {
  position: absolute;
  inset: 0;
  border-radius: 10px 3px 3px 10px;
  background: linear-gradient(270deg, #d9cfb8, var(--cream) 16%);
  box-shadow: 0 0 0 5px var(--ember);
  padding: 18px 20px 0 16px;
  /* The page and the cover swap when the cover stands on its edge. Safari does not reliably hide the back of a turned page. */
  transition: visibility 0s 0.38s;
}
.face.cover,
.closed .face {
  visibility: hidden;
}
.closed .face.cover {
  visibility: visible;
}
.face.cover {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  border-radius: 3px 10px 10px 3px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0 9px, transparent 9px), var(--orange);
  color: var(--cream);
  font-size: 23px;
  font-weight: 800;
  line-height: 1.2;
  text-align: center;
  transform: rotateY(180deg);
}
.book h3 {
  margin: 0 0 12px;
  font-size: 1.35em;
  line-height: 1.15;
  font-weight: 800;
  color: var(--ember);
}
.book p {
  margin: 0 -6px 9px;
  border-radius: 6px;
  padding: 2px 6px;
  transition: background-color 0.5s;
}
.book p.right {
  background: rgba(123, 211, 137, 0.45);
}
.book p.missing {
  background: rgba(255, 107, 53, 0.42);
  animation: glow 0.9s ease-in-out 3 alternate;
}
.card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 2px solid var(--mist);
  border-radius: 10px;
  background: #34345f;
  padding: 0 10px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  transition: width 0.25s, height 0.25s, background-color 0.3s, color 0.3s;
}
.card.written {
  border-color: #cbbfa4;
  background: #fffaf0;
  color: var(--night);
}
.card.right {
  border-color: #3f9d55;
  background: #d4f2da;
}
.card.wrong {
  border-color: var(--ember);
  background: #ffd9c9;
  color: #8a2c0c;
}
.evening {
  position: absolute;
  display: grid;
  width: 74px;
  height: 74px;
  place-items: center;
  font-size: 34px;
  pointer-events: none;
  animation: appear 0.35s ease backwards;
}
.leak {
  stroke-dasharray: 12 9;
  animation: leak 0.5s linear infinite;
}
.plug {
  animation: plug 0.4s cubic-bezier(0.3, 1.8, 0.5, 1) backwards;
}
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
@keyframes glow {
  to {
    background: rgba(255, 107, 53, 0.75);
  }
}
@keyframes leak {
  to {
    stroke-dashoffset: -21;
  }
}
@keyframes plug {
  from {
    transform: translateX(34px);
  }
}
</style>
