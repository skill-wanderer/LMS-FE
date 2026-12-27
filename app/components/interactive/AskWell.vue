<script setup lang="ts">
import { checkQuestion, composeQuestion } from '~/utils/ask-well'

const { answers, clear } = useExercise('ask-well', () => ({
  name: '',
  why: '',
  goal: '',
  tried: '',
  expected: '',
  got: '',
  ruledOut: '',
  question: '',
}))

const message = computed(() => composeQuestion(answers.value))
const checks = computed(() => checkQuestion(answers.value))
const allGood = computed(() => checks.value.every(check => check.ok))
</script>

<template>
  <InteractiveShell
    title="Ask So That People Answer"
    intro="Take something you are stuck on right now. Finish the sentences, and they become a message you can send."
    @clear="clear"
  >
    <div class="grid gap-8 lg:grid-cols-2">
      <div class="flex flex-col gap-4">
        <InteractiveField v-model="answers.name" label="Who are you asking?" placeholder="Their name" />
        <InteractiveField v-model="answers.why" label="I am asking you because" placeholder="you wrote the guide I have been following" />
        <InteractiveField v-model="answers.goal" label="I am trying to" placeholder="add a contact form to my website" />
        <InteractiveField v-model="answers.tried" label="So far I have tried" placeholder="the example from the guide, copied exactly" :rows="2" />
        <InteractiveField v-model="answers.expected" label="I expected" placeholder="to get an email when I pressed Send" />
        <InteractiveField v-model="answers.got" label="What happened was" placeholder="the page reloaded and no email came" />
        <InteractiveField v-model="answers.ruledOut" label="I have already ruled out" placeholder="a wrong email address and my spam folder" />
        <InteractiveField v-model="answers.question" label="My question is" placeholder="Does the form need its own mail service?" :rows="2" />
      </div>

      <div class="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        <div class="rounded-xl border border-white/10 bg-black/20 p-5">
          <p class="m-0 mb-3 font-semibold">Your message</p>
          <p class="m-0 whitespace-pre-wrap break-words leading-relaxed text-[rgba(224,224,224,0.85)]">{{ message }}</p>
        </div>
        <InteractiveCopy :text="message" label="Copy the message" :disabled="!answers.question.trim()" />

        <ul class="m-0 flex list-none flex-col gap-2 p-0">
          <li v-for="check in checks" :key="check.label" class="flex gap-2.5">
            <Icon :name="check.ok ? 'mdi:check-circle' : 'mdi:circle-outline'" class="mt-1 shrink-0" :class="check.ok ? 'text-semantic-success' : 'text-white/40'" />
            <span>
              <span class="sr-only">{{ check.ok ? 'Done:' : 'Not yet:' }}</span>
              {{ check.label }}
              <span v-if="!check.ok" class="block text-sm text-[rgba(224,224,224,0.65)]">{{ check.tip }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <InteractiveResult v-if="allGood">
      <p class="m-0"><strong>This is easy to answer.</strong> When a reply comes, act on it, then go back and tell them how it turned out. That is what turns one answer into the next one.</p>
    </InteractiveResult>
  </InteractiveShell>
</template>
