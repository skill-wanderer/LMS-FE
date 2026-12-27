export type Session = 'read' | 'recall'

/** What the page about books says. */
export const PRICES = [
  { id: 'show', text: 'It cannot show you', more: 'A picture is a frozen moment.' },
  { id: 'work', text: 'It is hard work', more: 'It does not move unless you do.' },
  { id: 'known', text: 'It feels like you know it', more: 'Familiar is not the same as known.' },
  { id: 'frozen', text: 'It is frozen in time', more: 'Once printed, it never changes.' },
  { id: 'worth', text: 'Not every one is worth its pages', more: 'Choose before you commit.' },
]

/** These are about video, from the lesson before. They only sound familiar. */
export const DECOYS = [
  { id: 'speed', text: 'It plays at one speed for everyone' },
  { id: 'lean', text: 'It lets you sit back' },
  { id: 'crew', text: 'It needs a camera crew' },
]

/** Compares what somebody remembers with the page. */
export function check(remembered: string[]) {
  return {
    right: remembered.filter(id => PRICES.some(price => price.id === id)),
    wrong: remembered.filter(id => DECOYS.some(decoy => decoy.id === id)),
    missing: PRICES.map(price => price.id).filter(id => !remembered.includes(id)),
  }
}

/**
 * How full the head is, from 0 to 1. The levels are the shares of a passage that people remembered in experiment 2 of
 * Roediger and Karpicke, "Test-Enhanced Learning" (2006), after 5 minutes and after a week: 83% and 40% with four times
 * reading, 78% and 56% with one recall, 71% and 61% with three. Two recalls were not measured: those levels lie in between.
 */
const AFTER_READING = 0.45
const READ_AGAIN = 0.127
const RECALL = 0.087
const WEEK_LATER = [0.4, 0.56, 0.59, 0.61]

export function levelToday(sessions: (Session | null)[]): number {
  return sessions.reduce((level, session, i) => level + (!session ? 0 : i === 0 ? AFTER_READING : session === 'read' ? READ_AGAIN : RECALL), 0)
}

export function levelNextWeek(sessions: (Session | null)[]): number {
  return WEEK_LATER[sessions.filter(session => session === 'recall').length]!
}
