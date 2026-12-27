<script setup lang="ts">
interface Line {
  id: string
  text: string
  /** Why it did not work. The good ones have none. */
  why?: string
}

const PARTS: { id: string, prompt: string, lines: Line[] }[] = [
  {
    id: 'them',
    prompt: 'Why are you asking them?',
    lines: [
      { id: 'anybody', text: 'To whom it may concern,', why: 'It could have been sent to anybody, so nobody felt asked. Say why you are asking them in particular.' },
      { id: 'guide', text: 'You wrote the guide I am following.' },
      { id: 'expert', text: 'Hi! You look like an expert.', why: 'That is true of thousands of people. Say why you are asking them in particular.' },
    ],
  },
  {
    id: 'tried',
    prompt: 'What have you done so far?',
    lines: [
      { id: 'step', text: 'I followed step 3. I expected an email, but the page just reloaded.' },
      { id: 'nothing', text: 'Nothing works. Please help!!!', why: 'They cannot see what you tried or where it broke. Do the work first, then show it.' },
      { id: 'lazy', text: 'I have not tried anything yet.', why: 'Do the work first. Show what you already tried and where it broke.' },
    ],
  },
  {
    id: 'question',
    prompt: 'What do you want to know?',
    lines: [
      { id: 'mentor', text: 'Will you be my mentor?', why: 'That asks for a commitment of unknown size, so most people decline out of caution. Ask for something that takes two minutes.' },
      { id: 'websites', text: 'How do I build websites?', why: 'That is a whole book, not a question. A narrow question can be answered in two minutes.' },
      { id: 'mail', text: 'Does the form need a mail service?' },
    ],
  },
  {
    id: 'end',
    prompt: 'How do you end it?',
    lines: [
      { id: 'today', text: 'I need this today.', why: 'Nobody owes you their hours. Make it obvious that no is a perfectly fine answer, and mean it.' },
      { id: 'fine', text: 'If you have no time, that is completely fine.' },
      { id: 'soon', text: 'I will check for your reply every hour.', why: 'That is pressure. Make it obvious that no is a perfectly fine answer, and mean it.' },
    ],
  },
]
const AFTER: Line[] = [
  { id: 'silent', text: 'Say nothing, and move on.' },
  { id: 'tell', text: 'Use the answer, then tell them how it went.' },
]

const { narrow, W, H, busy, onTick, play, wait, tween, burst, stop } = useStage([760, 470], [360, 590])

type Mode = 'write' | 'fly' | 'reply' | 'after' | 'end'
const mode = ref<Mode>('write')
const START = 'You are stuck, and somebody over there knows the answer. Drag a line onto the letter.'
const say = ref(START)
const chosen = reactive<Record<string, Line | null>>({})
const spoiled = ref<string[]>([])
const checked = ref(false)
const plane = reactive({ on: false, x: 0, y: 0, turn: 0, size: 1 })
const sheet = ref(1)
const planks = ref(0)
const you = reactive({ x: 0, y: 0, walked: null as number | null })
const expert = reactive({ pose: 'stand' as 'stand' | 'wave' | 'hold', mood: 'calm' as 'calm' | 'happy' })
const drift = ref(0)

const view = computed(() => narrow.value
  ? { you: [48, 350], expert: [312, 322], edges: [92, 268], letter: { x: 180, y: 100, w: 324, h: 184 }, options: 470, size: 0.86 }
  : { you: [112, 268], expert: [656, 206], edges: [196, 566], letter: { x: 381, y: 112, w: 272, h: 192 }, options: 408, size: 1.05 })

const step = computed(() => PARTS.find(part => !chosen[part.id]))
const options = computed(() => mode.value === 'after' ? AFTER : mode.value === 'write' ? step.value?.lines.filter(line => !spoiled.value.includes(line.id)) ?? [] : [])
const youAt = computed(() => (planks.value >= 10 || you.walked !== null ? { x: you.x, y: you.y } : { x: view.value.you[0]!, y: view.value.you[1]! }))

function optionSpot(i: number) {
  const n = options.value.length
  return narrow.value
    ? { x: 180, y: 426 + i * 58 + (3 - n) * 22 }
    : { x: 380 + (i - (n - 1) / 2) * 246, y: 408 }
}

const zones = computed(() => {
  if (mode.value !== 'write' && mode.value !== 'after') return []
  const { x, y, w, h } = view.value.letter
  return [{ id: 'letter', label: mode.value === 'after' ? 'as your next step' : 'on the letter', x: x - w / 2 - 8, y: y - h / 2 - 8, w: w + 16, h: h + 16 }]
})

