<script setup lang="ts">
import { getAllLessons } from '~/types/course'
import { longDate } from '~/utils/long-date'

const COURSE = 'how-to-become-your-own-teacher-learning-how-to-learn'

/** The one idea to recall from each lesson of Module 1. */
const IDEAS = [
  { slug: 'what-it-means-to-become-your-own-teacher', idea: 'You take over the teacher\'s job. Paid courses and free help still count. It never meant learning alone.' },
  { slug: 'formal-education-can-only-take-you-so-far', idea: 'It has to serve everyone, so it gives you a floor. It was never designed to give you a ceiling.' },
  { slug: 'the-world-will-not-stop-changing', idea: 'The real skill is re-learning. Principles last decades, practices last years, and tools last months.' },
  { slug: 'nobody-is-coming-to-teach-you', idea: 'What an expert sells is compression, correction, and pruning. You can rebuild all three from cheaper parts, and people will help for nothing if you ask well.' },
  { slug: 'it-is-more-productive-and-more-fun', idea: 'Every method lies to you in its own way, so combine several, and choose ones you can stand doing for years.' },
  { slug: 'there-is-no-deadline-you-are-the-captain', idea: 'Navigation replaces the timetable: learn, use, take a bearing, adjust.' },
]
const WAITING = ['A course', 'A school', 'A person', 'The right moment'].map(label => ({ value: label, label }))

const course = useCourses().getCourseBySlug(COURSE)
const lessons = IDEAS.map((entry) => {
  const lesson = course && getAllLessons(course).find(({ slug }) => slug === entry.slug)
  return { ...entry, title: lesson?.title ?? entry.slug, to: `/courses/${COURSE}/lessons/${entry.slug}` }
})

const { answers, clear } = useExercise('weigh-anchor', () => ({
  recalled: IDEAS.map(() => null) as ('had' | 'missed' | null)[],
  heading: '',
  waiting: null as string | null,
  date: '',
  first: '',
}))

const turned = ref(IDEAS.map(() => false))
const missed = computed(() => lessons.filter((_, i) => answers.value.recalled[i] === 'missed'))
const allMarked = computed(() => answers.value.recalled.every(Boolean))
const ready = computed(() => Boolean(answers.value.heading.trim() && answers.value.first.trim() && longDate(answers.value.date)))

function reset() {
  clear()
  turned.value = IDEAS.map(() => false)
}
</script>

<template>
  <InteractiveShell
    title="Weigh Anchor"
    intro="Check what you kept from Module 1, then answer the question it leaves you with."
    @clear="reset"
  >
    <InteractiveStep :n="1" title="What do you remember?" hint="Read each title and say its main idea out loud. Then turn it over and mark yourself honestly.">
      <ul class="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        <li v-for="(lesson, i) in lessons" :key="lesson.slug" class="flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <p class="m-0 font-semibold">{{ lesson.title }}</p>
          <button v-if="!turned[i] && !answers.recalled[i]" type="button" class="btn btn-outline btn-sm mt-3 self-start" :aria-label="`Turn over: ${lesson.title}`" @click="turned[i] = true">Turn it over</button>
          <template v-else>
            <p class="m-0 mb-3 mt-2 flex-1 text-[rgba(224,224,224,0.8)]">{{ lesson.idea }}</p>
            <InteractiveChoices v-model="answers.recalled[i]!" :label="`Did you have it? ${lesson.title}`" :options="[{ value: 'had', label: 'I had it' }, { value: 'missed', label: 'I missed it' }]" hide-label />
          </template>
        </li>
      </ul>
      <p v-if="allMarked" role="status" class="m-0">
        <template v-if="!missed.length"><strong>All six.</strong> You are ready for the question.</template>
        <template v-else>
          <strong>{{ lessons.length - missed.length }} of 6.</strong> Worth another look:
          <template v-for="(lesson, i) in missed" :key="lesson.slug"><template v-if="i">, </template><NuxtLink :to="lesson.to">{{ lesson.title }}</NuxtLink></template>.
        </template>
      </p>
    </InteractiveStep>

    <InteractiveStep :n="2" title="What have you been waiting for?" hint="You do not need to be sure you will finish. You need a heading and a first day.">
      <InteractiveField v-model="answers.heading" label="One thing I have wanted to learn is" placeholder="For example: how to draw" />
      <InteractiveChoices v-model="answers.waiting" label="I have been waiting for" :options="WAITING" />
      <InteractiveField v-model="answers.date" type="date" label="My first day will be" />
      <InteractiveField v-model="answers.first" label="On that day I will" placeholder="For example: draw my own hand for fifteen minutes" />
    </InteractiveStep>

    <InteractiveResult v-if="ready">
      <p class="m-0 text-lg font-semibold">On {{ longDate(answers.date) }}, I start learning {{ answers.heading.trim() }}.</p>
      <p class="m-0 mt-1">That day I will {{ answers.first.trim() }}.</p>
      <p v-if="answers.waiting" class="m-0 mt-1">I am no longer waiting for {{ answers.waiting.toLowerCase() }}.</p>
      <p class="m-0 mt-4 text-[rgba(224,224,224,0.75)]">Put it in your calendar now, before you close this page.</p>
    </InteractiveResult>
  </InteractiveShell>
</template>
