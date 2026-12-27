export interface QuestionParts {
  name: string
  why: string
  goal: string
  tried: string
  expected: string
  got: string
  ruledOut: string
  question: string
}

export interface QuestionCheck {
  label: string
  ok: boolean
  tip: string
}

/** End a learner's half-sentence with a full stop, unless it already ends itself. */
function finish(text: string): string {
  const trimmed = text.trim()
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`
}

/** Put the parts together as a short message. Parts left empty are left out. */
export function composeQuestion(parts: QuestionParts): string {
  const story = [
    parts.goal.trim() && `I am trying to ${finish(parts.goal)}`,
    parts.tried.trim() && `So far I have tried ${finish(parts.tried)}`,
    parts.expected.trim() && `I expected ${finish(parts.expected)}`,
    parts.got.trim() && `What happened was ${finish(parts.got)}`,
    parts.ruledOut.trim() && `I have already ruled out ${finish(parts.ruledOut)}`,
  ].filter(Boolean).join(' ')

  return [
    parts.name.trim() ? `Hi ${parts.name.trim()},` : 'Hi,',
    parts.why.trim() && `I am asking you because ${finish(parts.why)}`,
    story,
    parts.question.trim() && `My question is: ${parts.question.trim()}`,
    'If you do not have time, that is completely fine. If you do, I will tell you how it turned out.',
    'Thank you.',
  ].filter(Boolean).join('\n\n')
}

const MAX_WORDS = 150

/** Check a message against the advice on asking well. */
export function checkQuestion(parts: QuestionParts): QuestionCheck[] {
  const question = parts.question.trim()
  const marks = (question.match(/\?/g) ?? []).length
  const mentorship = /\bmentor(ing|ship)?\b/i.test(question)
  const words = composeQuestion(parts).split(/\s+/).length

  return [
    {
      label: 'Shows the work you did first',
      ok: Boolean(parts.tried.trim() && parts.got.trim()),
      tip: 'Say what you tried and what happened.',
    },
    {
      label: 'Asks one specific question',
      ok: marks === 1 && !mentorship,
      tip: mentorship
        ? 'Asking for a mentor is a commitment of unknown size. Ask one thing they can answer in two minutes.'
        : marks > 1
          ? 'You are asking more than one. Keep the one that matters most.'
          : 'Write one question, and end it with a question mark.',
    },
    {
      label: 'Says why you are asking them',
      ok: Boolean(parts.why.trim()),
      tip: 'One reason is enough. It shows you did not send this to everyone.',
    },
    {
      label: 'Respects their time',
      ok: Boolean(question) && words <= MAX_WORDS,
      tip: question ? `It is ${words} words long. Try to get it under ${MAX_WORDS}.` : 'Keep it short enough to answer in two minutes.',
    },
  ]
}
