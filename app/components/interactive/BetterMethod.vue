<script setup lang="ts">
import { LEARNING_METHODS, getMethod, planMethods, type KnowledgeHome, type KnowledgeNeed, type LearningStage, type MethodId } from '~/utils/learning-methods'

const METHODS = LEARNING_METHODS.map(({ id, label }) => ({ value: id, label }))
const HOMES: { value: KnowledgeHome; label: string }[] = [
  { value: 'books', label: 'In books' },
  { value: 'screens', label: 'On screens' },
  { value: 'people', label: 'In people' },
  { value: 'world', label: 'Out in the world' },
]
const NEEDS: { value: KnowledgeNeed; label: string }[] = [
  { value: 'know', label: 'To know about it' },
  { value: 'do', label: 'To be able to do it' },
  { value: 'judge', label: 'To judge when to do it' },
]
const STAGES: { value: LearningStage; label: string }[] = [
  { value: 'start', label: 'Just starting' },
  { value: 'later', label: 'I know my way around' },
]

const { answers, clear } = useExercise('better-method', () => ({
  usual: null as MethodId | null,
  topic: '',
  home: null as KnowledgeHome | null,
  need: null as KnowledgeNeed | null,
  stage: null as LearningStage | null,
}))

const plan = computed(() => {
  const { usual, home, need, stage } = answers.value
  return usual && home && need && stage ? planMethods(home, need, stage) : null
})
const place = computed(() => plan.value?.findIndex(step => step.method === answers.value.usual) ?? -1)
const usualLabel = computed(() => answers.value.usual ? getMethod(answers.value.usual).label : '')
</script>

<template>
  <InteractiveShell
    title="Better for What?"
    intro="Start with the method you swear by. Then see whether the thing you are learning agrees with you."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="A friend asks how to learn something new. What do you tell them?" hint="Do not think too hard about it. That is your default.">
      <InteractiveChoices v-model="answers.usual" label="My default method" :options="METHODS" hide-label />
    </InteractiveStep>

    <InteractiveStep :n="2" title="Now pick one real thing">
      <InteractiveField v-model="answers.topic" label="Something I am learning, or want to learn" placeholder="For example: negotiating with suppliers" />
      <InteractiveChoices v-model="answers.home" label="Where does the knowledge for this actually live?" :options="HOMES" />
      <InteractiveChoices v-model="answers.need" label="What do I need from it?" :options="NEEDS" />
      <InteractiveChoices v-model="answers.stage" label="How far along am I?" :options="STAGES" />
    </InteractiveStep>

    <InteractiveResult v-if="plan">
      <p class="m-0 mb-3 text-lg font-semibold">A better way to learn {{ answers.topic.trim() || 'this' }}</p>
      <ol class="m-0 flex list-decimal flex-col gap-2 pl-5">
        <li v-for="step in plan" :key="step.method"><strong>{{ getMethod(step.method).label }}.</strong> {{ step.why }}</li>
      </ol>
      <p class="m-0 mt-4 border-t border-white/10 pt-4">
        <template v-if="place === 0"><strong>Your default fits this one.</strong> Ask again when the subject changes, or when you are further along.</template>
        <template v-else-if="place > 0"><strong>Your default belongs here, but not first.</strong> {{ usualLabel }} will do more for you once you have done the step before it.</template>
        <template v-else><strong>Your default is not the better method here.</strong> {{ usualLabel }} may simply be the one that worked last time. If you still enjoy it, keep it alongside these.</template>
      </p>
    </InteractiveResult>
  </InteractiveShell>
</template>
