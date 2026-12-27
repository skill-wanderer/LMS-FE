import type { Lesson } from '~/types/course'

/** Same markup and behaviour as the tabs written into the lesson content. */
function tabButton(format: string, label: string): string {
  return `<button class="format-tab" data-format="${format}" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=${format}]').style.display='block';">${label}</button>`
}

/**
 * Add the Comic and Interactive tabs to a lesson that has them.
 * Their panels are rendered by LessonFormatPanels, outside the lesson HTML.
 */
export function addFormatTabs(content: string, lesson: Pick<Lesson, 'comic' | 'interactive'>): string {
  const tabs: string[] = []
  if (lesson.comic) tabs.push(tabButton('comic', '&#128172; Comic'))
  if (lesson.interactive) tabs.push(tabButton('interactive', '&#129513; Interactive'))
  if (!tabs.length) return content

  // The tab row only holds buttons, so its first closing div is its own.
  return content.replace(
    /(<div class="format-tabs">[\s\S]*?)(\s*<\/div>)/,
    (_, row: string, end: string) => `${row}\n  ${tabs.join('\n  ')}${end}`,
  )
}
