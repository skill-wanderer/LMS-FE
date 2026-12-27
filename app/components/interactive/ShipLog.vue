<script setup lang="ts">
import { longDate } from '~/utils/long-date'

interface Cargo { id: number; text: string; keep: boolean | null }
interface LogEntry { goal: string; date: string; worth: string }

const { answers, clear } = useExercise('ship-log', () => ({
  cargo: [] as Cargo[],
  goal: '',
  use: '',
  date: '',
  sailing: false,
  moves: 0,
  arrived: false,
  worth: '',
  log: [] as LogEntry[],
}))

const item = ref('')
const newDate = ref('')
const moving = ref(false)

const aboard = computed(() => answers.value.cargo.filter(cargo => cargo.keep !== false))
const overboard = computed(() => answers.value.cargo.filter(cargo => cargo.keep === false))
const canSail = computed(() => Boolean(answers.value.goal.trim() && answers.value.use.trim() && longDate(answers.value.date)))

function load() {
  if (!item.value.trim()) return
  answers.value.cargo.push({ id: Date.now(), text: item.value.trim(), keep: null })
  item.value = ''
}

function startMoving() {
  newDate.value = answers.value.date
  moving.value = true
}

function moveWaypoint() {
  if (longDate(newDate.value) && newDate.value !== answers.value.date) {
    answers.value.date = newDate.value
    answers.value.moves++
  }
  moving.value = false
}

function chooseNext() {
  const { goal, date, worth } = answers.value
  answers.value.log.push({ goal: goal.trim(), date, worth: worth.trim() })
  Object.assign(answers.value, { goal: '', use: '', date: '', sailing: false, moves: 0, arrived: false, worth: '' })
}
</script>

<template>
  <InteractiveShell
    title="Your Ship's Log"
    intro="Check what you are carrying, throw over what has become weight, then choose one port to sail for. Come back here when you reach it."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Check the cargo" hint="List what you are learning, or keep meaning to: courses, half-read books, skills you started.">
      <form class="flex flex-wrap items-end gap-3" @submit.prevent="load">
        <InteractiveField v-model="item" class="min-w-[220px] flex-1" label="Something on board" placeholder="For example: the course I stopped halfway" />
        <button type="submit" class="btn btn-outline btn-sm disabled:cursor-default disabled:opacity-40" :disabled="!item.trim()">Add it</button>
      </form>

      <ul v-if="aboard.length" class="m-0 flex list-none flex-col gap-3 p-0">
        <li v-for="cargo in aboard" :key="cargo.id" class="rounded-xl border p-4" :class="cargo.keep ? 'border-semantic-success/40 bg-semantic-success/[0.06]' : 'border-white/[0.06] bg-white/[0.02]'">
          <p class="m-0 font-semibold">{{ cargo.text }}</p>
          <template v-if="cargo.keep === null">
            <p class="m-0 mt-1 text-[rgba(224,224,224,0.75)]">If you were loading the ship today, knowing what you know now, would you take this aboard?</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button type="button" class="btn btn-outline btn-sm" @click="cargo.keep = true">Yes, keep it</button>
              <button type="button" class="btn btn-outline btn-sm" @click="cargo.keep = false">No, over the side</button>
            </div>
          </template>
          <p v-else class="m-0 mt-1 text-sm text-[#81c784]">Staying aboard</p>
        </li>
      </ul>

      <div v-if="overboard.length" class="text-[rgba(224,224,224,0.7)]">
        <p class="m-0 mb-2 font-semibold">Over the side</p>
        <ul class="m-0 flex list-none flex-col gap-1 p-0">
          <li v-for="cargo in overboard" :key="cargo.id">
            <span class="line-through">{{ cargo.text }}</span>
            <button type="button" class="ml-3 cursor-pointer border-none bg-transparent p-1 text-sm underline underline-offset-4 hover:text-brand-orange" :aria-label="`Bring back ${cargo.text}`" @click="cargo.keep = true">Bring it back</button>
          </li>
        </ul>
        <p class="m-0 mt-2 text-[0.95rem]">The time you spent is gone whatever you decide. What it taught you about learning stays with you.</p>
      </div>
    </InteractiveStep>

    <InteractiveStep v-if="!answers.sailing" :n="2" title="Choose the next port" hint="Nobody set this date but you, so you are allowed to move it.">
      <InteractiveField v-model="answers.goal" label="By then I will be able to" placeholder="For example: hold a five-minute conversation in Spanish" />
      <InteractiveField v-model="answers.use" label="I will use it on something real by" placeholder="For example: ordering dinner without switching to English" />
      <InteractiveField v-model="answers.date" type="date" label="I expect to arrive around" />
      <button type="button" class="btn btn-primary btn-sm self-start disabled:cursor-default disabled:opacity-40" :disabled="!canSail" @click="answers.sailing = true">Set sail</button>
    </InteractiveStep>

    <InteractiveStep v-else :n="2" title="Under way">
      <InteractiveResult>
        <p class="m-0 text-lg font-semibold">By {{ longDate(answers.date) }}, I will be able to {{ answers.goal.trim() }}.</p>
        <p class="m-0 mt-1">I will use it by {{ answers.use.trim() }}.</p>
        <p v-if="answers.moves" class="m-0 mt-3 text-[rgba(224,224,224,0.75)]">Moved {{ answers.moves === 1 ? 'once' : `${answers.moves} times` }}. That was a decision, not a defeat.</p>

        <div v-if="moving" class="mt-4 flex flex-wrap items-end gap-3">
          <InteractiveField v-model="newDate" type="date" label="New date" />
          <button type="button" class="btn btn-outline btn-sm" @click="moveWaypoint">Move it</button>
        </div>
        <div v-else-if="!answers.arrived" class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="btn btn-primary btn-sm" @click="answers.arrived = true">I have arrived</button>
          <button type="button" class="btn btn-outline btn-sm" @click="startMoving">The weather turned, move the date</button>
        </div>
      </InteractiveResult>

      <template v-if="answers.arrived">
        <InteractiveField v-model="answers.worth" :rows="3" label="Take a bearing. What was it actually worth, and what will you keep?" />
        <button type="button" class="btn btn-primary btn-sm self-start disabled:cursor-default disabled:opacity-40" :disabled="!answers.worth.trim()" @click="chooseNext">Log it and choose the next port</button>
      </template>
    </InteractiveStep>

    <InteractiveStep v-if="answers.log.length" title="Ports you have reached">
      <ul class="m-0 flex list-none flex-col gap-3 p-0">
        <li v-for="(entry, i) in answers.log" :key="i" class="border-l-2 border-brand-orange/50 pl-4">
          <p class="m-0 font-semibold">I can {{ entry.goal }}</p>
          <p class="m-0 text-sm text-[rgba(224,224,224,0.65)]">{{ longDate(entry.date) }}</p>
          <p class="m-0 mt-1">{{ entry.worth }}</p>
        </li>
      </ul>
    </InteractiveStep>
  </InteractiveShell>
</template>
