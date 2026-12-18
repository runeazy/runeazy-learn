import { useId } from 'react'
import { siGithub } from 'simple-icons'
import { getLesson } from '@runeazy/learn-content/lessons'
import { editLessonHref, lessonFile, reportLessonHref, REPO_URL } from '../../lib/contribute'
import { PATH } from '../../lib/path'
import { addressOf, parseRoute } from '../../lib/route'
import { onScreen, useAppStore } from '../../store/useAppStore'

const mark = <svg className="ic" viewBox="0 0 24 24" aria-hidden><path d={siGithub.path} fill="currentColor" /></svg>
const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Keep the repository shortcut outside lessons. On a lesson offer edits for the current activity. */
export function GitHubLink({ compact = false }: { compact?: boolean }) {
  const id = useId()
  const address = useAppStore(s => onScreen(s) && s.lessonId ? addressOf(s) : '')
  const { lessonId, path, practice } = parseRoute(address)
  const lesson = getLesson(lessonId)
  if (!lesson || !path) return (
    <a className="ibtn is-boxed" href={REPO_URL} {...external} aria-label="RunEazy Learn on GitHub: read the code, help write a topic" title="Open source on GitHub: help write a topic">
      {mark}
    </a>
  )

  const file = lessonFile(lesson, path, practice)
  const edit = (name: string) => editLessonHref(lesson.meta.id, name)
  const report = reportLessonHref(lesson.meta.title, PATH[path].label, address)
  const label = 'Edit this lesson or report an issue on GitHub'
  return (
    <>
      <button className={compact ? 'ibtn t44' : 'ibtn is-boxed'} type="button" popoverTarget={id} aria-label={label} title={label}>
        {mark}
      </button>
      <nav popover="auto" id={id} className="menu lesson-github" aria-label="Lesson contributions" key={address}>
        <div className="menu-h">{lesson.meta.title} · {PATH[path].label}</div>
        <a className="menu-i" {...external} href={edit(file)}>Edit on GitHub</a>
        <a className="menu-i" {...external} href={report}>Report an issue</a>
        {file !== 'scene.json' && <a className="menu-i" {...external} href={edit('scene.json')}>Edit 3D scene</a>}
        {path === 'learn' && <>
          <a className="menu-i" {...external} href={edit('learn.json')}>Edit idea animation</a>
          <a className="menu-i" {...external} href={edit('explain.json')}>Edit explanation</a>
        </>}
        <a className="menu-i" {...external} href={REPO_URL}>View repository</a>
      </nav>
    </>
  )
}
