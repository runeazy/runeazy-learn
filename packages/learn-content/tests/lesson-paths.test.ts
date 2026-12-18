import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { expect, it } from 'vitest'

it('uses stable lesson IDs for folders and keeps display order in metadata', () => {
  const root = new URL('../src/lessons/', import.meta.url)
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const meta = new URL(entry.name + '/meta.json', root)
    if (!existsSync(meta)) continue
    const { id, order } = JSON.parse(readFileSync(meta, 'utf8'))
    expect(id, entry.name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(entry.name).toBe(id)
    expect(Number.isFinite(order), id).toBe(true)
  }
})
