<script setup lang="ts">
type Holder = 'floor' | 'you' | 'tutor'

const JOBS = [
  { id: 'what', name: 'What to learn', icon: 'mdi:sign-direction', say: 'You decide what you learn, and in what order.' },
  { id: 'materials', name: 'Materials', icon: 'mdi:bookshelf', say: 'You choose the materials you learn it from.' },
  { id: 'pace', name: 'Pace', icon: 'mdi:metronome', say: 'You set the pace, and you decide when to move on.' },
  { id: 'judging', name: 'Judging', icon: 'mdi:magnify', hard: true, say: 'You judge whether you really understood it, or only felt like you did. This is one of the two hard ones.' },
  { id: 'noticing', name: 'Noticing', icon: 'mdi:alert', hard: true, say: 'You notice when you are stuck. This is one of the two hard ones, because nobody else will see it.' },
  { id: 'going', name: 'Motivation', icon: 'mdi:fire', say: 'You keep yourself going when the motivation runs out.' },
  { id: 'done', name: 'Finishing', icon: 'mdi:flag-checkered', say: 'You decide when you are done.' },
]
/** The part of the job you buy off yourself with somebody's time. */
const BOUGHT = ['pace', 'judging', 'noticing']

const HELP = [
  { id: 'course', name: 'A course you paid for', icon: 'mdi:television-play', say: 'You paid for the material, not for the job. All seven are still yours.' },
  { id: 'book', name: 'A book', icon: 'mdi:book-open-variant', say: 'Somebody else wrote it. You chose it, and you decide when to put it down. All seven are still yours.' },
  { id: 'forum', name: 'An answer from a forum', icon: 'mdi:forum', say: 'You asked the question, and you decide what to do with the answer. That is you doing the job well.' },
  { id: 'mentor', name: 'Advice, freely given', icon: 'mdi:account-voice', say: 'They owe you nothing and will not chase you if you stop. You are still the one steering.' },
  { id: 'tutor', name: 'A tutor by the hour', icon: 'mdi:clock-outline', say: 'This is the one exception. You bought their hours, and a share of the job went with them. It works, and it is often the fastest route.' },
]

const { narrow, busy, onTick, play, wait, tween, burst, stop } = useStage([760, 470], [360, 560])

const START = 'Pick up a job and drop it on yourself. All seven are lying on the floor, and nobody is doing them yet.'
const say = ref(START)
const holder = reactive<Record<string, Holder>>({})
const used = ref<string[]>([])
const tutor = reactive({ here: false, x: 0, walked: null as number | null, clock: 0, pose: 'stand' as 'stand' | 'wave' })
const hoursUp = ref(false)
const turn = ref(-Math.PI / 2)
const spin = ref(0.2)

const mine = computed(() => JOBS.filter(job => holder[job.id] === 'you').length)
const onFloor = computed(() => JOBS.filter(job => holder[job.id] === 'floor'))
const taken = ref(false)
const helpLeft = computed(() => HELP.filter(help => !used.value.includes(help.id)))
const finished = computed(() => taken.value && !helpLeft.value.length && mine.value === 7 && !tutor.here)

const place = computed(() => {
  const two = tutor.here
  return narrow.value
    ? { you: two ? 112 : 180, feet: 262, mid: 196, ring: two ? 84 : 112, tutor: 284, disc: 50 }
    : { you: two ? 230 : 380, feet: 268, mid: 200, ring: 120, tutor: 560, disc: 56 }
})
const youX = ref(narrow.value ? 180 : 380)

function floorSpot(i: number, n: number) {
  if (!narrow.value) return { x: 380 + (i - (n - 1) / 2) * (n > 5 ? 100 : 142), y: 412 }
  const top = Math.ceil(n / 2)
  return i < top
    ? { x: 180 + (i - (top - 1) / 2) * (n > 5 ? 86 : 114), y: 408 }
    : { x: 180 + (i - top - (n - top - 1) / 2) * (n > 5 ? 86 : 114), y: 498 }
}

function jobSpot(id: string) {
  const i = JOBS.findIndex(job => job.id === id)
  if (holder[id] === 'you') {
    const angle = turn.value + i * Math.PI * 2 / 7
    return { x: youX.value + Math.cos(angle) * place.value.ring, y: place.value.mid + Math.sin(angle) * place.value.ring }
  }
  if (holder[id] === 'tutor') {
    const angle = -Math.PI / 2 + (BOUGHT.indexOf(id) - 1) * (narrow.value ? 0.95 : 1.1)
    return { x: tutor.x + Math.cos(angle) * (narrow.value ? 54 : 92), y: place.value.mid - 12 + Math.sin(angle) * (narrow.value ? 116 : 104) + Math.sin(turn.value * 6 + i) * 3 }
  }
  return floorSpot(i, 7)
}

