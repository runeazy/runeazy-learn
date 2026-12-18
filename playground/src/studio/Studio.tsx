import { useEffect, type ReactNode } from 'react'
import { Box, Moon, Sun } from 'lucide-react'
import { useStudio } from './host'
import './studio.css'

type Props = { title: string; controls: ReactNode; children: ReactNode }

export function Studio({ title, controls, children }: Props) {
  const theme = useStudio((s) => s.theme)
  useEffect(() => {
    document.title = `${title} · Learn engine studio`
  }, [title])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="studio">
      <header>
        <Box size={22} aria-hidden />
        <h1>Engine studio</h1>
        <a href="./">Lesson viewer →</a>
      </header>
      <main aria-label={title + ' preview'}>{children}</main>
      <aside aria-label="Preview controls">
        <h2>{title}</h2>
        <fieldset>
          <legend>Theme</legend>
          <div className="studio-themes">
            {(['light', 'dark'] as const).map((value) => {
              const Icon = value === 'light' ? Sun : Moon
              return (
                <button key={value} aria-pressed={theme === value} onClick={() => useStudio.setState({ theme: value })}>
                  <Icon size={16} aria-hidden />
                  {value === 'light' ? 'Light' : 'Dark'}
                </button>
              )
            })}
          </div>
        </fieldset>
        {controls}
      </aside>
    </div>
  )
}
