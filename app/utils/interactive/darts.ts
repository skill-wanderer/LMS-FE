/** Radius of a real dartboard, in centimetres. */
export const BOARD_CM = 22.5
/** Nothing further off than this is told apart. */
export const FAR_CM = 30
const BULL_CM = 2

/** A place on the wall, in centimetres from the middle of the board. Down is positive. */
export interface Hit {
  x: number
  y: number
}

/**
 * Where a dart lands. It flies against the pull: pull it down by `need` and it hits the middle,
 * further down and it lands too high, to the left and it lands on the right.
 */
export function landing(pull: Hit, need: number, power: number): Hit {
  return { x: -pull.x * power, y: (need - pull.y) * power }
}

export function distance(hit: Hit): number {
  return Math.hypot(hit.x, hit.y)
}

/** Which way a dart missed, in words. */
export function missed(hit: Hit): string {
  if (distance(hit) <= BULL_CM) return 'bullseye'
  const ways: string[] = []
  if (Math.abs(hit.y) > BULL_CM * 0.7) ways.push(hit.y > 0 ? 'too low' : 'too high')
  if (Math.abs(hit.x) > BULL_CM * 0.7) ways.push(hit.x > 0 ? 'too far right' : 'too far left')
  return ways.join(' and ')
}

export function average(hits: Hit[]): number {
  return hits.reduce((sum, hit) => sum + distance(hit), 0) / hits.length
}
