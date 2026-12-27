<script setup lang="ts">
const SOURCES = [
  { value: 'video', label: 'A video by a different teacher', phrase: 'a video by a different teacher' },
  { value: 'book', label: 'A book, at my own pace', phrase: 'a book, at my own pace' },
  { value: 'person', label: 'Someone I can ask', phrase: 'someone I can ask' },
  { value: 'example', label: 'A real example', phrase: 'a real example that I work through myself' },
]
const TIMES = ['Today', 'This week', 'This month'].map(label => ({ value: label, label }))

const { answers, clear } = useExercise('missed-episode', () => ({
  students: 30,
  minutes: 45,
  subject: '',
  episode: '',
  source: null as string | null,
  time: null as string | null,
}))

const seconds = computed(() => Math.round(answers.value.minutes * 60 / answers.value.students))
const share = computed(() => {
  if (seconds.value < 120) return `${seconds.value} seconds`
  const rest = seconds.value % 60
  return `${Math.floor(seconds.value / 60)} minutes${rest ? ` ${rest} seconds` : ''}`
})
/** Teachers the usual class of thirty would need, at this class size. */
const teachers = computed(() => Math.ceil(30 / answers.value.students))

const source = computed(() => SOURCES.find(option => option.value === answers.value.source))
const ready = computed(() => Boolean(answers.value.subject.trim() && answers.value.episode.trim() && source.value && answers.value.time))
</script>

<template>
  <InteractiveShell
    title="Find the Episode You Missed"
    intro="First, see why a class cannot wait for one person. Then go back for something it left you without."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Divide one teacher">
      <div class="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <label class="block font-medium">
          Students in the room: {{ answers.students }}
          <input v-model.number="answers.students" type="range" min="1" max="40" class="mt-2 block w-full accent-brand-orange">
        </label>
        <label class="block font-medium">
          Length of the lesson: {{ answers.minutes }} minutes
          <input v-model.number="answers.minutes" type="range" min="30" max="90" step="5" class="mt-2 block w-full accent-brand-orange">
        </label>
      </div>

      <div class="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
        <div class="flex h-5 gap-[2px]" aria-hidden="true">
          <span v-for="n in answers.students" :key="n" class="flex-1 rounded-sm" :class="n === 1 ? 'bg-brand-orange' : 'bg-white/15'" />
        </div>
        <p class="mb-1 mt-4 text-2xl font-bold text-brand-orange">{{ share }} for you</p>
        <p class="m-0 text-[rgba(224,224,224,0.8)]">
          <template v-if="answers.students === 1">The whole lesson is yours. No school can afford this for everyone, but it is what you get when you are your own teacher.</template>
          <template v-else-if="seconds < 120">Not enough to find out why someone is stuck, let alone unstick them. So the teacher teaches the middle of the room.</template>
          <template v-else-if="teachers > 1">Better. But a class of thirty would now need {{ teachers }} teachers instead of one, and so would every other class in the country.</template>
          <template v-else>A little better, and still one short conversation each.</template>
        </p>
      </div>
    </InteractiveStep>

    <InteractiveStep :n="2" title="Go back for yours" hint="Think of a subject you decided you were bad at. Follow it back to the first part that stopped making sense.">
      <InteractiveField v-model="answers.subject" label="I always thought I was bad at" placeholder="For example: maths" />
      <InteractiveField v-model="answers.episode" label="The first part that stopped making sense was" placeholder="For example: fractions" />
      <InteractiveChoices v-model="answers.source" label="I could go back for it with" :options="SOURCES" />
      <InteractiveChoices v-model="answers.time" label="When?" :options="TIMES" />
    </InteractiveStep>

    <InteractiveResult v-if="ready">
      <p class="m-0 text-[rgba(224,224,224,0.6)] line-through">I am bad at {{ answers.subject.trim() }}.</p>
      <p class="mb-0 mt-2 text-lg font-semibold">
        I missed {{ answers.episode.trim() }}, and the schedule did not wait. {{ answers.time }} I am going back for it, with {{ source!.phrase }}.
      </p>
      <p class="mb-0 mt-3">Falling behind was a fact about the schedule. It was never a verdict on you.</p>
    </InteractiveResult>
  </InteractiveShell>
</template>
