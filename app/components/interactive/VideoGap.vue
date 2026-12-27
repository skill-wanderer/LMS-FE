<script setup lang="ts">
import type { StagePoint } from '~/composables/useStage'
import { BOARD_CM, FAR_CM, average, distance, landing, missed, type Hit } from '~/utils/interactive/darts'

const { narrow, W, H, busy, dragging, touched, onTick, play, wait, tween, burst, stop } = useStage([760, 500], [360, 616])
const boardId = useId()
const screenId = useId()

const START = 'Somebody is about to show you how to throw a dart. Press play.'
const say = ref(START)
const mode = ref<'watch' | 'throw' | 'end'>('watch')
const views = ref(0)
const film = ref(0)
const playing = ref(false)
/** How far the screen is open, from 0 to 1. The dartboard hangs behind it. */
const screen = ref(1)
/** How long the hand stays up, in seconds. */
const asking = ref(0)
const clock = ref(0)
/** How close they think their first dart will land, in centimetres. */
const felt = ref(15)
const rounds = ref<Hit[][]>([[]])
/** How far the hand has pulled the dart back. */
const pull = reactive({ x: 0, y: 0 })
/** Where the hand let go of the earlier darts of this round. */
const pulls = ref<StagePoint[]>([])
const flying = ref<{ x: number, y: number, size: number, turn: number } | null>(null)
const shake = ref(0)

const PER_ROUND = 5
const view = computed(() => narrow.value
  ? { tv: { x: 14, y: 40, w: 332 }, floor: 470, you: { x: 304, y: 478, size: 1.4 }, board: { x: 180, y: 128, r: 94 }, start: { x: 180, y: 330 }, tray: 494, ruler: { from: 34, to: 326, y: 563 } }
  : { tv: { x: 70, y: 26, w: 460 }, floor: 372, you: { x: 652, y: 380, size: 1.3 }, board: { x: 330, y: 142, r: 108 }, start: { x: 330, y: 314 }, tray: 396, ruler: { from: 190, to: 570, y: 463 } })
/** The pull that hits the middle, in stage units. */
const NEED = 68
const power = computed(() => (view.value.start.y - view.value.board.y) / NEED / view.value.board.r * BOARD_CM)

const thrown = computed(() => rounds.value.at(-1)!)
const first = computed(() => rounds.value[0]![0])
const best = computed(() => Math.min(...rounds.value.flat().map(distance)))
const last = computed(() => thrown.value.at(-1))
const place = (hit: Hit) => {
  const { board, floor } = view.value
  return {
    x: Math.min(W.value - 14, Math.max(14, board.x + hit.x / BOARD_CM * board.r)),
    y: Math.min(floor - 6, Math.max(10, board.y + hit.y / BOARD_CM * board.r)),
  }
}
const onRuler = (cm: number) => {
  const { from, to } = view.value.ruler
  return to - Math.min(cm, FAR_CM) / FAR_CM * (to - from)
}
const round = (cm: number) => `${Math.round(cm)} cm`

onTick((dt) => {
  clock.value += dt
  asking.value = Math.max(0, asking.value - dt)
  shake.value *= Math.exp(-9 * dt)
})

// ---- Watching
function watchIt() {
  if (busy.value) return
  play(async () => {
    views.value++
    playing.value = true
    say.value = views.value === 1 ? 'Arm back, eyes on the middle, let go...' : 'Once more, just as smooth...'
    await tween(2900, p => (film.value = p), ease.linear)
    playing.value = false
    say.value = first.value
      ? 'Bullseye, as always. You see more in it now that you know where it is hard. Close it, and use that.'
      : views.value < 3
        ? 'Bullseye. An expert makes it look easy, because for an expert it is. How close will your own first dart land? Move the marker.'
        : `Bullseye, ${views.value} times out of ${views.value}. Do you feel surer than after the first time? Then move the marker.`
  })
}

function ask() {
  asking.value = 2.6
  say.value = playing.value
    ? 'Your hand is up, and the video carries on. It was recorded once, for everyone. It cannot see you.'
    : 'Nobody answers. It was recorded once, for everyone, possibly years ago.'
}

