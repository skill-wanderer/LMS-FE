<script setup lang="ts">
import { AMOUNTS } from '~/utils/amounts'

const POINTS = [
  'Books are cheap to make, so there is one on almost every subject',
  'On a page, an author can rewrite and check, and say far more than a camera allows',
  'Subjects made of ideas, like marketing and sales, work well in a book',
  'Coding does not, because that knowledge lives on a screen and in your fingers',
  'A picture is a frozen moment. A book cannot show you the movement in between',
  'Reading is hard work, and your mind can drift without you noticing',
  'Recognising a page feels like knowing it, and it is not the same thing',
  'A week later, people who practised recalling remembered far more than people who reread',
  'A printed book never changes. That is fine for principles, and a problem for tools',
  'Not every book is worth its pages, so choose before you commit',
]

const { answers, clear } = useExercise('book-recall', () => ({
  source: null as 'lesson' | 'book' | null,
  felt: null as number | null,
  recall: '',
  closed: false,
  got: [] as number[],
  missed: '',
  could: null as number | null,
  idea: '',
  where: '',
}))

const canCheck = computed(() => Boolean(answers.value.source && answers.value.felt !== null && answers.value.recall.trim()))
/** From 0 to 1. Counted for this lesson, judged by the learner for their own book. */
const shown = computed(() => {
  if (answers.value.source === 'lesson') return answers.value.got.length / POINTS.length
  return answers.value.could === null ? null : answers.value.could / 4
})
const gap = computed(() => (answers.value.felt ?? 0) / 4 - (shown.value ?? 0))
</script>

<template>
  <InteractiveShell
    title="Close the Book and Recall"
    intro="Read a chapter of a book you want to learn from, or use this lesson if you have just read it. Then put it away and start here. It takes about fifteen minutes."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Before you look back">
      <InteractiveChoices v-model="answers.source" label="What did you read?" :options="[{ value: 'lesson', label: 'This lesson' }, { value: 'book', label: 'My own book' }]" />
      <InteractiveChoices v-model="answers.felt" label="How much of it do you feel you know?" :options="AMOUNTS" />
    </InteractiveStep>

    <InteractiveStep :n="2" title="Recall it" hint="Write down everything you remember, in your own words. No looking.">
      <InteractiveField v-if="!answers.closed" v-model="answers.recall" :rows="8" label="What I remember" />
      <p v-else class="m-0 whitespace-pre-wrap break-words rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">{{ answers.recall }}</p>
      <button v-if="!answers.closed" type="button" class="btn btn-primary btn-sm self-start disabled:cursor-default disabled:opacity-40" :disabled="!canCheck" @click="answers.closed = true">I am done, let me check</button>
    </InteractiveStep>

    <template v-if="answers.closed">
      <InteractiveStep v-if="answers.source === 'lesson'" :n="3" title="Check it" hint="Tick only the points your notes really cover. Close enough counts. Recognising it now does not.">
        <ul class="m-0 flex list-none flex-col gap-2 p-0">
          <li v-for="(point, i) in POINTS" :key="point">
            <label class="flex cursor-pointer items-start gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <input v-model="answers.got" type="checkbox" :value="i" class="mt-1 h-4 w-4 shrink-0 accent-brand-orange">
              <span>{{ point }}.</span>
            </label>
          </li>
        </ul>
      </InteractiveStep>
      <InteractiveStep v-else :n="3" title="Check it" hint="Open the book again and compare.">
        <InteractiveField v-model="answers.missed" :rows="4" label="What I missed, or got wrong" />
        <InteractiveChoices v-model="answers.could" label="How much of it was in my notes?" :options="AMOUNTS" />
      </InteractiveStep>

      <InteractiveStep :n="4" title="Use it">
        <InteractiveField v-model="answers.idea" label="One idea from those pages" />
        <InteractiveField v-model="answers.where" label="Where I will try it this week" />
      </InteractiveStep>

      <InteractiveResult v-if="shown !== null">
        <InteractiveGap
          :felt="answers.felt! / 4"
          :shown="shown"
          felt-label="How much you felt you knew"
          :shown-label="answers.source === 'lesson' ? `What you wrote down: ${answers.got.length} of ${POINTS.length}` : 'What you wrote down'"
        />
        <p v-if="gap > 0.1" class="m-0"><strong>That gap is the familiarity trap, seen from the inside.</strong> You have also just practised the way out of it. Reread what you missed, and only that part.</p>
        <p v-else-if="gap >= -0.1" class="m-0"><strong>Your feeling was about right.</strong> Try again in a week, without rereading first. That is the test that counts.</p>
        <p v-else class="m-0"><strong>You knew more than you felt.</strong> Recalling is uncomfortable, and that is part of why it works.</p>
      </InteractiveResult>
    </template>
  </InteractiveShell>
</template>
