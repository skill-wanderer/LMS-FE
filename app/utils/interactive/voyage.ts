export interface Position {
  x: number
  y: number
}

/**
 * The wind on each leg, as a share of the distance sailed. The third one is the storm.
 * Together they push down and to the right, so that a course set in port and never corrected misses.
 */
export const WINDS: Position[] = [
  { x: 0.3, y: 0.4 },
  { x: 0.22, y: 0.24 },
  { x: -0.4, y: 0.42 },
  { x: 0.3, y: 0.3 },
  { x: 0.05, y: -0.2 },
  { x: 0.25, y: 0.36 },
]
export const STORM = 2

/** Port, the island with the lighthouse, and how near is near enough, on the wide and on the tall chart. */
export const CHARTS = {
  wide: { height: 400, start: { x: 96, y: 316 }, light: { x: 660, y: 96 }, near: 54 },
  tall: { height: 440, start: { x: 84, y: 374 }, light: { x: 262, y: 92 }, near: 38 },
}

/** How far one leg goes with a number of crates in the hold that you no longer need. */
export function legLength({ start, light }: { start: Position, light: Position }, weight: number): number {
  return Math.hypot(light.x - start.x, light.y - start.y) * (0.27 - weight * 0.045)
}

export function windOn(leg: number): Position {
  return WINDS[leg % WINDS.length]!
}

/** Where the ship is after part of a leg. The wind pushes harder the longer you hold on. */
export function sailLeg(from: Position, heading: number, distance: number, leg: number, part = 1): Position {
  const wind = windOn(leg)
  return {
    x: from.x + distance * (Math.cos(heading) * part + wind.x * part ** 2),
    y: from.y + distance * (Math.sin(heading) * part + wind.y * part ** 2),
  }
}

/** The wind turns the bow as well, so a heading does not keep itself. Turns it part of the way to where the ship is really going. */
export function driftedHeading(heading: number, leg: number, part = 1): number {
  const wind = windOn(leg)
  const course = Math.atan2(Math.sin(heading) + 2 * wind.y, Math.cos(heading) + 2 * wind.x)
  return heading + turnBetween(heading, course) * Math.PI / 180 * 0.4 * part ** 2
}

/** The same legs in the same wind, on the heading that was chosen in port and never corrected. */
export function plannedRoute(from: Position, heading: number, distances: number[], steps = 12): Position[] {
  const route = [from]
  distances.forEach((distance, leg) => {
    const start = route.at(-1)!
    for (let i = 1; i <= steps; i++) route.push(sailLeg(start, heading, distance, leg, i / steps))
  })
  return route
}

/** Turn from one direction to another, in degrees from -180 to 180. */
export function turnBetween(from: number, to: number): number {
  const turn = (to - from) * 180 / Math.PI
  return ((turn + 180) % 360 + 360) % 360 - 180
}
