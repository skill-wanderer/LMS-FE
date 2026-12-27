<script setup lang="ts">
const IDEAS = [
  { id: 'job', title: 'Becoming your own teacher', text: 'means taking the job, not learning alone.', hint: 'This one is about who holds the seven jobs.' },
  { id: 'floor', title: 'Formal education', text: 'gives you a floor, not a ceiling.', hint: 'This one is about a system that has to serve everyone.' },
  { id: 'relearn', title: 'A world that keeps changing', text: 'makes re-learning the real skill.', hint: 'This one is about principles, practices, and tools.' },
  { id: 'expert', title: 'A paid expert', text: 'sells compression, correction, and pruning.', hint: 'This one is about what you buy when you buy somebody\'s hour.' },
  { id: 'mix', title: 'Every way of learning', text: 'has a blind spot, so combine several.', hint: 'This one is about reading, building, and teaching together.' },
  { id: 'steer', title: 'Without a deadline', text: 'you navigate: learn, use, take a bearing, adjust.', hint: 'This one is about the small ship and the liner.' },
]

const { narrow, W, H, busy, onTick, play, wait, tween, burst, stop } = useStage([760, 496], [360, 590])

const START = 'Your ship is anchored by six ideas from this module. Each one starts a sentence. Drag the card to the line it finishes.'
const say = ref(START)
const mode = ref<'match' | 'ready' | 'sail' | 'end'>('match')
const order = ref<string[]>([])
const matched = ref<string[]>([])
const wrong = ref<string | null>(null)
const lift = ref(0)
const sail = ref(0)
const dawn = ref(0)
const voyage = ref(0)
const clock = ref(0)
const rock = ref(0)

const view = computed(() => narrow.value
  ? { sea: 126, ship: 88, size: 0.74, chain: 29, anchor: 0.76, deep: 540, rows: { x: 204, y: 142, w: 300, h: 62, gap: 66 }, card: { x: 252, y: 58, w: 196, h: 84 } }
  : { sea: 158, ship: 128, size: 0.98, chain: 60, anchor: 1, deep: 452, rows: { x: 470, y: 180, w: 552, h: 42, gap: 50 }, card: { x: 560, y: 84, w: 336, h: 58 } })

const next = computed(() => IDEAS.find(idea => idea.id === order.value[matched.value.length]))
const anchorY = computed(() => {
  const { deep, sea } = view.value
  const up = sea + 62
  return deep + (up - deep) * Math.min(1, lift.value / 6) - Math.max(0, lift.value - 6) * 74
})
const rowY = (i: number) => view.value.rows.y + i * view.value.rows.gap

const zones = computed(() => mode.value === 'match'
  ? IDEAS.flatMap((idea, i) => matched.value.includes(idea.id) ? [] : [{ id: idea.id, label: idea.title, x: view.value.rows.x - view.value.rows.w / 2, y: rowY(i), w: view.value.rows.w, h: view.value.rows.h }])
  : [])

onTick((dt) => {
  clock.value += dt
  rock.value *= Math.exp(-2 * dt)
  const wanted = mode.value === 'match' || mode.value === 'ready' ? matched.value.length : lift.value
  lift.value += (wanted - lift.value) * (1 - Math.exp(-3.5 * dt))
})

function match(token: string, zone: string) {
  if (token !== zone) {
    wrong.value = null
    nextTick(() => (wrong.value = zone))
    rock.value = 5
    say.value = `That does not fit. ${IDEAS.find(idea => idea.id === token)!.hint}`
    return
  }
  wrong.value = null
  matched.value.push(token)
  rock.value = 3
  burst(view.value.chain, anchorY.value, { n: 16, colors: ['#7f93cf', 'var(--mist)'], speed: 50, up: 120, gravity: -160, size: 9, life: 1.6 })
  const left = IDEAS.length - matched.value.length
  if (left) say.value = `That holds. The anchor comes up a little. ${left} to go.`
  else {
    mode.value = 'ready'
    say.value = 'Six lessons, one argument. The anchor is almost up, and the last pull is yours.'
  }
}

/** Too early: the chain goes tight, and nothing else happens. */
function strain() {
  const left = IDEAS.length - matched.value.length
  lift.value += 0.7
  rock.value = 9
  burst(view.value.chain, view.value.sea, { n: 14, colors: ['var(--cream)', '#7f93cf'], speed: 90, up: 130, gravity: 700, life: 0.8 })
  say.value = `The chain goes tight, and she stays where she is. ${left} ${left === 1 ? 'sentence is' : 'sentences are'} still open.`
}

