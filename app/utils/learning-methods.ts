export type MethodId = 'reading' | 'watching' | 'listening' | 'building' | 'discussing' | 'teaching' | 'trial'

export interface LearningMethod {
  id: MethodId
  label: string
  /** What the method is good for. */
  buys: string
  /** How it misleads you, or what it leaves out. */
  price: string
  /** Methods that make up for that price, and how. */
  coveredBy: Partial<Record<MethodId, string>>
}

/** The seven ways to learn from Module 1, with the trade-offs given there. */
export const LEARNING_METHODS: LearningMethod[] = [
  {
    id: 'reading',
    label: 'Reading',
    buys: 'Dense and fast. You get the map and the vocabulary.',
    price: 'You recognise the page and think you know it.',
    coveredBy: {
      building: 'you have to use what you read, not just recognise it',
      teaching: 'you cannot explain a sentence you only recognised',
      trial: 'real use shows which parts never went in',
    },
  },
  {
    id: 'watching',
    label: 'Watching',
    buys: 'You see exactly how something is done.',
    price: 'Motion and a confident voice feel like understanding.',
    coveredBy: {
      building: 'your own hands do it, with the video closed',
      teaching: 'you have to explain it without the confident voice',
      trial: 'you find out whether you can do it at all',
    },
  },
  {
    id: 'listening',
    label: 'Listening',
    buys: 'It fits into commutes, chores, and walks.',
    price: 'It stays shallow. You cannot skim or go back easily.',
    coveredBy: {
      reading: 'you can slow down, go back, and get the depth',
      watching: 'you see the thing you only heard described',
    },
  },
  {
    id: 'building',
    label: 'Building',
    buys: 'It either works or it does not.',
    price: 'Where you got lucky, you do not know why it worked.',
    coveredBy: {
      reading: 'you can look up why it worked',
      discussing: 'somebody asks why you did it that way',
      teaching: 'explaining it shows you the parts you guessed',
    },
  },
  {
    id: 'discussing',
    label: 'Discussing',
    buys: 'Someone who does not share your assumptions finds the bad one.',
    price: 'The loudest voice is not always the most correct one.',
    coveredBy: {
      reading: 'you can check the claim against other sources',
      building: 'you can test the claim yourself',
      trial: 'the real world settles the argument',
    },
  },
  {
    id: 'teaching',
    label: 'Teaching others',
    buys: 'It exposes every hole you have.',
    price: 'You have to know something first.',
    coveredBy: {
      reading: 'you have something to explain',
      watching: 'you have something to explain',
      listening: 'you have something to explain',
    },
  },
  {
    id: 'trial',
    label: 'Trial and error',
    buys: 'Almost impossible to forget.',
    price: 'It costs you weekends.',
    coveredBy: {
      reading: 'other people have written down their mistakes',
      watching: 'you see the small steps before you try them',
      discussing: 'somebody two steps ahead has already paid for that mistake',
    },
  },
]

export function getMethod(id: MethodId): LearningMethod {
  return LEARNING_METHODS.find(method => method.id === id)!
}

/** Methods in the mix whose price no other method in the mix makes up for. */
export function openBlindSpots(mix: MethodId[]): MethodId[] {
  return mix.filter(id => !mix.some(other => other in getMethod(id).coveredBy))
}

/** Up to three methods to add, best first: those that leave the fewest blind spots open. */
export function suggestMethods(mix: MethodId[]): MethodId[] {
  const open = openBlindSpots(mix)
  return LEARNING_METHODS
    .map(method => method.id)
    .filter(id => !mix.includes(id) && open.some(spot => id in getMethod(spot).coveredBy))
    .map(id => ({ id, left: openBlindSpots([...mix, id]).length }))
    .sort((a, b) => a.left - b.left)
    .slice(0, 3)
    .map(({ id }) => id)
}

export type KnowledgeHome = 'books' | 'screens' | 'people' | 'world'
export type KnowledgeNeed = 'know' | 'do' | 'judge'
export type LearningStage = 'start' | 'later'

export interface PlanStep {
  method: MethodId
  why: string
}

/** Which methods suit a subject, in order, by the rules of the lesson that opens Module 2. */
export function planMethods(home: KnowledgeHome, need: KnowledgeNeed, stage: LearningStage): PlanStep[] {
  const steps: PlanStep[] = []
  const add = (method: MethodId, why: string) => {
    if (!steps.some(step => step.method === method)) steps.push({ method, why })
  }

  const source: PlanStep = {
    books: { method: 'reading' as const, why: 'The best thinking on this has been written down.' },
    screens: { method: 'watching' as const, why: 'You can see what to do, and what should appear when it works.' },
    people: { method: 'discussing' as const, why: 'This knowledge lives in people, so ask someone who does the work.' },
    world: { method: 'trial' as const, why: 'Much of this is not written down anywhere. You find out by trying.' },
  }[home]
  const practice: PlanStep = home === 'books' || home === 'screens'
    ? { method: 'building', why: 'Knowing how only becomes yours when you do it yourself.' }
    : { method: 'trial', why: 'Knowing how comes from trying, getting it wrong, and adjusting.' }

  if (stage === 'start') {
    if (home === 'screens') add('watching', 'It shows you what the work looks like and gives you the vocabulary.')
    else add('reading', 'It gives you the map and the vocabulary, so your questions can be specific.')
  }

  if (need === 'know') {
    add(source.method, source.why)
    add('teaching', 'Explaining it shows whether you know it or only recognise it.')
  }
  else if (need === 'do') {
    add(practice.method, practice.why)
    add(source.method, source.why)
    if (home === 'world') add('discussing', 'Somebody two steps ahead can save you a year of mistakes.')
  }
  else {
    add('trial', 'Judgement comes from making the calls yourself and living with the result.')
    add('discussing', 'You can borrow the judgement of someone who has already made those calls.')
    if (stage === 'later') add(source.method, source.why)
  }
  return steps
}