onTick((dt) => {
  drift.value += dt
})

function write(id: string) {
  const line = options.value.find(one => one.id === id)
  if (!line) return
  if (mode.value === 'after') return play(id === 'tell' ? bridge : silence)
  chosen[step.value!.id] = line
  checked.value = false
  const next = step.value
  if (!next) say.value = 'Fold it, and send it across.'
  else {
    const lost = next.lines.find(one => spoiled.value.includes(one.id))
    say.value = lost?.why ?? next.prompt
  }
}

/** Fly along a curve. It points where it goes. */
async function fly(from: number[], bend: number[], to: number[], ms: number) {
  plane.on = true
  await tween(ms, (p) => {
    const at = (i: number) => (1 - p) ** 2 * from[i]! + 2 * p * (1 - p) * bend[i]! + p ** 2 * to[i]!
    const speed = (i: number) => 2 * (1 - p) * (bend[i]! - from[i]!) + 2 * p * (to[i]! - bend[i]!)
    plane.x = at(0)
    plane.y = at(1)
    plane.turn = Math.atan2(speed(1), speed(0)) * 180 / Math.PI
  }, p => p)
}

function send() {
  mode.value = 'fly'
  const good = PARTS.filter(part => !chosen[part.id]!.why).length
  play(async () => {
    say.value = 'There it goes...'
    await tween(420, p => (sheet.value = 1 - p))
    const [x, y] = view.value.you
    const [tx, ty] = view.value.expert
    const [left, right] = view.value.edges
    const from = [x! + 24, y! - 84]
    const deep = H.value - (narrow.value ? 168 : 96)
    if (good === 4) {
      await fly(from, [(x! + tx!) / 2, narrow.value ? 130 : -30], [tx! - 26, ty! - 74], 1500)
      return arrive()
    }
    if (good === 3) {
      await fly(from, [(left! + right!) / 2, narrow.value ? 170 : 30], [right! + 2, ty! + 34], 1150)
      burst(right!, ty! + 34, { n: 8, colors: ['var(--cream)', 'var(--mist)'], speed: 90, up: 40 })
      await fly([right! - 4, ty! + 34], [right! - 26, ty! + 60], [right! - 18, deep], 600)
    }
    else if (good === 2) await fly(from, [left! + (right! - left!) * 0.45, y! - 150], [left! + (right! - left!) * 0.55, deep], 1250)
    else await fly(from, [x! + 80, y! - 130], [left! + 26, deep], 900)
    plane.on = false
    await wait(300)
    checked.value = true
    await tween(350, p => (sheet.value = p))
    const bad = PARTS.filter(part => chosen[part.id]!.why)
    say.value = good === 3 ? 'So close. One line weighed it down.' : `It never got there. ${bad.length === 4 ? 'All four' : bad.length === 3 ? 'Three' : 'Two'} lines weighed it down.`
    await wait(2300)
    say.value = chosen[bad[0]!.id]!.why!
    for (const part of bad) {
      spoiled.value.push(chosen[part.id]!.id)
      chosen[part.id] = null
    }
    mode.value = 'write'
  })
}

async function arrive() {
  plane.on = false
  mode.value = 'reply'
  expert.pose = 'hold'
  expert.mood = 'happy'
  say.value = 'They read it. It took them one minute, and they can see exactly what you need.'
  await wait(2400)
  const [x, y] = view.value.you
  const [tx, ty] = view.value.expert
  expert.pose = 'wave'
  await fly([tx! - 26, ty! - 84], [(x! + tx!) / 2, narrow.value ? 120 : -30], [x! + 26, y! - 70], 1500)
  plane.on = false
  burst(x! + 20, y! - 80, { n: 20 })
  expert.pose = 'stand'
  await tween(350, p => (sheet.value = p))
  mode.value = 'after'
  say.value = 'You have your answer, for the price of a good question. What do you do now?'
}

async function silence() {
  say.value = 'That was one answer, and probably the last one. They never found out whether it helped. Try the other one.'
  expert.mood = 'calm'
  await wait(400)
}

