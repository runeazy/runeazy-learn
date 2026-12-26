import { useLayoutEffect, useRef, useState } from 'react'
import type { SimControl } from '@runeazy/learn-engine/types'
import { cls } from '@runeazy/learn-engine/lib/cls'
import { selectAsMenu, segFits } from '../../lib/controls'
import { useAppStore } from '../../store/useAppStore'
import { Seg } from '../parts'

/**
 * A control card's choice: a segmented control while every option fits the card, and a menu when they don't, so no
 * option is ever cut off. The card's width follows the window and the cards beside it, so this measures it.
 * Give it a key of its options: the width they need is measured once, while they are drawn.
 */
export function Choice({ control: c, value, locked, touch }: { control: Extract<SimControl, { type: 'select' }>; value: string; locked?: boolean; touch?: boolean }) {
  const setParam = useAppStore((s) => s.setParam)
  const body = useRef<HTMLDivElement>(null)
  const need = useRef(0)
  const [fits, setFits] = useState(true)
  const menu = touch || selectAsMenu(c)
  useLayoutEffect(() => {
    const el = body.current
    if (!el || menu) return
    const check = () => {
      const seg = el.querySelector<HTMLElement>(':scope > .seg')
      if (seg) need.current = seg.offsetWidth
      setFits(segFits(need.current, el.clientWidth))
    }
    check()
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(check) : undefined
    ro?.observe(el)
    // The options widen when the app's font arrives after the first paint.
    let here = true
    void document.fonts?.ready.then(() => { if (here) check() })
    return () => {
      here = false
      ro?.disconnect()
    }
  }, [menu])
  return (
    <div className="ctl-body" ref={body}>
      {menu || !fits ? (
        <select className={cls('sel', touch && 't44')} aria-label={c.label} value={value} disabled={locked} onChange={(e) => setParam(c.key, e.target.value)}>
          {c.options.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      ) : (
        <Seg label={c.label} options={c.options.map(([v, label]) => ({ value: v, label }))} value={value} onChange={(v) => !locked && setParam(c.key, v)} />
      )}
    </div>
  )
}
