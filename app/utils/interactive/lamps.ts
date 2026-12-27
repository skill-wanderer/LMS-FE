export type SideId = 'map' | 'how' | 'proof' | 'why' | 'doubt' | 'gaps'
export type LampId = 'reading' | 'watching' | 'listening' | 'building' | 'discussing' | 'teaching' | 'trial'

/** The sides of a subject, in the order they are drawn. */
export const SIDES: { id: SideId, name: string }[] = [
  { id: 'map', name: 'Map' },
  { id: 'how', name: 'How' },
  { id: 'proof', name: 'Proof' },
  { id: 'why', name: 'Why' },
  { id: 'doubt', name: 'Doubt' },
  { id: 'gaps', name: 'Gaps' },
]

/** What each way of learning shows you, and how it misleads you, from the lesson on combining them. */
export const LAMPS: { id: LampId, name: string, icon: string, lights: SideId[], say: string }[] = [
  { id: 'reading', name: 'Reading', icon: 'mdi:book-open-variant', lights: ['map', 'why'], say: 'Reading lights the map and the reasons. Its lie: you recognise the page, so you think you know it.' },
  { id: 'watching', name: 'Watching', icon: 'mdi:television-play', lights: ['map', 'how'], say: 'Watching lights the map and the steps. Its lie: a confident voice feels like understanding.' },
  { id: 'listening', name: 'Listening', icon: 'mdi:headphones', lights: ['map'], say: 'Listening lights the map while you walk. Its price: it stays shallow, because you cannot skim or go back easily.' },
  { id: 'building', name: 'Building', icon: 'mdi:hammer', lights: ['how', 'proof'], say: 'Building lights the steps and the proof. Its blind spot: where you got lucky, you do not know why it worked.' },
  { id: 'discussing', name: 'Discussing', icon: 'mdi:forum', lights: ['why', 'doubt'], say: 'Discussing lights the reasons and your bad assumptions. Its lie: the loudest voice sounds like the correct one.' },
  { id: 'teaching', name: 'Teaching', icon: 'mdi:human-male-board', lights: ['why', 'gaps'], say: 'Teaching lights the reasons and every gap you skipped. Its price: you have to know something first.' },
  { id: 'trial', name: 'Trial and error', icon: 'mdi:flask', lights: ['proof', 'doubt', 'gaps'], say: 'Trial and error lights the proof, your bad assumptions, and the gaps you fall into. Its price: it costs you weekends.' },
]

/** The sides that none of these lamps reach. */
export function darkSides(lamps: LampId[]): SideId[] {
  const lit = new Set(LAMPS.filter(lamp => lamps.includes(lamp.id)).flatMap(lamp => lamp.lights))
  return SIDES.map(side => side.id).filter(id => !lit.has(id))
}