function expect(at: StagePoint) {
  const { from, to } = view.value.ruler
  felt.value = Math.min(FAR_CM, Math.max(0, (to - at.x) / (to - from) * FAR_CM))
}
function nudge(event: KeyboardEvent) {
  const step = { ArrowLeft: 1, ArrowRight: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  felt.value = Math.min(FAR_CM, Math.max(0, felt.value + step))
}

function open() {
  play(async () => {
    mode.value = 'watch'
    film.value = 0
    await tween(450, p => (screen.value = p))
    say.value = 'Here it is again. Press play.'
  })
}
function close() {
  asking.value = 0
  play(async () => {
    say.value = 'Click.'
    await tween(450, p => (screen.value = 1 - p))
    if (thrown.value.length === PER_ROUND) newRound()
    mode.value = 'throw'
    touched.value = false
    say.value = 'Your turn. Pull the dart back, and let go. The further you pull it, the harder it flies.'
  })
}

// ---- Throwing
function aim(_: StagePoint, by: StagePoint) {
  Object.assign(pull, by)
}
function steer(event: KeyboardEvent) {
  const step = { ArrowDown: [0, 4], ArrowUp: [0, -4], ArrowLeft: [-3, 0], ArrowRight: [3, 0] }[event.key]
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    return letGo()
  }
  if (!step) return
  event.preventDefault()
  pull.x += step[0]!
  pull.y += step[1]!
}

function letGo(at?: StagePoint) {
  const back = { ...pull }
  Object.assign(pull, { x: 0, y: 0 })
  if (back.y < 14) {
    say.value = 'Pull the dart down, away from the board, and then let go.'
    return
  }
  const hit = landing(back, NEED, power.value)
  const before = last.value
  play(async () => {
    const { start } = view.value
    // The dart flies tip first, and the hand held it in the middle.
    const from = { x: at?.x ?? start.x + back.x, y: (at?.y ?? start.y + back.y) - 35 }
    const to = place(hit)
    await tween(430, (p) => {
      flying.value = {
        x: from.x + (to.x - from.x) * p,
        y: from.y + (to.y - from.y) * p - Math.sin(p * Math.PI) * 16,
        size: 1 - 0.45 * p,
        turn: Math.atan2(to.x - from.x, from.y - to.y) * 180 / Math.PI * (1 - p),
      }
    }, ease.linear)
    flying.value = null
    thrown.value.push(hit)
    pulls.value.push(back)
    const cm = distance(hit)
    shake.value = cm <= BOARD_CM ? 5 : 0
    const word = missed(hit)
    if (word === 'bullseye') burst(to.x, to.y, { n: 34, speed: 260 })
    else burst(to.x, to.y, { n: 7, colors: ['var(--mist)', 'var(--cream)'], speed: 70, up: 40, size: 4, life: 0.6 })
    const number = `Dart ${thrown.value.length}`
    say.value = word === 'bullseye'
      ? `${number}: bullseye!`
      : `${number}: ${round(cm)} from the middle, ${word}.${before ? (cm < distance(before) - 0.5 ? ' Closer than the one before.' : ' Now you know what that feels like.') : ''}`
    await wait(350)
    if (thrown.value.length < PER_ROUND) return
    await wait(1100)
    mode.value = 'end'
    say.value = verdict()
  })
}

function verdict() {
  const now = average(thrown.value)
  if (rounds.value.length > 1) {
    const then = average(rounds.value.at(-2)!)
    return `The five before landed ${round(then)} away on average, and these five ${round(now)}. ${now < then - 0.5 ? 'No video did that. Your arm did.' : 'Some rounds go like that. The arm learns from them too.'}`
  }
  const opening = distance(first.value!)
  const story = `You expected ${round(felt.value)}. Your first dart landed ${round(opening)} away`
  return best.value < opening - 0.5
    ? `${story}, and your best one ${round(best.value)}. Watching builds confidence. Only throwing builds the throw.`
    : `${story}, and none came closer after that. One good throw is not a skill yet. Can you do it again?`
}

function newRound() {
  rounds.value.push([])
  pulls.value = []
}
function again() {
  newRound()
  mode.value = 'throw'
  say.value = 'Same arm, same board. Pull the dart back, and let go.'
}
function restart() {
  stop()
  rounds.value = [[]]
  pulls.value = []
  views.value = 0
  film.value = 0
  playing.value = false
  screen.value = 1
  felt.value = 15
  Object.assign(pull, { x: 0, y: 0 })
  flying.value = null
  mode.value = 'watch'
  say.value = START
}