function weigh() {
  if (mode.value === 'match') return strain()
  mode.value = 'sail'
  play(async () => {
    say.value = 'Heave...'
    await tween(1300, p => (lift.value = 6 + p * 0.85))
    burst(view.value.chain, view.value.sea, { n: 34, colors: ['var(--cream)', '#7f93cf'], speed: 150, up: 230, gravity: 760 })
    rock.value = 8
    await wait(350)
    await tween(1200, p => (sail.value = p), ease.back)
    say.value = 'She is moving.'
    await Promise.all([
      tween(5200, p => (voyage.value = p), p => p ** 1.6),
      tween(5200, p => (dawn.value = p), p => p),
    ])
    mode.value = 'end'
    say.value = 'You do not need permission, and you do not need to be sure you will finish. You need a heading and a first day.'
  })
}

function restart() {
  stop()
  order.value = IDEAS.map(idea => idea.id).sort(() => Math.random() - 0.5)
  matched.value = []
  wrong.value = null
  lift.value = sail.value = dawn.value = voyage.value = 0
  mode.value = 'match'
  say.value = START
}
restart()

const shipX = computed(() => view.value.ship + (W.value * 0.62 - view.value.ship) * voyage.value)
const shipY = computed(() => view.value.sea + 2 + Math.sin(clock.value * 1.7) * 3)
const tilt = computed(() => Math.sin(clock.value * 1.3) * 1.6 + Math.sin(clock.value * 9) * rock.value - voyage.value * 3)
const chainEnd = computed(() => anchorY.value - 26 * view.value.anchor)
const links = computed(() => {
  const top = view.value.sea - 12
  return Math.max(0, Math.floor((chainEnd.value - top) / 13))
})
const waves = (y: number, height: number) => `M-80 ${y}${`q20 ${-height} 40 0t40 0`.repeat(Math.ceil(W.value / 80) + 2)}V${H.value}H-80z`
const drift = (speed: number) => `translate(${-(clock.value * speed * (1 + voyage.value * 5)) % 80} 0)`
const bed = computed(() => H.value - (narrow.value ? 26 : 22))
</script>

