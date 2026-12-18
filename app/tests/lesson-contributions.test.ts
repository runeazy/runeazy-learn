import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getLesson, lessons } from '@runeazy/learn-content/lessons'
import { editLessonHref, lessonFile, reportLessonHref } from '../src/lib/contribute'
import { PATH, type PathStep } from '../src/lib/path'

describe('lesson contributions', () => {
  it('targets the authored file on every screen of every topic', () => {
    const missing: string[] = []
    for (const lesson of lessons) {
      const id = lesson.meta.id
      const files = new Set(['scene.json', 'learn.json', 'explain.json'])
      for (const path of Object.keys(PATH) as PathStep[]) files.add(lessonFile(lesson, path))
      for (const file of files) {
        const href = editLessonHref(id, file)
        const source = href.replace('https://github.com/runeazy/runeazy-learn/edit/main/', '../../')
        if (!existsSync(new URL(source, import.meta.url))) missing.push(href)
      }
    }
    expect(missing).toEqual([])
  })

  it('distinguishes activity types and a topic without experiments', () => {
    const dns = getLesson('dns')!
    const lb = getLesson('load-balancer')!
    expect(lessonFile(dns, 'learn')).toBe('content.md')
    expect(lessonFile(dns, 'watch')).toBe('walkthroughs.json')
    expect(lessonFile(dns, 'inside')).toBe('inside.json')
    expect(lessonFile(dns, 'real')).toBe('realworld.json')
    expect(lessonFile(dns, 'quiz')).toBe('quiz.json')
    expect(lessonFile(dns, 'try', { kind: 'experiment', index: 0 })).toBe('experiments.json')
    expect(lessonFile(dns, 'try', { kind: 'sandbox' })).toBe('scene.json')
    expect(lessonFile(lb, 'try')).toBe('missions.json')
    expect(lessonFile(lb, 'try', { kind: 'lab' })).toBe('lab.ts')
  })

  it('prefills the GitHub form with an encoded topic and a reproducible public route', () => {
    const page = '/learn/topic/dns/examples/nameserver-down/4'
    const url = new URL(reportLessonHref('DNS & names', 'Examples', page))
    expect(url.origin + url.pathname).toBe('https://github.com/runeazy/runeazy-learn/issues/new')
    expect(url.searchParams.get('template')).toBe('lesson-fix.yml')
    expect(url.searchParams.get('topic')).toBe('DNS & names')
    expect(url.searchParams.get('page')).toBe('https://learn.runeazy.com' + page)
  })
})