async function bridge() {
  mode.value = 'end'
  expert.mood = 'happy'
  say.value = 'They hear that their two minutes were not wasted...'
  const [x, y] = view.value.you
  await tween(400, p => (sheet.value = 1 - p))
  await fly([x! + 24, y! - 84], [(x! + view.value.expert[0]!) / 2, narrow.value ? 130 : -30], [view.value.expert[0]! - 26, view.value.expert[1]! - 74], 1300)
  plane.on = false
  expert.pose = 'wave'
  for (let i = 1; i <= 10; i++) {
    planks.value = i
    await wait(90)
  }
  const [left, right] = view.value.edges
  const ty = view.value.expert[1]!
  const goal = view.value.expert[0]! - (narrow.value ? 34 : 62)
  await tween(2300, (p) => {
    you.x = x! + (goal - x!) * p
    const across = Math.min(1, Math.max(0, (you.x - left!) / (right! - left!)))
    you.y = y! + (ty - y!) * across + Math.sin(across * Math.PI) * (narrow.value ? 9 : 16)
    you.walked = you.x
  }, p => p)
  you.walked = null
  burst((you.x + view.value.expert[0]!) / 2, ty - 90, { n: 40, speed: 280 })
  say.value = 'Do the work first, ask one specific thing, respect their time, and come back with the result. That is how one answer turns into the next one.'
}

function restart() {
  stop()
  PARTS.forEach(part => (chosen[part.id] = null))
  spoiled.value = []
  checked.value = false
  Object.assign(plane, { on: false })
  Object.assign(expert, { pose: 'stand', mood: 'calm' })
  you.walked = null
  sheet.value = 1
  planks.value = 0
  mode.value = 'write'
  say.value = START
}
restart()

const plankAt = (n: number) => {
  const [left, right] = view.value.edges
  const [from, to] = [view.value.you[1]!, view.value.expert[1]!]
  const p = (n - 0.5) / 10
  return { x: left! + (right! - left!) * p, y: from + (to - from) * p + Math.sin(p * Math.PI) * (narrow.value ? 9 : 16) }
}
</script>