const tools = computed(() => used.value.filter(id => id !== 'tutor'))
function helpSpot(id: string) {
  const at = tools.value.indexOf(id)
  if (at < 0) return floorSpot(HELP.findIndex(help => help.id === id), 5)
  return narrow.value ? { x: 30 + at * 28, y: 51 } : { x: 33 + at * 36, y: 54 }
}

const zones = computed(() => {
  const { ring, mid } = place.value
  const half = ring + 26
  return [{ id: 'you', label: 'yourself', x: youX.value - half, y: mid - half, w: half * 2, h: half * 2 }]
})

onTick((dt) => {
  turn.value += spin.value * dt
  spin.value += (0.2 - spin.value) * Math.min(1, dt * 0.9)
  youX.value += (place.value.you - youX.value) * (1 - Math.exp(-5 * dt))
})

function give(id: string) {
  const job = JOBS.find(one => one.id === id)
  if (job) {
    holder[id] = 'you'
    if (!onFloor.value.length) return allMine()
    say.value = job.say
    return
  }
  used.value.push(id)
  say.value = HELP.find(help => help.id === id)!.say
  if (id === 'tutor') play(hire)
  else {
    spin.value = 1.6
    if (finished.value) play(async () => {
      await wait(2600)
      finish()
    })
  }
}

function allMine() {
  spin.value = 5
  burst(youX.value, place.value.mid, { n: 26, speed: 260 })
  if (!taken.value) {
    taken.value = true
    say.value = 'That is the whole transition. Not learning alone, and not learning for free. Taking the job. Now bring in some help. Does any of it take a job off you?'
  }
  else if (finished.value) finish()
  else say.value = 'All seven are back with you. Try the rest of the help.'
}

function finish() {
  spin.value = 7
  burst(youX.value, place.value.mid, { n: 40, speed: 320 })
  say.value = 'Seven jobs, and one person holding them. Everything else is a tool, and a good teacher uses every one.'
}

async function walk(to: number, ms: number) {
  const from = tutor.x
  await tween(ms, (p) => {
    tutor.x = from + (to - from) * p
    tutor.walked = Math.abs(to - from) * p
  }, p => p)
  tutor.walked = null
}

async function hire() {
  hoursUp.value = false
  tutor.x = narrow.value ? 420 : 840
  tutor.here = true
  tutor.clock = 0
  await walk(place.value.tutor, 1300)
  for (const id of BOUGHT) {
    holder[id] = 'tutor'
    await wait(260)
  }
}

function endHours() {
  play(async () => {
    say.value = 'The hours you paid for are over...'
    await tween(1500, p => (tutor.clock = p))
    hoursUp.value = true
    tutor.pose = 'wave'
    await wait(500)
    for (const id of BOUGHT) {
      holder[id] = 'floor'
      await wait(170)
    }
    say.value = 'The tutor has gone home. The jobs have not. Pick them up again.'
    tutor.pose = 'stand'
    await walk(narrow.value ? 420 : 840, 1300)
    tutor.here = false
  })
}

function takeAll() {
  play(async () => {
    for (const job of onFloor.value) {
      holder[job.id] = 'you'
      await wait(150)
    }
    allMine()
  })
}

function restart() {
  stop()
  JOBS.forEach(job => (holder[job.id] = 'floor'))
  Object.assign(tutor, { here: false, walked: null, pose: 'stand' })
  used.value = []
  taken.value = false
  hoursUp.value = false
  say.value = START
}
restart()
</script>

