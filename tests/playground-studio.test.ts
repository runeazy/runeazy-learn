import { expect, it } from 'vitest'
import { lessonDataPlugin } from '../packages/learn-content/build/lesson-data'
import playground from '../playground/vite.config'

it('leaves catalogue loading to the viewer instead of preloading it on the shared studio page', () => {
  const data = playground.plugins?.find((p) => p && 'name' in p && p.name === 'lesson-data')
  expect(data).toBeTruthy()
  expect(data).toHaveProperty('transformIndexHtml', undefined)
  expect(lessonDataPlugin().transformIndexHtml).toBeDefined()
})
