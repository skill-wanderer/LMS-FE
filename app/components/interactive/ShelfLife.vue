<script setup lang="ts">
type Tier = 'principle' | 'practice' | 'tool'

const TIERS: { value: Tier; label: string; lasts: string; color: string }[] = [
  { value: 'principle', label: 'Principle', lasts: 'decades', color: 'bg-brand-orange' },
  { value: 'practice', label: 'Practice', lasts: 'years', color: 'bg-brand-yellow' },
  { value: 'tool', label: 'Tool', lasts: 'months', color: 'bg-white/40' },
]
const TIME = [
  { value: 1, label: 'A little' },
  { value: 2, label: 'Some' },
  { value: 3, label: 'A lot' },
]
const CARDS: { text: string; tier: Tier; why: string }[] = [
  { text: 'Which button exports the monthly report', tier: 'tool', why: 'The button can move in the next version.' },
  { text: 'How to break a large problem into smaller ones', tier: 'principle', why: 'It barely moves in a lifetime.' },
  { text: 'How teams in your field organise their work', tier: 'practice', why: 'It shifts slowly enough to feel permanent, and fast enough to catch you out.' },
  { text: 'How to tell a real cause from a coincidence', tier: 'principle', why: 'It mattered long before your tools, and it will outlast them.' },
  { text: 'Where the settings are in one particular app', tier: 'tool', why: 'It is easy to learn, and the first thing to expire.' },
  { text: 'Which trade-offs your industry accepts right now', tier: 'practice', why: 'The words "right now" give it away. It changes over a career.' },
]

interface Item { id: number; text: string; tier: Tier; time: number; beneath: string }

const { answers, clear } = useExercise('shelf-life', () => ({
  sorted: CARDS.map(() => null) as (Tier | null)[],
  items: [] as Item[],
}))

const text = ref('')
const tier = ref<Tier | null>(null)
const time = ref<number | null>(null)
const canAdd = computed(() => Boolean(text.value.trim() && tier.value && time.value))

function add() {
  if (!canAdd.value) return
  answers.value.items.push({ id: Date.now(), text: text.value.trim(), tier: tier.value!, time: time.value!, beneath: '' })
  text.value = ''
  tier.value = null
  time.value = null
}

function remove(id: number) {
  answers.value.items = answers.value.items.filter(item => item.id !== id)
}

const tierOf = (value: Tier) => TIERS.find(option => option.value === value)!
const weight = (value: Tier) => answers.value.items.filter(item => item.tier === value).reduce((sum, item) => sum + item.time, 0)
const total = computed(() => answers.value.items.reduce((sum, item) => sum + item.time, 0))
</script>

<template>
  <InteractiveShell
    title="How Long Will It Last?"
    intro="Principles last decades, practices last years, and tools last months. Sort a few, then check where your own learning time is going."
    @clear="clear"
  >
    <InteractiveStep :n="1" title="Sort these six">
      <ul class="m-0 flex list-none flex-col gap-3 p-0">
        <li v-for="(card, i) in CARDS" :key="card.text" class="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="min-w-[220px] flex-1 font-medium">{{ card.text }}</span>
            <InteractiveChoices v-model="answers.sorted[i]!" :label="card.text" :options="TIERS" hide-label />
          </div>
          <p v-if="answers.sorted[i]" role="status" class="m-0 mt-3 text-[0.95rem]" :class="answers.sorted[i] === card.tier ? 'text-[#81c784]' : 'text-brand-yellow'">
            {{ answers.sorted[i] === card.tier ? 'Yes.' : `Closer to a ${card.tier}.` }} {{ card.why }}
          </p>
        </li>
      </ul>
    </InteractiveStep>

    <InteractiveStep :n="2" title="Now sort your own" hint="Add two or three things you have spent time learning lately.">
      <form class="flex flex-col gap-4" @submit.prevent="add">
        <InteractiveField v-model="text" label="Something I have been learning" placeholder="For example: a new design app" />
        <InteractiveChoices v-model="tier" label="It is mostly a" :options="TIERS" />
        <InteractiveChoices v-model="time" label="How much of my learning time it gets" :options="TIME" />
        <button type="submit" class="btn btn-outline btn-sm self-start disabled:cursor-default disabled:opacity-40" :disabled="!canAdd">Add it</button>
      </form>

      <ul v-if="answers.items.length" class="m-0 flex list-none flex-col gap-3 p-0">
        <li v-for="item in answers.items" :key="item.id" class="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <div class="flex items-start justify-between gap-4">
            <span><strong>{{ item.text }}</strong><br><span class="text-sm text-[rgba(224,224,224,0.65)]">{{ tierOf(item.tier).label }}, lasts {{ tierOf(item.tier).lasts }}</span></span>
            <button type="button" class="shrink-0 cursor-pointer border-none bg-transparent p-1 text-sm text-[rgba(224,224,224,0.6)] underline underline-offset-4 hover:text-brand-orange" :aria-label="`Remove ${item.text}`" @click="remove(item.id)">Remove</button>
          </div>
          <InteractiveField v-if="item.tier === 'tool'" v-model="item.beneath" class="mt-3" label="What principle sits underneath it?" placeholder="For example: how to guide someone's eye across a page" />
        </li>
      </ul>
    </InteractiveStep>

    <InteractiveResult v-if="total">
      <p class="m-0 mb-3 font-semibold">Where your time is going</p>
      <dl class="m-0 mb-4 flex flex-col gap-2">
        <div v-for="option in TIERS" :key="option.value" class="grid grid-cols-[130px_1fr] items-center gap-3">
          <dt class="text-sm">{{ option.label }}s, {{ option.lasts }}</dt>
          <dd class="m-0 h-3 overflow-hidden rounded bg-white/10">
            <div class="h-full rounded transition-[width] duration-500" :class="option.color" :style="{ width: `${weight(option.value) / total * 100}%` }" />
          </dd>
        </div>
      </dl>
      <p class="m-0">
        <template v-if="weight('tool') > weight('principle')">Tools are getting more of your time than principles. That is how most people do it, and it is the wrong way round. Keep the tools that today's work needs, but write down what sits underneath each one. That is the part worth keeping.</template>
        <template v-else-if="weight('principle')">Principles are getting at least as much of your time as tools. When the next tool arrives, it should cost you a week instead of a year.</template>
        <template v-else>This is all practices, which last for years but not for a lifetime. Try to name one principle they rest on.</template>
      </p>
    </InteractiveResult>
  </InteractiveShell>
</template>
