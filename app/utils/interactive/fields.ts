import type { LampId } from './lamps'

export type FieldId = 'marketing' | 'tech' | 'business'
export type VehicleId = 'bike' | 'boat' | 'rope' | 'feet'

/** What each way of learning turns into. A vehicle is only good on the ground it was made for. */
export const VEHICLES: Record<LampId, VehicleId> = {
  reading: 'bike',
  listening: 'bike',
  watching: 'boat',
  building: 'boat',
  discussing: 'rope',
  teaching: 'feet',
  trial: 'feet',
}

export interface Field {
  id: FieldId
  name: string
  question: string
  ground: 'road' | 'sea' | 'rock'
  /** Where its knowledge lives. Finishes the sentence "In Marketing, ...". */
  lives: string
  /** How far each way of learning gets you here, from 0 to 1, and why. */
  ways: Record<LampId, { fit: number, why: string }>
}

const TOO_EARLY = 'You have to know something first.'

/** The three fields of the lesson, for somebody at the start of them. */
export const FIELDS: Field[] = [
  {
    id: 'marketing',
    name: 'Marketing',
    question: 'How do people decide?',
    ground: 'road',
    lives: 'the lasting part is written down, and the people who do the work talk about what is new.',
    ways: {
      reading: { fit: 1, why: 'Decades of other people\'s experiments, in a few evenings.' },
      listening: { fit: 0.9, why: 'People who do the work tell you what they are seeing right now.' },
      discussing: { fit: 0.65, why: 'Good for this quarter. The lasting part is already written down.' },
      watching: { fit: 0.5, why: 'Mostly somebody talking. The page goes faster and deeper.' },
      teaching: { fit: 0.4, why: TOO_EARLY },
      building: { fit: 0.3, why: 'A real campaign costs money and weeks, and the result is noisy.' },
      trial: { fit: 0.3, why: 'Slow, expensive, and you cannot tell what worked.' },
    },
  },
  {
    id: 'tech',
    name: 'Tech',
    question: 'How do I build a web page?',
    ground: 'sea',
    lives: 'it lives on a screen, where you can try everything yourself for nothing.',
    ways: {
      building: { fit: 1, why: 'It works or it does not, within minutes, for nothing.' },
      trial: { fit: 0.9, why: 'Break it, undo it, try again. It costs nothing here.' },
      watching: { fit: 0.85, why: 'You see what to type, where to click, and what should happen.' },
      discussing: { fit: 0.5, why: 'Useful once you can show them where it broke.' },
      reading: { fit: 0.4, why: 'The page prints the code. It cannot show you the moment it runs.' },
      teaching: { fit: 0.35, why: TOO_EARLY },
      listening: { fit: 0.15, why: 'Nobody learns where to click from a podcast.' },
    },
  },
  {
    id: 'business',
    name: 'Business',
    question: 'What will this customer pay?',
    ground: 'rock',
    lives: 'it lives in people and in the market itself, because nobody has written this one down.',
    ways: {
      discussing: { fit: 1, why: 'Ten minutes with somebody two steps ahead can save you a year.' },
      trial: { fit: 0.9, why: 'Slow, and it sticks like nothing else. The market answers you.' },
      building: { fit: 0.55, why: 'Building it is not selling it. The customer still has to say yes.' },
      listening: { fit: 0.35, why: 'Good stories. None of them is about your customer.' },
      reading: { fit: 0.3, why: 'Written by survivors, about their own markets, in the past.' },
      watching: { fit: 0.3, why: 'Nobody has filmed your market.' },
      teaching: { fit: 0.25, why: TOO_EARLY },
    },
  },
]

/** Whether this way of learning is good enough here to get you there. */
export function arrives(field: Field, way: LampId): boolean {
  return field.ways[way].fit >= 0.8
}

/**
 * How far along the track the learner is after a part of the trip, both from 0 to 1.
 * The better the fit, the sooner they are there. A poor fit stops on the way, and wheels and keels roll back down a rock.
 */
export function travel(field: Field, way: LampId, part: number): number {
  const { fit } = field.ways[way]
  const there = arrives(field, way)
  const pace = there ? Math.min(1, part / (1.55 - fit)) : 1 - (1 - part) ** 2
  const reach = there ? 1 : fit
  // Trial and error: two steps forward, one step back.
  if (way === 'trial') return Math.max(0, reach * (pace + 0.09 * Math.sin(pace * Math.PI * 6)))
  if (!there && field.ground === 'rock' && ['bike', 'boat'].includes(VEHICLES[way])) {
    const up = Math.min(1, part / 0.6)
    const back = Math.max(0, (part - 0.6) / 0.4)
    return reach * ((1 - (1 - up) ** 2) - 0.8 * back ** 2)
  }
  return reach * pace
}