<template>
  <InteractiveScene
    title="Ask So That People Answer"
    intro="A good question flies. A vague one falls into the gap. Put yours together one line at a time, send it across, and see how far it gets."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="[optionSpot(1), { x: view.letter.x, y: view.letter.y }]" @drop="write">
      <template #scene>
        <g fill="var(--slate)">
          <circle v-for="n in 14" :key="n" :cx="(n * 137) % W" :cy="(n * 53) % (narrow ? 210 : 190) + 8" r="1.500" />
        </g>
        <!-- The two sides -->
        <path :d="`M0 ${view.you[1]}H${view.edges[0]}l-14 34l12 26l-16 44l8 300H0z`" fill="var(--orange)" />
        <path :d="`M0 ${view.you[1]}H${view.edges[0]}l-6 14H0z`" fill="var(--ember)" />
        <path :d="`M${W} ${view.expert[1]}H${view.edges[1]}l16 40l-14 30l18 46l-8 300H${W}z`" fill="var(--orange)" />
        <path :d="`M${W} ${view.expert[1]}H${view.edges[1]}l6 14H${W}z`" fill="var(--ember)" />
        <!-- Mist in the gap -->
        <g fill="#33335f" opacity=".8">
          <ellipse v-for="n in 5" :key="n" :cx="view.edges[0]! + (view.edges[1]! - view.edges[0]!) * (n / 5 - 0.1) + Math.sin(drift * 0.5 + n) * 14" :cy="(narrow ? 398 : 350) + (n % 2) * 10" :rx="narrow ? 46 : 70" ry="17" />
        </g>
        <rect :y="narrow ? 394 : 352" :width="W" :height="H" fill="var(--dusk)" />

        <!-- The bridge -->
        <g v-for="n in planks" :key="n" class="plank">
          <path v-if="n > 1" :d="`M${plankAt(n - 1).x} ${plankAt(n - 1).y - 26}L${plankAt(n).x} ${plankAt(n).y - 26}`" stroke="var(--mist)" stroke-width="2" />
          <path :d="`M${plankAt(n).x} ${plankAt(n).y}v-26`" stroke="var(--mist)" stroke-width="2" />
          <rect :x="plankAt(n).x - (narrow ? 7.500 : 16)" :y="plankAt(n).y - 1" :width="narrow ? 15 : 32" height="7" rx="2" fill="var(--cream)" />
        </g>

        <!-- Their desk -->
        <g :transform="`translate(${view.expert[0]! + (narrow ? 26 : 50)} ${view.expert[1]}) scale(${narrow ? 0.7 : 1})`">
          <path d="M-22 0v-40M24 0v-40M-28 -42h58" stroke="var(--cream)" stroke-width="5" stroke-linecap="round" /><rect x="-12" y="-66" width="30" height="21" rx="2.500" fill="var(--night)" stroke="var(--cream)" stroke-width="2.500" />
        </g>
        <InteractivePerson :x="view.expert[0]!" :y="view.expert[1]!" :size="view.size" look="expert" flip :pose="expert.pose" :mood="expert.mood" />
        <InteractivePerson
          :x="youAt.x" :y="youAt.y" :size="view.size" :walked="you.walked"
          :pose="mode === 'end' && planks >= 10 ? 'wave' : mode === 'fly' ? 'reach' : mode === 'after' ? 'cheer' : 'hold'"
          :mood="checked ? 'sad' : 'happy'"
        />
        <text v-if="mode === 'write' && !step" :x="W / 2" :y="narrow ? 490 : 412" text-anchor="middle" font-size="16" font-weight="700" fill="var(--mist)">Ready to send</text>
      </template>

      <div
        class="absolute grid grid-rows-4 gap-1 rounded-lg bg-[--cream] p-2 text-[--night] shadow-xl"
        :style="{
          left: `${view.letter.x}px`, top: `${view.letter.y}px`, width: `${view.letter.w}px`, height: `${view.letter.h}px`,
          transform: `translate(-50%, -50%) translate(${(view.you[0]! - view.letter.x) * (1 - sheet) * 0.8}px, ${(view.you[1]! - 90 - view.letter.y) * (1 - sheet) * 0.8}px) scale(${Math.max(sheet, 0.001)}) rotate(${(1 - sheet) * -25}deg)`,
          opacity: sheet > 0.03 ? 1 : 0,
        }"
      >
        <template v-if="mode === 'after' || mode === 'end'">
          <p class="row-span-4 m-0 grid place-content-center gap-2 text-center text-[17px] font-bold leading-snug">
            Yes, it does. Any mail service will do.<span class="text-[14px] font-semibold text-[--ember]">Tell me if it works!</span>
          </p>
        </template>
        <template v-else>
          <div
            v-for="part in PARTS" :key="part.id"
            class="flex items-center gap-2 rounded px-2 text-[13px] font-semibold leading-[1.2]"
            :class="chosen[part.id] ? (checked && chosen[part.id]!.why ? 'bad' : '') : step?.id === part.id ? 'border-2 border-dashed border-[--orange] text-[--ember]' : 'border border-dashed border-[#c9c2b0] text-[#a39c8a]'"
          >
            <Icon v-if="checked && chosen[part.id]" :name="chosen[part.id]!.why ? 'mdi:weight' : 'mdi:feather'" class="shrink-0 text-[18px]" :class="chosen[part.id]!.why ? 'text-[--ember]' : 'text-[#3f9a55]'" />
            {{ chosen[part.id]?.text ?? part.prompt }}
          </div>
        </template>
      </div>

      <InteractiveToken
        v-for="(line, i) in options"
        :id="line.id"
        :key="line.id"
        v-bind="optionSpot(i)"
        :from="{ x: optionSpot(i).x + 90, y: optionSpot(i).y + 30 }"
        :label="line.text"
        :disabled="busy"
      >
        <span class="grid place-items-center rounded-xl border-2 border-[--mist] bg-[#34345f] px-3 text-center text-[14px] font-semibold leading-tight" :class="narrow ? 'h-[50px] w-[320px]' : 'h-[72px] w-[228px]'">{{ line.text }}</span>
      </InteractiveToken>

      <template #front>
        <g v-if="plane.on" :transform="`translate(${plane.x} ${plane.y}) rotate(${plane.turn})`">
          <path d="M22 0L-20 -15L-11 0z" fill="var(--cream)" /><path d="M22 0L-20 15L-11 0z" fill="var(--mist)" /><path d="M22 0L-13 0L-16 6z" fill="var(--slate)" />
        </g>
      </template>
    </InteractiveStage>

    <template #actions>
      <button v-if="mode === 'write' || mode === 'fly'" type="button" class="btn btn-primary btn-sm" :disabled="busy || Boolean(step)" @click="send">Send it</button>
      <button v-if="mode === 'end'" type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Send another one</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.plank {
  animation: plank 0.3s cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
}
.bad {
  background: rgba(255, 107, 53, 0.22);
  animation: shake 0.4s;
}
@keyframes plank {
  from {
    opacity: 0;
    translate: 0 -22px;
  }
}
@keyframes shake {
  25% {
    translate: -4px 0;
  }
  50% {
    translate: 4px 0;
  }
  75% {
    translate: -2px 0;
  }
}
</style>
