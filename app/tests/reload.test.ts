// @vitest-environment node
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

import { test } from 'vitest'

// public/reload.js: a page that a release left without a file loads itself again, once.
const script = readFileSync(new URL('../public/reload.js', import.meta.url), 'utf8')

const ORIGIN = 'https://site.example'
/** Runs the script on a page whose files `failed` are missing: how many times it loads again, and after how long. */
function open(failed: unknown[], { readyState = 'interactive', type = 'navigate', base = '/' } = {}) {
  let fail: (event: { target: unknown }) => void = () => {}
  const waits: number[] = []
  let reloads = 0
  const nothing = { get: () => assert.fail('it keeps nothing in the browser') }
  const context = Object.defineProperties(
    {
      URL,
      document: { readyState, currentScript: { src: `${ORIGIN}${base}reload.js` } },
      location: { reload: () => reloads++ },
      performance: { getEntriesByType: () => [{ type }] },
      addEventListener: (_: string, listener: typeof fail, capture: boolean) => {
        assert.equal(capture, true)
        fail = listener
      },
      setTimeout: (run: () => void, ms: number) => {
        waits.push(ms)
        run()
      },
    },
    { localStorage: nothing, sessionStorage: nothing },
  )
  vm.runInNewContext(script, context)
  for (const target of failed) fail({ target })
  return { waits, reloads }
}
const css = { href: `${ORIGIN}/assets/main-1a2b3c4d.css` }
const js = { src: `${ORIGIN}/assets/main-1a2b3c4d.js` }

test('a page without its stylesheet or script loads again after two seconds', () => {
  for (const file of [css, js]) assert.deepEqual(open([file]), { waits: [2000], reloads: 1 })
})

test('once: a page that is already a reload is left alone', () => {
  assert.equal(open([css, js], { type: 'reload' }).reloads, 0)
})

test('an open page, other files and other sites are left alone', () => {
  assert.equal(open([css], { readyState: 'complete' }).reloads, 0)
  const others = [{ src: `${ORIGIN}/logo.svg` }, { src: 'https://cdn.example/assets/x.js' }, {}, undefined]
  assert.equal(open(others).reloads, 0)
})

test('it knows its files under another base path', () => {
  assert.equal(open([{ src: `${ORIGIN}/learn/assets/x.js` }], { base: '/learn/' }).reloads, 1)
  assert.equal(open([js], { base: '/learn/' }).reloads, 0)
})

test('it comes after the splash, which waits on no request, and before the app', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(page.match(/<script[^>]*src="[^"]*"/)?.[0] ?? '', /reload\.js"$/)
  assert.ok(page.indexOf('class="boot-mark"') < page.indexOf('reload.js"'))
})
