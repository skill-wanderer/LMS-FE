<script setup lang="ts">
type Holder = 'me' | 'expert' | 'nobody'

const JOBS = [
  { does: 'Decides what you learn, and in what order', start: 'Write down the one thing you want to be able to do. Start with whatever it needs first.' },
  { does: 'Chooses the materials you learn it from', start: 'Pick one course or one book and begin. Paid or free, both count.' },
  { does: 'Sets the pace, and decides when to move on', start: 'Move on when you can use it, not when the chapter ends.' },
  { does: 'Judges whether you actually understood it', start: 'One of the two hard ones. Explain it in your own words, without looking. Wherever you stop is what is left to learn.', hard: true },
  { does: 'Notices when you are stuck', start: 'One of the two hard ones. When the same thing has beaten you twice, call it stuck and write down the exact question.', hard: true },
  { does: 'Keeps you going when your motivation runs out', start: 'Nobody will notice if you stop, except you. Choose a way of learning you would happily come back to tomorrow.' },
  { does: 'Decides when you are done', start: 'Decide it now: what will you be able to do when this is good enough?' },
]

const HOLDERS: { value: Holder; label: string }[] = [
  { value: 'me', label: 'Me' },
  { value: 'expert', label: 'A hired expert' },
  { value: 'nobody', label: 'Nobody yet' },
]

const { answers, clear } = useExercise('teacher-jobs', () => ({
  topic: '',
  holders: JOBS.map(() => null) as (Holder | null)[],
}))

const jobsHeldBy = (holder: Holder) => JOBS.filter((_, i) => answers.value.holders[i] === holder)
const mine = computed(() => jobsHeldBy('me'))
const hired = computed(() => jobsHeldBy('expert'))
const empty = computed(() => jobsHeldBy('nobody'))
const answered = computed(() => answers.value.holders.filter(Boolean).length)
const topic = computed(() => answers.value.topic.trim() || 'this')
</script>

<template>
  <InteractiveShell
    title="Who Is Doing the Teaching?"
    intro="A teacher does seven jobs. Take one thing you are learning, and work out who is doing each of them right now."
    @clear="clear"
  >
    <InteractiveField v-model="answers.topic" label="What are you learning?" placeholder="For example: Spanish, spreadsheets, or the guitar" />

    <InteractiveStep
      title="Who does each job?"
      hint="Books, paid courses, and free help still count as you. A hired expert is someone whose time is paid for: a tutor, a coach, a schoolteacher, a professor."
    >
      <ol class="m-0 flex list-none flex-col gap-3 p-0">
        <li v-for="(job, i) in JOBS" :key="job.does" class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <span class="min-w-[220px] flex-1 font-medium">{{ job.does }}</span>
          <InteractiveChoices v-model="answers.holders[i]!" :label="job.does" :options="HOLDERS" hide-label />
        </li>
      </ol>
    </InteractiveStep>

    <InteractiveResult>
      <p v-if="answered < JOBS.length" class="m-0">{{ answered }} of 7 answered. Your result appears here when you have done all seven.</p>
      <template v-else>
        <p v-if="mine.length === JOBS.length" class="m-0">
          <strong>All seven are yours.</strong> When it comes to {{ topic }}, you are your own teacher, however much you paid and however many people help you.
        </p>
        <p v-else class="m-0">
          <strong>You are doing {{ mine.length }} of the seven.</strong>
          <template v-if="!empty.length"> A hired expert does the rest. That works, and it is often the fastest route.</template>
        </p>

        <template v-if="empty.length">
          <p class="mb-2 mt-4 font-semibold">Nobody is doing {{ empty.length === 1 ? 'this one' : 'these' }} yet. They are yours to take:</p>
          <ul class="m-0 flex list-disc flex-col gap-2 pl-5">
            <li v-for="job in empty" :key="job.does"><strong>{{ job.does }}.</strong> {{ job.start }}</li>
          </ul>
        </template>

        <template v-if="hired.length">
          <p class="mb-2 mt-4 font-semibold">{{ hired.length === 1 ? 'This one comes' : 'These come' }} back to you when the arrangement ends:</p>
          <ul class="m-0 flex list-disc flex-col gap-1 pl-5">
            <li v-for="job in hired" :key="job.does">{{ job.does }}</li>
          </ul>
        </template>
      </template>
    </InteractiveResult>
  </InteractiveShell>
</template>
