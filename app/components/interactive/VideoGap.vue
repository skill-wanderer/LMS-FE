<script setup lang="ts">
import { AMOUNTS } from '~/utils/amounts'

const DID = [
  { value: 'alone', label: 'I did it without the video' },
  { value: 'part', label: 'I got part of the way' },
  { value: 'stuck', label: 'I could not start' },
]
const PLACES = [
  { value: 'docs', label: 'The documentation' },
  { value: 'community', label: 'A community' },
  { value: 'person', label: 'A person' },
  { value: 'ai', label: 'An AI assistant' },
]

const { answers, clear } = useExercise('video-gap', () => ({
  video: '',
  felt: null as number | null,
  explain: '',
  did: null as string | null,
  question: '',
  place: null as string | null,
  could: null as number | null,
}))

const ready = computed(() => answers.value.felt !== null && answers.value.could !== null && Boolean(answers.value.explain.trim() && answers.value.did))
const gap = computed(() => (answers.value.felt ?? 0) - (answers.value.could ?? 0))
</script>

<template>
  <InteractiveShell
    title="Close the Video and Do It Again"
    intro="Watch something you want to learn from, or use this lesson if you watched it. Close it, then start here. It takes about ten minutes."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Before you do anything else">
      <InteractiveField v-model="answers.video" label="What did you watch?" />
      <InteractiveChoices v-model="answers.felt" label="How much of it do you feel you learned?" :options="AMOUNTS" />
    </InteractiveStep>

    <InteractiveStep :n="2" title="Explain it" hint="In three or four sentences of your own, what did it teach? Do not open it again.">
      <InteractiveField v-model="answers.explain" :rows="4" label="It taught that" />
    </InteractiveStep>

    <InteractiveStep :n="3" title="Do it" hint="If it showed a skill, try it now without the video. If it explained an idea, apply it to an example the video did not use.">
      <InteractiveChoices v-model="answers.did" label="How did it go?" :options="DID" />
    </InteractiveStep>

    <InteractiveStep :n="4" title="Catch the question">
      <InteractiveField v-model="answers.question" :rows="2" label="The one thing I could not explain or could not do" />
      <InteractiveChoices v-model="answers.place" label="I will take it to" :options="PLACES" />
    </InteractiveStep>

    <InteractiveStep :n="5" title="Now compare">
      <InteractiveChoices v-model="answers.could" label="How much of it could you actually explain and do?" :options="AMOUNTS" />
    </InteractiveStep>

    <InteractiveResult v-if="ready">
      <InteractiveGap
        :felt="answers.felt! / 4"
        :shown="answers.could! / 4"
        felt-label="What you felt you learned"
        shown-label="What you could explain and do"
      />
      <p v-if="gap > 0" class="m-0"><strong>That gap is the lesson.</strong> The missing part was in the video. It was never in you. Go back to the place where you got stuck, watch only that, then close it and try again.</p>
      <p v-else-if="gap === 0" class="m-0"><strong>No gap this time.</strong> Your feeling matched what you could do. Keep checking, because the smoothest videos are the ones most likely to fool you.</p>
      <p v-else class="m-0"><strong>You could do more than you felt.</strong> Trying it was hard work, and hard work often feels like going slowly. It is usually a good sign.</p>
      <p v-if="answers.question.trim() && answers.place" class="m-0 mt-4 border-t border-white/10 pt-4">
        <strong>Do not lose this question:</strong> {{ answers.question.trim() }}
        <template v-if="answers.place === 'person' || answers.place === 'community'">
          The exercise in <NuxtLink to="/courses/how-to-become-your-own-teacher-learning-how-to-learn/lessons/nobody-is-coming-to-teach-you">Nobody Is Coming to Teach You</NuxtLink> turns it into a message people will answer.
        </template>
      </p>
    </InteractiveResult>
  </InteractiveShell>
</template>