// ---- Drawing
const slices = Array.from({ length: 20 }, (_, i) => {
  const at = (turn: number) => `${(Math.sin(turn * Math.PI / 10) * 86).toFixed(2)} ${(-Math.cos(turn * Math.PI / 10) * 86).toFixed(2)}`
  return `M0 0L${at(i - 0.5)}A86 86 0 0 1 ${at(i + 0.5)}z`
})
/** The throw in the video, on a picture of 460 by 260. */
const clip = computed(() => {
  const p = film.value
  const fly = Math.min(1, Math.max(0, (p - 0.4) / 0.13))
  return {
    pose: p < 0.06 ? 'stand' as const : p < 0.38 ? 'aim' as const : p < 0.7 ? 'reach' as const : 'wave' as const,
    dart: p < 0.08 ? null : p < 0.4 ? { x: 206 - Math.sin(p * 9) * 5, y: 97 } : { x: 206 + 144 * fly, y: 97 + 9 * fly - Math.sin(fly * Math.PI) * 14 },
    stuck: p > 0.53,
  }
})
const learner = computed(() => {
  if (asking.value) return { pose: 'wave' as const, mood: 'happy' as const }
  if (screen.value > 0.5 || !last.value || dragging.value) return { pose: 'stand' as const, mood: 'happy' as const }
  const cm = distance(last.value)
  return cm < 5 ? { pose: 'cheer' as const, mood: 'happy' as const } : cm > BOARD_CM ? { pose: 'shrug' as const, mood: 'oh' as const } : { pose: 'stand' as const, mood: 'calm' as const }
})
const gap = computed(() => mode.value === 'end' && rounds.value.length === 1 ? [onRuler(felt.value), onRuler(distance(first.value!))] : null)
</script>