<template>
  <InteractiveScene
    title="The Seven Jobs"
    intro="A teacher does seven jobs. Becoming your own teacher means taking them over, so take them. Then find out which kind of help takes a job back off you."
    :say="say"
  >
    <InteractiveStage :zones="zones" :hint="[floorSpot(1, 7), { x: place.you, y: place.mid }]" @drop="give">
      <template #scene>
        <path :d="narrow ? 'M0 246H360V560H0z' : 'M0 252H760V470H0z'" fill="var(--dusk)" />
        <path :d="narrow ? 'M0 246H360' : 'M0 252H760'" stroke="var(--slate)" stroke-width="2" />
        <circle :cx="youX" :cy="place.mid" :r="place.ring" fill="none" stroke="var(--mist)" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round" :opacity="0.35 + mine * 0.06" />
        <circle v-if="mine === 7" :cx="youX" :cy="place.mid" :r="place.ring" class="ring-glow" fill="none" stroke="var(--sun)" stroke-width="3" />

        <text v-if="tools.length" x="18" y="29" font-size="13.500" font-weight="700" fill="var(--mist)" class="fade-in">Your tools</text>

        <g v-if="tutor.here">
          <g :transform="`translate(${tutor.x + (narrow ? 0 : 92)} ${narrow ? 318 : 60})`" class="fade-in">
            <circle r="21" fill="var(--night)" stroke="var(--cream)" stroke-width="2.500" />
            <path :d="`M0 0L0 -21A21 21 0 ${tutor.clock > 0.5 ? 1 : 0} 1 ${Math.sin(Math.min(tutor.clock, 0.999) * Math.PI * 2) * 21} ${-Math.cos(Math.min(tutor.clock, 0.999) * Math.PI * 2) * 21}z`" fill="var(--orange)" />
            <path d="M0 0V-14" stroke="var(--cream)" stroke-width="2.500" stroke-linecap="round" :transform="`rotate(${tutor.clock * 360})`" />
          </g>
          <InteractivePerson :x="tutor.x" :y="place.feet" :size="narrow ? 0.95 : 1.1" look="expert" :pose="tutor.pose" :walked="tutor.walked" :flip="!hoursUp" />
        </g>
        <InteractivePerson :x="youX" :y="place.feet" :size="narrow ? 0.98 : 1.12" :pose="finished ? 'cheer' : mine === 7 ? 'hold' : mine ? 'reach' : 'shrug'" :mood="onFloor.length === 7 ? 'calm' : 'happy'" />
      </template>

      <InteractiveToken
        v-for="job in JOBS"
        :id="job.id"
        :key="job.id"
        v-bind="jobSpot(job.id)"
        :label="job.name"
        :falls="holder[job.id] === 'floor'"
        :heavy="job.hard"
        :disabled="holder[job.id] !== 'floor'"
      >
        <span class="flex w-[84px] flex-col items-center gap-1">
          <span
            class="grid place-items-center rounded-full border-2 text-[26px] transition-colors duration-300"
            :style="{ width: `${place.disc}px`, height: `${place.disc}px` }"
            :class="{
              floor: 'border-[--slate] bg-[#32325a] text-[--cream]',
              you: 'border-[--cream] bg-[--orange] text-white',
              tutor: 'border-[--orange] bg-[--cream] text-[--night]',
            }[holder[job.id]!]"
          ><Icon :name="job.icon" /></span>
          <span class="text-center text-[12.5px] font-semibold leading-tight">{{ job.name }}</span>
        </span>
      </InteractiveToken>

      <template v-if="taken && !onFloor.length || used.length">
        <InteractiveToken
          v-for="(help, i) in HELP.filter(one => used.includes(one.id) ? one.id !== 'tutor' : !tutor.here && !onFloor.length)"
          :id="help.id"
          :key="help.id"
          v-bind="helpSpot(help.id)"
          :from="{ x: 380 + i * 20, y: 620 }"
          :label="help.name"
          :disabled="busy || used.includes(help.id)"
        >
          <span v-if="used.includes(help.id)" class="grid place-items-center rounded-full bg-[--cream] text-[--night]" :class="narrow ? 'h-[25px] w-[25px] text-[15px]' : 'h-[29px] w-[29px] text-[17px]'"><Icon :name="help.icon" /></span>
          <span v-else class="flex h-[70px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-[--cream] bg-[--cream] px-1 text-center text-[12.5px] font-semibold leading-tight text-[--night]" :class="narrow ? 'w-[106px]' : 'w-[126px]'">
            <Icon :name="help.icon" class="text-[24px] text-[--ember]" />{{ help.name }}
          </span>
        </InteractiveToken>
      </template>
    </InteractiveStage>

    <template #actions>
      <button v-if="!taken" type="button" class="btn btn-outline btn-sm" :disabled="busy" @click="takeAll">Take them all</button>
      <button v-if="tutor.here && !hoursUp" type="button" class="btn btn-primary btn-sm" :disabled="busy" @click="endHours">Let the hours run out</button>
      <button v-if="mine || used.length" type="button" class="btn btn-outline btn-sm" @click="restart">Start again</button>
    </template>
  </InteractiveScene>
</template>

<style scoped>
.ring-glow {
  animation: glow 1.6s ease-in-out infinite alternate;
}
.fade-in {
  animation: fade 0.5s 1s backwards;
}
@keyframes glow {
  from {
    opacity: 0.25;
  }
  to {
    opacity: 0.95;
  }
}
@keyframes fade {
  from {
    opacity: 0;
  }
}
</style>
