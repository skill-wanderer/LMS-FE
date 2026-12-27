import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { createJiti } from 'jiti'

const root = new URL('../app/', import.meta.url)
const jiti = createJiti(import.meta.url, { alias: { '~': fileURLToPath(new URL('../app', import.meta.url)) } })
const { addFormatTabs } = await jiti.import('../app/utils/lesson-formats.ts')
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

test('every interactive belongs to one lesson, and has a tab and a component', () => {
  const panels = readFileSync(new URL('components/LessonFormatPanels.vue', root), 'utf8')
  const withInteractive = lessons.filter(lesson => lesson.interactive)
  assert.equal(new Set(withInteractive.map(lesson => lesson.interactive)).size, withInteractive.length)
  for (const lesson of withInteractive) {
    assert.equal(formatsIn(addFormatTabs(lesson.content, lesson)).at(-1), 'interactive', lesson.slug)
    const file = panels.match(new RegExp(`'${lesson.interactive}': .*import\\('\\./(.+?)'\\)`))?.[1]
    assert.ok(file && existsSync(new URL(`components/${file}`, root)), lesson.slug)
  }
})

test('the course catalogue does not carry comics or interactives', () => {
  const [outline] = getPublicCourses([{ ...course, modules: [{ ...course.modules[0], lessons: [{ ...lessons[0], comic }] }] }])
  const lesson = outline.modules[0].lessons[0]
  for (const key of ['comic', 'interactive', 'content']) assert.equal(key in lesson, false, key)
})
