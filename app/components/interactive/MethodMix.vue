<script setup lang="ts">
import { LEARNING_METHODS, getMethod, openBlindSpots, suggestMethods, type MethodId } from '~/utils/learning-methods'

const { answers, clear } = useExercise('method-mix', () => ({
  mix: [] as MethodId[],
  lasting: null as 'yes' | 'no' | null,
}))

const mix = computed(() => answers.value.mix)
const open = computed(() => openBlindSpots(mix.value))
const suggestions = computed(() => suggestMethods(mix.value))

function toggle(id: MethodId) {
  answers.value.mix = mix.value.includes(id) ? mix.value.filter(other => other !== id) : [...mix.value, id]
}

/** The methods in the mix that make up for this one, with how they do it. */
function covers(id: MethodId) {
  const { coveredBy } = getMethod(id)
  return mix.value.filter(other => other in coveredBy).map(other => ({ id: other, label: getMethod(other).label, how: coveredBy[other] }))
}
</script>

<template>
  <InteractiveShell
    title="Build a Mix That Covers Its Own Blind Spots"
    intro="Every method has its own way of lying to you. See what yours hides, then add the methods that make up for it."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Which of these do you use now?" hint="Be honest. One or two is normal.">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="method in LEARNING_METHODS"
          :key="method.id"
          type="button"
          :aria-pressed="mix.includes(method.id)"
          class="cursor-pointer rounded-lg border px-4 py-2.5 text-[0.95rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/70"
          :class="mix.includes(method.id) ? 'border-brand-orange bg-brand-orange/15 text-white' : 'border-white/10 bg-white/[0.03] text-[rgba(224,224,224,0.8)] hover:border-brand-orange/40'"
          @click="toggle(method.id)"
        >
          {{ method.label }}
        </button>
      </div>
    </InteractiveStep>

    <InteractiveStep v-if="mix.length" :n="2" title="What your mix gives you, and what it hides">
      <ul class="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        <li
          v-for="id in mix"
          :key="id"
          class="rounded-xl border p-4"
          :class="open.includes(id) ? 'border-dashed border-brand-yellow/50 bg-brand-yellow/[0.04]' : 'border-semantic-success/40 bg-semantic-success/[0.06]'"
        >
          <p class="m-0 text-lg font-semibold">{{ getMethod(id).label }}</p>
          <p class="m-0 mt-1 text-[rgba(224,224,224,0.75)]">{{ getMethod(id).buys }}</p>
          <p class="m-0 mt-3"><strong>Blind spot:</strong> {{ getMethod(id).price }}</p>
          <p v-for="cover in covers(id)" :key="cover.id" class="m-0 mt-2 text-[#81c784]">{{ cover.label }} covers it: {{ cover.how }}.</p>
          <p v-if="open.includes(id)" class="m-0 mt-2 text-brand-yellow">Nothing in your mix covers this yet.</p>
        </li>
      </ul>
    </InteractiveStep>

    <InteractiveResult v-if="mix.length">
      <template v-if="open.length">
        <p class="m-0 mb-3">
          <strong>{{ mix.length - open.length }} of {{ mix.length }} blind spots covered.</strong>
          Add whichever of these you would enjoy most:
        </p>
        <div class="flex flex-wrap gap-2">
          <button v-for="id in suggestions" :key="id" type="button" class="btn btn-outline btn-sm" @click="toggle(id)">Add {{ getMethod(id).label.toLowerCase() }}</button>
        </div>
      </template>
      <template v-else>
        <p class="m-0 mb-4"><strong>Every blind spot is covered.</strong> One question is left, and over the years it matters most.</p>
        <InteractiveChoices
          v-model="answers.lasting"
          label="Could you stand learning this way for years?"
          :options="[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'Not all of it' }]"
        />
        <p v-if="answers.lasting === 'yes'" class="m-0 mt-4">Then this is your mix. Use it on the next thing you learn, and change it when it stops working.</p>
        <p v-if="answers.lasting === 'no'" class="m-0 mt-4">Take out the one you dread and cover its place with something else. A mediocre method you will actually use beats an optimal one you will abandon in three weeks.</p>
      </template>
    </InteractiveResult>
  </InteractiveShell>
</template>