<template>
  <InteractiveScene
    title="Weigh Anchor"
    intro="Six lessons, one argument. Put the argument back together, and the ship is free to go."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="next ? [{ x: view.card.x, y: view.card.y }, { x: view.rows.x + view.rows.w / 4, y: rowY(IDEAS.indexOf(next)) + view.rows.h / 2 }] : null" @drop="match">
      <template #scene>
        <g fill="var(--slate)" :opacity="1 - dawn"><circle v-for="n in 22" :key="n" :cx="(n * 149) % W" :cy="(n * 47) % view.sea" r="1.400" /></g>
        <g :opacity="dawn">
          <rect :width="W" :height="view.sea" fill="#7a3a3f" opacity=".5" /><rect :y="view.sea * 0.55" :width="W" :height="view.sea * 0.45" fill="var(--orange)" opacity=".35" />
        </g>
        <circle :cx="W * 0.8" :cy="view.sea + 46 - dawn * (narrow ? 74 : 96)" r="34" fill="var(--sun)" :opacity="dawn > 0 ? 1 : 0" />
        <path :d="`M${W * 1.02 - voyage * 60} ${view.sea}q-60 -44 -128 -20q-40 -26 -96 20z`" fill="#30305c" />

        <path :d="waves(view.sea - 3, 7)" :transform="drift(16)" fill="#2b3f78" />

        <InteractiveBoat :x="shipX" :y="shipY" :size="view.size" :sail="sail" :tilt="tilt" />
        <!-- The chain -->
        <g v-if="mode !== 'end' && voyage < 0.05" :transform="`translate(${view.chain} ${chainEnd})`" fill="none" stroke="var(--mist)" stroke-width="2.600">
          <ellipse v-for="n in links" :key="n" :cy="n * -13" :rx="n % 2 ? 4.500 : 2" ry="8" />
        </g>
        <path :d="waves(view.sea + 6, 8)" :transform="drift(34)" fill="#22335c" opacity=".93" />
        <g v-if="voyage < 0.02" :transform="`translate(${view.chain} ${anchorY}) rotate(${Math.sin(clock * 1.1) * 4}) scale(${view.anchor})`" fill="none" stroke="var(--cream)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
          <circle cy="-24" r="6" stroke-width="4" /><path d="M0 -17V24M-13 -8H13M-24 4Q-20 24 0 25Q20 24 24 4M-29 10L-24 2L-17 8M29 10L24 2L17 8" />
        </g>
        <g fill="#33487f">
          <path v-for="n in 3" :key="n" d="M0 0q12 -10 26 0q5 -5 10 -6q-2 6 0 12q-5 -1 -10 -6q-14 10 -26 0z" :transform="`translate(${W + 60 - ((clock * (16 + n * 7) + n * 260) % (W + 160))} ${view.sea + 50 + n * (narrow ? 118 : 84)}) scale(${n % 2 ? 1 : 0.7})`" />
        </g>
        <path :d="`M0 ${bed}q${W / 4} -18 ${W / 2} -4t${W / 2} -4V${H}H0z`" fill="#182444" />
      </template>

      <template v-if="mode !== 'end' && voyage < 0.3">
        <div
          v-for="(idea, i) in IDEAS" :key="idea.id"
          class="line"
          :class="{ done: matched.includes(idea.id), shake: wrong === idea.id, away: mode === 'sail', stacked: narrow }"
          :style="{ left: `${view.rows.x - view.rows.w / 2}px`, top: `${rowY(i)}px`, width: `${view.rows.w}px`, height: `${view.rows.h}px`, transitionDelay: `${i * 70}ms` }"
          @animationend="wrong = null"
        >
          <span class="font-bold">{{ idea.title }}</span>
          <span class="slot">{{ matched.includes(idea.id) ? idea.text : '' }}</span>
        </div>
      </template>
      <p v-if="mode === 'end'" class="question" :style="{ top: `${view.sea + (narrow ? 90 : 76)}px` }">
        What is one thing you have wanted to learn, and have been waiting for somebody to hand to you?
      </p>

      <InteractiveToken
        v-if="next && mode === 'match'"
        :id="next.id"
        :key="next.id"
        :x="view.card.x"
        :y="view.card.y + Math.sin(clock * 1.9) * 4"
        :from="{ x: W + 120, y: view.card.y }"
        :label="next.text"
      >
        <span class="grid place-items-center rounded-xl border-2 border-[--night] bg-[--cream] px-4 text-center font-bold leading-snug text-[--night] shadow-lg" :class="narrow ? 'text-[14.5px]' : 'text-[15px]'" :style="{ width: `${view.card.w}px`, height: `${view.card.h}px` }">{{ next.text }}</span>
      </InteractiveToken>
    </InteractiveStage>

    <template #actions>
      <button v-if="mode !== 'end'" type="button" class="btn btn-primary btn-sm" :class="{ 'opacity-60': mode === 'match' }" :disabled="busy" @click="weigh">Weigh anchor</button>
      <button v-else type="button" class="btn btn-outline btn-sm" @click="restart">Drop anchor again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.line {
  position: absolute;
  display: grid;
  grid-template-columns: 206px 1fr;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  background: rgba(20, 20, 42, 0.78);
  padding: 0 8px 0 14px;
  font-size: 14px;
  line-height: 1.2;
  transition: background-color 0.4s, opacity 0.6s, transform 0.9s ease-in;
  /* On its own layer, or the waves behind it draw it again on every frame. */
  will-change: transform;
}
.line.stacked {
  grid-template-columns: 1fr;
  gap: 2px;
  align-content: center;
  padding: 0 10px;
  font-size: 13.5px;
}
.slot {
  display: grid;
  min-height: 30px;
  align-items: center;
  border: 1.5px dashed var(--slate);
  border-radius: 7px;
  padding: 0 10px;
  color: var(--night);
  font-weight: 700;
}
.stacked .slot {
  min-height: 28px;
  padding: 0 8px;
  font-size: 12.5px;
}
.done .slot {
  border-color: var(--cream);
  background: var(--cream);
  animation: settle 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.line.away {
  opacity: 0;
  transform: translateY(60px);
}
.shake {
  animation: shake 0.45s;
}
.question {
  position: absolute;
  left: 50%;
  width: min(86%, 560px);
  margin: 0;
  transform: translateX(-50%);
  font-size: 25px;
  font-weight: 800;
  line-height: 1.35;
  text-align: center;
  animation: surface 1.4s ease backwards;
}
@keyframes settle {
  from {
    transform: scale(0.85);
  }
}
@keyframes shake {
  20% {
    translate: -7px 0;
  }
  45% {
    translate: 6px 0;
  }
  70% {
    translate: -4px 0;
  }
}
@keyframes surface {
  from {
    opacity: 0;
    translate: 0 26px;
  }
}
</style>
