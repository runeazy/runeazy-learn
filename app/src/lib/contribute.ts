import type { Lesson } from '@runeazy/learn-engine/types'
import type { PathStep } from './path'
import type { PracticeRoute } from './route'

/** RunEazy Learn is open source: where a learner can read the code, fix a lesson or help write a coming topic. */
export const REPO_URL = 'https://github.com/runeazy/runeazy-learn'

/** A new "Write a topic" issue on GitHub, filled in with the topic's name and, where there is one, where it lives. */
export function writeTopicHref(topic: string, where?: string): string {
  const params = new URLSearchParams({ template: 'write-topic.yml', title: `Write: ${topic}`, topic })
  if (where) params.set('where', where)
  return `${REPO_URL}/issues/new?${params}`
}

/** Link the content that actually drives this view. A challenge topic may have no experiments. */
export function lessonFile(lesson: Lesson, path: PathStep, practice?: PracticeRoute): string {
  switch (path) {
    case 'learn': return 'content.md'
    case 'watch': return 'walkthroughs.json'
    case 'inside': return 'inside.json'
    case 'real': return 'realworld.json'
    case 'quiz': return 'quiz.json'
    case 'try':
      if (practice?.kind === 'sandbox') return 'scene.json'
      if (practice?.kind === 'lab' && lesson.meta.id === 'load-balancer') return 'lab.ts'
      if (lesson.missions.length && (practice?.kind === 'challenge' || !lesson.experiments?.length)) return 'missions.json'
      return lesson.experiments?.length ? 'experiments.json' : 'scene.json'
  }
}

export function editLessonHref(id: string, file: string): string {
  return `${REPO_URL}/edit/main/packages/learn-content/src/lessons/${encodeURIComponent(id)}/${encodeURIComponent(file)}`
}

/** Use the canonical lesson path only. Never include a visitor's query string, answers or local origin. */
export function reportLessonHref(topic: string, screen: string, address: string): string {
  const params = new URLSearchParams({
    template: 'lesson-fix.yml',
    title: `${topic} — ${screen}: `,
    topic,
    page: 'https://learn.runeazy.com' + address,
  })
  return `${REPO_URL}/issues/new?${params}`
}
