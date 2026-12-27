import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createJiti } from 'jiti'

const jiti = createJiti(import.meta.url)
const scene = name => jiti.import(`../app/utils/interactive/${name}.ts`)
const { LAMPS, darkSides } = await scene('lamps')
const { FIELDS, arrives, travel } = await scene('fields')
const { CHARTS, driftedHeading, legLength, plannedRoute, sailLeg, turnBetween } = await scene('voyage')
const { average, distance, landing, missed } = await scene('darts')
const { DECOYS, PRICES, check, levelNextWeek, levelToday } = await scene('recall')

const ways = LAMPS.map(lamp => lamp.id)
const mixes = size => size === 0 ? [[]] : mixes(size - 1).flatMap(mix => ways.filter(way => !mix.includes(way)).map(way => [...mix, way]))

test('no way of learning lights a subject alone, and nobody needs one they do not like', () => {
  assert.deepEqual(darkSides([]).length, 6)
  for (const way of ways) assert.ok(darkSides([way]).length >= 3, way)
  for (const mix of mixes(2)) assert.ok(darkSides(mix).length, mix.join())

  const complete = mixes(4).filter(mix => !darkSides(mix).length)
  for (const way of ways) {
    assert.ok(complete.some(mix => mix.includes(way)), `${way} can be part of a mix of four`)
    assert.ok(complete.some(mix => !mix.includes(way)), `there is a mix of four without ${way}`)
  }
})

test('every field can be reached, and no way of learning reaches all three', () => {
  for (const field of FIELDS) {
    assert.deepEqual(Object.keys(field.ways).sort(), [...ways].sort())
    assert.ok(ways.some(way => arrives(field, way)), field.name)
  }
  for (const way of ways) assert.ok(FIELDS.some(field => !arrives(field, way)), way)
})

test('a learner starts at the start, stays on the track, and only a good fit gets to the end', () => {
  for (const field of FIELDS) {
    for (const way of ways) {
      const label = `${way} in ${field.name}`
      const trip = Array.from({ length: 101 }, (_, i) => travel(field, way, i / 100))
      assert.equal(trip[0], 0, label)
      assert.ok(trip.every(at => at >= 0 && at <= 1), label)
      if (arrives(field, way)) assert.ok(Math.abs(trip.at(-1) - 1) < 1e-9, label)
      else assert.ok(Math.max(...trip) < 0.8, label)
    }
  }
})

/** Sails to the light, aiming straight at it before every leg, and returns the legs and the first heading. */
function voyage(chart, weight) {
  let ship = chart.start
  let first
  const legs = []
  while (legs.length < 12) {
    const heading = Math.atan2(chart.light.y - ship.y, chart.light.x - ship.x)
    first ??= heading
    const from = ship
    const leg = legs.push(legLength(chart, weight)) - 1
    for (let part = 0; part <= 1; part += 0.02) {
      ship = sailLeg(from, heading, legs[leg], leg, part)
      if (Math.hypot(ship.x - chart.light.x, ship.y - chart.light.y) < chart.near) return { legs, first }
    }
  }
}

test('a ship that takes bearings arrives, and the plan made in port does not', () => {
  for (const [name, chart] of Object.entries(CHARTS)) {
    const light = voyage(chart, 0)
    const loaded = voyage(chart, 3)
    assert.ok(light && loaded, name)
    assert.ok(light.legs.length < loaded.legs.length, `${name}: cargo makes the ship slower`)
    for (const { legs, first } of [light, loaded]) {
      const end = plannedRoute(chart.start, first, legs).at(-1)
      assert.ok(Math.hypot(end.x - chart.light.x, end.y - chart.light.y) > chart.near, name)
    }
  }
  assert.equal(turnBetween(0, Math.PI / 2), 90)
  assert.equal(Math.round(turnBetween(3, -3)), 16)
})

test('the first bearing finds something to correct', () => {
  for (const [name, chart] of Object.entries(CHARTS)) {
    const courseFrom = ship => Math.atan2(chart.light.y - ship.y, chart.light.x - ship.x)
    const heading = courseFrom(chart.start)
    const ship = sailLeg(chart.start, heading, legLength(chart, 3), 0)
    assert.ok(Math.abs(turnBetween(driftedHeading(heading, 0), courseFrom(ship))) > 12, name)
  }
})

test('a dart flies against the pull', () => {
  const at = (x, y) => landing({ x, y }, 68, 0.5)
  assert.equal(missed(at(0, 68)), 'bullseye')
  assert.equal(missed(at(0, 40)), 'too low')
  assert.equal(missed(at(0, 90)), 'too high')
  assert.equal(missed(at(20, 68)), 'too far left')
  assert.equal(missed(at(-20, 40)), 'too low and too far right')
  assert.equal(distance(at(0, 48)), 10)
  assert.equal(average([at(0, 48), at(0, 68)]), 5)
})

test('the book tells what was remembered, what was invented, and what is missing', () => {
  const ids = PRICES.map(price => price.id)
  assert.deepEqual(check(ids), { right: ids, wrong: [], missing: [] })
  assert.deepEqual(check([DECOYS[0].id, ids[2]]), { right: [ids[2]], wrong: [DECOYS[0].id], missing: ids.filter((_, i) => i !== 2) })
})

test('rereading holds more today, recalling holds more next week', () => {
  const plan = recalls => ['read', ...Array.from({ length: 3 }, (_, i) => (i < recalls ? 'recall' : 'read'))]
  const percent = level => Math.round(level * 100)
  // The measured levels of Roediger and Karpicke (2006), experiment 2.
  assert.deepEqual([0, 1, 3].map(n => percent(levelToday(plan(n)))), [83, 79, 71])
  assert.deepEqual([0, 1, 3].map(n => percent(levelNextWeek(plan(n)))), [40, 56, 61])
  for (let n = 1; n <= 3; n++) {
    assert.ok(levelToday(plan(n)) < levelToday(plan(n - 1)))
    assert.ok(levelNextWeek(plan(n)) > levelNextWeek(plan(n - 1)))
  }
  assert.equal(levelToday(['read', null, null, null]), 0.45)
})
