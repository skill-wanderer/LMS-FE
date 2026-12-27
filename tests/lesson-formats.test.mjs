import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { createJiti } from 'jiti'

const root = new URL('../app/', import.meta.url)
const jiti = createJiti(import.meta.url, { alias: { '~': fileURLToPath(new URL('../app', import.meta.url)) } })
const { addFormatTabs } = await jiti.import('../app/utils/lesson-formats.ts')
const { LEARNING_METHODS, openBlindSpots, planMethods, suggestMethods } = await jiti.import('../app/utils/learning-methods.ts')
const { checkQuestion, composeQuestion } = await jiti.import('../app/utils/ask-well.ts')
const { default: course } = await jiti.import('../app/data/courses/how-to-become-your-own-teacher-learning-how-to-learn/index.ts')
const { getPublicCourses } = await jiti.import('../server/utils/course-publication.ts')

const lessons = course.modules.flatMap(module => module.lessons).filter(lesson => lesson.content)
const formatsIn = html => [...html.matchAll(/class="format-tab[^"]*" data-format="([^"]+)"/g)].map(match => match[1])
const comic = { title: 'Comic', baseUrl: 'https://example.com/comic', pages: ['Page one'] }

test('a comic or interactive field adds its tab at the end of the row, and nothing else changes', () => {
  const { content } = lessons[0]
  assert.equal(addFormatTabs(content, {}), content)
  assert.deepEqual(formatsIn(addFormatTabs(content, { comic })), [...formatsIn(content), 'comic'])

  const both = addFormatTabs(content, { comic, interactive: 'teacher-jobs' })
  assert.deepEqual(formatsIn(both), [...formatsIn(content), 'comic', 'interactive'])
  const withoutNew = both.replace(/\n {2}<button class="format-tab" data-format="(comic|interactive)".*<\/button>/g, '')
  assert.equal(withoutNew.replaceAll('\r', ''), content.replaceAll('\r', ''))

  // Lessons without format tabs are left alone.
  assert.equal(addFormatTabs('<p>Text</p>', { comic }), '<p>Text</p>')
})

test('every exercise belongs to one lesson, and has a tab and a component', () => {
  const panels = readFileSync(new URL('components/LessonFormatPanels.vue', root), 'utf8')
  const withExercise = lessons.filter(lesson => lesson.interactive)
  assert.equal(new Set(withExercise.map(lesson => lesson.interactive)).size, withExercise.length)
  for (const lesson of withExercise) {
    assert.equal(formatsIn(addFormatTabs(lesson.content, lesson)).at(-1), 'interactive', lesson.slug)
    const file = panels.match(new RegExp(`'${lesson.interactive}': .*import\\('\\./(.+?)'\\)`))?.[1]
    assert.ok(file && existsSync(new URL(`components/${file}`, root)), lesson.slug)
  }
})

test('the course catalogue does not carry comics or exercises', () => {
  const [outline] = getPublicCourses([{ ...course, modules: [{ ...course.modules[0], lessons: [{ ...lessons[0], comic }] }] }])
  const lesson = outline.modules[0].lessons[0]
  for (const key of ['comic', 'interactive', 'content']) assert.equal(key in lesson, false, key)
})

test('a blind spot closes only when another method in the mix covers it', () => {
  assert.deepEqual(openBlindSpots([]), [])
  assert.deepEqual(openBlindSpots(['reading']), ['reading'])
  assert.deepEqual(openBlindSpots(['reading', 'listening']), ['reading'])
  assert.deepEqual(openBlindSpots(['reading', 'building']), [])
})

test('following the suggestions always ends in a mix with no open blind spots', () => {
  const ids = LEARNING_METHODS.map(method => method.id)
  for (let bits = 1; bits < 2 ** ids.length; bits++) {
    let mix = ids.filter((_, i) => bits & (1 << i))
    for (let round = 0; openBlindSpots(mix).length; round++) {
      const suggestions = suggestMethods(mix)
      assert.ok(suggestions.length && round < ids.length, mix.join())
      assert.ok(suggestions.every(id => !mix.includes(id)))
      mix = [...mix, suggestions[0]]
    }
  }
})

test('every answer to "better for what?" gives a plan that follows the lesson', () => {
  const first = (...answers) => planMethods(...answers)[0].method
  for (const home of ['books', 'screens', 'people', 'world']) {
    for (const need of ['know', 'do', 'judge']) {
      for (const stage of ['start', 'later']) {
        const methods = planMethods(home, need, stage).map(step => step.method)
        const label = `${home} ${need} ${stage}`
        assert.ok(methods.length >= 2 && methods.length <= 4, label)
        assert.equal(new Set(methods).size, methods.length, label)
        // Skills only come from doing, and judgement from experience.
        if (need === 'do') assert.ok(methods.includes('building') || methods.includes('trial'), label)
        if (need === 'judge') assert.ok(methods.includes('trial') && methods.includes('discussing'), label)
      }
      // Beginners get the map first.
      assert.equal(first(home, need, 'start'), home === 'screens' ? 'watching' : 'reading')
    }
  }
  assert.equal(first('screens', 'do', 'later'), 'building')
  assert.equal(first('people', 'know', 'later'), 'discussing')
})

test('the asking exercise builds a message and checks it against the advice', () => {
  const empty = { name: '', why: '', goal: '', tried: '', expected: '', got: '', ruledOut: '', question: '' }
  const good = {
    name: 'An', why: 'you wrote the guide.', goal: 'add a contact form', tried: 'the example', expected: 'an email',
    got: 'nothing came', ruledOut: 'my spam folder', question: 'Does it need a mail service?',
  }
  const okay = parts => checkQuestion(parts).map(check => check.ok)

  assert.deepEqual(okay(empty), [false, false, false, false])
  assert.ok(!composeQuestion(empty).includes('trying to'))
  assert.deepEqual(okay(good), [true, true, true, true])
  assert.match(composeQuestion(good), /^Hi An,\n\nI am asking you because you wrote the guide\.\n\nI am trying to add a contact form\. So far/)
  assert.equal(okay({ ...good, question: 'Will you be my mentor?' })[1], false)
  assert.equal(okay({ ...good, question: 'Is it this? Or that?' })[1], false)
  assert.equal(okay({ ...good, tried: 'something '.repeat(160) })[3], false)
})