<template>
  <InteractiveScene
    title="Watch, Then Throw"
    intro="Watch an expert do it, as often as you like. Say how close you will get. Then close the video, and find out what your own arm learned."
    :say="say"
  >
    <InteractiveStage :hint="mode === 'throw' ? [view.start, { x: view.start.x, y: view.start.y + 56 }] : null">
      <template #scene>
        <defs>
          <g :id="boardId">
            <circle r="100" fill="#14142a" /><circle r="93" fill="var(--slate)" />
            <path v-for="(slice, i) in slices" :key="i" :d="slice" :fill="i % 2 ? '#24244a' : 'var(--cream)'" />
            <g fill="none" stroke-width="7"><circle r="83" stroke="var(--orange)" /><circle r="52" stroke="var(--orange)" /></g>
            <circle r="13" fill="var(--leaf)" /><circle r="6.500" fill="var(--ember)" />
          </g>
          <clipPath :id="screenId"><rect width="460" height="260" rx="14" /></clipPath>
        </defs>

        <!-- The room -->
        <rect :width="W" :height="view.floor" fill="#20203c" />
        <g stroke="#2a2a4c" stroke-width="2"><path v-for="n in 9" :key="n" :d="`M${n * W / 9 - 20} 0V${view.floor}`" /></g>
        <rect :y="view.floor" :width="W" :height="view.tray - view.floor" fill="#15152b" />

        <!-- The board, and what you threw -->
        <g :opacity="1 - screen" :transform="`translate(${Math.sin(clock * 60) * shake} 0)`">
          <use :href="`#${boardId}`" :transform="`translate(${view.board.x} ${view.board.y}) scale(${view.board.r / 100})`" />
          <g v-for="(hit, i) in thrown" :key="`${rounds.length}-${i}`" :transform="`translate(${place(hit).x} ${place(hit).y})`" class="stuck">
            <g transform="rotate(-14) scale(.55)"><path d="M0 0L2.500 18H-2.500z" fill="var(--mist)" /><rect x="-4" y="16" width="8" height="20" rx="3" fill="var(--sun)" /><path d="M-1.500 36h3v10h-3z" fill="var(--cream)" /><path d="M0 42L12 52V70L0 62L-12 70V52z" fill="var(--orange)" stroke="var(--night)" stroke-width="2" /></g>
            <g transform="translate(9 38)"><circle r="9" fill="var(--night)" stroke="var(--cream)" stroke-width="1.500" /><text y="4.500" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cream)">{{ i + 1 }}</text></g>
          </g>
        </g>

        <!-- How far you pulled the last ones -->
        <g v-if="mode === 'throw' && screen < 0.5" fill="none" stroke="var(--mist)">
          <path v-if="dragging" :d="`M${view.start.x} ${view.start.y}l${pull.x} ${pull.y}`" stroke-width="2" stroke-dasharray="3 6" opacity=".7" />
          <g v-for="(back, i) in pulls" :key="i" :transform="`translate(${view.start.x + back.x} ${view.start.y + back.y})`" opacity=".5"><path d="M-17 0H17" stroke-width="2" /><text x="23" y="4.500" font-size="12.500" font-weight="700" fill="var(--mist)" stroke="none">{{ i + 1 }}</text></g>
        </g>

        <!-- The screen -->
        <g v-if="screen > 0.01" :transform="`translate(${view.tv.x + view.tv.w / 2} ${view.tv.y + view.tv.w * 0.283}) scale(${view.tv.w / 460 * Math.min(1, screen * 1.6)} ${view.tv.w / 460 * Math.max(0.015, screen * 1.6 - 0.6)}) translate(-230 -130)`">
          <path v-if="!narrow" d="M150 266L126 347M310 266L334 347" stroke="var(--cream)" stroke-width="7" stroke-linecap="round" />
          <rect x="-9" y="-9" width="478" height="278" rx="21" fill="var(--cream)" />
          <g :clip-path="`url(#${screenId})`">
            <rect width="460" height="260" fill="#315a78" /><rect y="214" width="460" height="46" fill="#1f3d57" />
            <path d="M0 40H460M0 100H460M0 160H460" stroke="#3b6888" stroke-width="2" />
            <use :href="`#${boardId}`" transform="translate(350 106) scale(.56)" />
            <InteractivePerson :x="150" :y="222" :size="1.25" look="expert" :pose="clip.pose" />
            <g v-if="clip.dart" :transform="`translate(${clip.dart.x} ${clip.dart.y}) rotate(${clip.stuck ? 84 + Math.sin(clock * 40) * Math.max(0, 0.62 - film) * 40 : 90}) scale(.5)`"><path d="M0 0L2.500 18H-2.500z" fill="var(--cream)" /><rect x="-4" y="16" width="8" height="20" rx="3" fill="var(--sun)" /><path d="M0 42L12 52V70L0 62L-12 70V52z" fill="var(--orange)" /><path d="M-1.500 36h3v16h-3z" fill="var(--cream)" /></g>
            <text v-if="clip.stuck" x="350" y="198" text-anchor="middle" font-size="24" font-weight="800" fill="var(--sun)">Bullseye</text>
            <rect y="250" width="460" height="10" fill="#000" opacity=".45" /><rect y="250" :width="460 * film" height="10" fill="var(--orange)" />
            <g v-if="!playing" class="play"><circle cx="230" cy="122" r="40" fill="#14142a" opacity=".82" /><path v-if="!views || film === 0" d="M218 102L250 122L218 142z" fill="var(--cream)" /><path v-else d="M247 116a18 18 0 1 0 2 12M248 104v13h-13" fill="none" stroke="var(--cream)" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round" /></g>
          </g>
        </g>

        <InteractivePerson :x="view.you.x" :y="view.you.y" :size="view.you.size" flip v-bind="learner" />

        <!-- How close -->
        <rect :y="view.tray" :width="W" :height="H - view.tray" fill="var(--dusk)" />
        <text :x="W / 2" :y="view.tray + (narrow ? 25 : 21)" text-anchor="middle" font-size="14" font-weight="700" fill="var(--cream)">{{ first ? 'How close you expected, and how close you came' : 'How close will your own first dart land?' }}</text>
        <g font-size="13" fill="var(--mist)">
          <text :x="narrow ? view.ruler.from - 16 : view.ruler.from - 18" :y="view.ruler.y + (narrow ? 44 : 5)" :text-anchor="narrow ? 'start' : 'end'">Off the board</text>
          <text :x="narrow ? view.ruler.to + 16 : view.ruler.to + 18" :y="view.ruler.y + (narrow ? 44 : 5)" :text-anchor="narrow ? 'end' : 'start'">Bullseye</text>
        </g>
        <path :d="`M${view.ruler.from} ${view.ruler.y}H${view.ruler.to}`" stroke="var(--slate)" stroke-width="6" stroke-linecap="round" />
        <path v-for="n in 7" :key="n" :d="`M${onRuler((n - 1) * 5)} ${view.ruler.y - 6}v12`" stroke="var(--slate)" stroke-width="2" />
        <path v-if="gap" :d="`M${gap[0]} ${view.ruler.y}H${gap[1]}`" stroke="var(--orange)" stroke-width="6" class="gap" />
        <g v-for="(hit, i) in thrown" :key="`m${rounds.length}-${i}`" :transform="`translate(${onRuler(distance(hit))} ${view.ruler.y + 21})`" class="stuck">
          <path d="M0 -8V-19" stroke="var(--cream)" stroke-width="1.500" />
          <circle r="9.500" :fill="i ? 'var(--cream)' : 'var(--sun)'" stroke="var(--night)" stroke-width="1.500" /><text y="4.500" text-anchor="middle" font-size="12" font-weight="800" fill="var(--night)">{{ i + 1 }}</text>
        </g>
      </template>

      <button v-if="mode === 'watch' && screen === 1" type="button" tabindex="-1" aria-hidden="true" class="absolute z-[6] cursor-pointer" :style="{ left: `${view.tv.x}px`, top: `${view.tv.y}px`, width: `${view.tv.w}px`, height: `${view.tv.w * 0.565}px` }" @click="watchIt" />

      <InteractiveToken
        id="felt"
        free
        level
        :x="onRuler(felt)"
        :y="view.ruler.y"
        :disabled="Boolean(first) || !views"
        label="How close your first dart will land. Move it with the left and right arrow keys."
        @move="expect"
        @keydown="nudge"
      >
        <span class="felt" :class="{ quiet: !views, done: first }"><span>{{ round(felt) }}</span></span>
      </InteractiveToken>

      <InteractiveToken
        v-if="mode === 'throw' && !busy && thrown.length < PER_ROUND"
        id="dart"
        :key="`${rounds.length}-${thrown.length}`"
        free
        :x="view.start.x + (dragging ? 0 : pull.x)"
        :y="view.start.y + (dragging ? 0 : pull.y)"
        :from="{ x: view.start.x, y: H + 60 }"
        label="Your dart. Pull it back with the arrow down key, aim with left and right, and throw it with Enter."
        @move="aim"
        @release="letGo"
        @click="busy || (say = 'Pull the dart down, away from the board, and then let go.')"
        @keydown="steer"
      >
        <svg width="48" height="80" viewBox="-24 -5 48 80" class="block overflow-visible"><path d="M0 0L2.500 18H-2.500z" fill="var(--mist)" /><rect x="-4" y="16" width="8" height="20" rx="3" fill="var(--sun)" /><path d="M-1.500 36h3v10h-3z" fill="var(--cream)" /><path d="M0 42L12 52V70L0 62L-12 70V52z" fill="var(--orange)" stroke="var(--night)" stroke-width="1.500" /></svg>
      </InteractiveToken>

      <template #front>
        <g v-if="flying" :transform="`translate(${flying.x} ${flying.y}) rotate(${flying.turn}) scale(${flying.size})`"><path d="M0 0L2.500 18H-2.500z" fill="var(--mist)" /><rect x="-4" y="16" width="8" height="20" rx="3" fill="var(--sun)" /><path d="M-1.500 36h3v10h-3z" fill="var(--cream)" /><path d="M0 42L12 52V70L0 62L-12 70V52z" fill="var(--orange)" /></g>
      </template>
    </InteractiveStage>

    <template #actions>
      <template v-if="mode === 'watch'">
        <button type="button" class="btn btn-sm" :class="views ? 'btn-outline' : 'btn-primary'" :disabled="busy" @click="watchIt">{{ views ? 'Play it again' : 'Play the video' }}</button>
        <button type="button" class="btn btn-outline btn-sm" :disabled="asking > 0 || screen < 1" @click="ask">Raise your hand</button>
        <button v-if="views" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="close">Close the video and throw</button>
      </template>
      <template v-else-if="mode === 'end'">
        <button type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="again">Five more darts</button>
        <button type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="open">Watch it again</button>
        <button type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="restart">Start again</button>
      </template>
      <button v-else type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="open">Watch it again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.felt {
  position: relative;
  display: block;
  width: 30px;
  height: 30px;
  border: 3px solid var(--night);
  border-radius: 50%;
  background: var(--orange);
  transition: opacity 0.4s;
}
.felt::before {
  position: absolute;
  inset: -10px;
  content: '';
}
.felt span {
  position: absolute;
  bottom: 27px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
}
.felt.quiet {
  opacity: 0.35;
}
.felt.done {
  opacity: 0.85;
}
.play {
  animation: play 1.3s ease-in-out infinite alternate;
  transform-origin: 230px 122px;
}
.stuck > * {
  animation: stuck 0.35s cubic-bezier(0.3, 1.8, 0.5, 1) backwards;
}
.gap {
  animation: gap 0.8s ease backwards;
}
@keyframes play {
  to {
    transform: scale(1.09);
  }
}
@keyframes stuck {
  from {
    opacity: 0;
  }
}
@keyframes gap {
  from {
    opacity: 0;
  }
}
</style>
