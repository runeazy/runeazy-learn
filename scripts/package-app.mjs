// Build from committed files only. The consumer check needs Node, not Git or the workspace.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const notices = ['LICENSE', 'LICENSE-CONTENT', 'LICENSING.md', 'TRADEMARK.md']
const fonts = ['@fontsource-variable/geist', '@fontsource-variable/geist-mono', '@fontsource/ibm-plex-serif']
const read = (...paths) => readFileSync(join(...paths), 'utf8')
const sha256 = file => createHash('sha256').update(readFileSync(file)).digest('hex')
const upstream = 'https://github.com/runeazy/runeazy-learn'

function archiveBundle(bundle, archive) {
  // macOS tar can write AppleDouble files and extended attributes independently.
  // Strip both and replace the local account name and IDs on every platform.
  const options = { env: { ...process.env, COPYFILE_DISABLE: '1', TAR_OPTIONS: '' } }
  const tar = execFileSync('tar', ['--version'], { ...options, encoding: 'utf8' })
  const bsd = tar.includes('bsdtar')
  const flags = bsd
    ? ['--no-xattrs', '--no-acls', '--no-fflags', '--no-mac-metadata',
      '--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'root']
    : ['--owner=0', '--group=0', '--numeric-owner']
  execFileSync('tar', [...flags, '-czf', archive, '-C', bundle, 'artifact.json', 'site', 'source'], options)
  // bsdtar hides AppleDouble files by default, even when listing a foreign archive.
  const list = bsd ? ['--options', '!mac-ext'] : []
  const members = execFileSync('tar', [...list, '-tzf', archive], {
    ...options, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  })
  assert.doesNotMatch(members, /(?:^|\/)\.(?:_|DS_Store)/m, 'Archive contains local filesystem metadata')
}

function verify(dir) {
  const site = join(dir, 'site')
  const source = join(dir, 'source')
  const { version, commit, theme } = JSON.parse(read(dir, 'artifact.json'))
  assert.match(commit, /^[0-9a-f]{40}$/)
  assert.equal(version, JSON.parse(read(source, 'package.json')).version)
  assert.equal(theme, 'neutral')
  const notice = read(site, 'NOTICE.txt')
  for (const term of ['RunEazy Learn', upstream + '/tree/' + commit, 'MPL-2.0', 'CC BY-SA 4.0']) {
    assert(notice.includes(term), 'Missing attribution: ' + term)
  }
  for (const name of notices) assert.equal(read(site, name), read(source, name), name + ' changed')
  assert.match(read(site, 'LICENSE'), /^Mozilla Public License Version 2\.0/)
  assert.match(read(site, 'LICENSE-CONTENT'), /^Attribution-ShareAlike 4\.0 International/)
  for (const font of fonts) assert.match(read(site, 'licenses', basename(font) + '.txt'), /SIL Open Font License/i)

  const html = read(site, 'index.html')
  const entry = html.match(/<script[^>]+src="\/(assets\/[^"]+\.js)"/)?.[1]
  assert(entry && read(site, entry).length > 0, 'Missing application entry')
  const assets = join(site, 'assets')
  const files = readdirSync(assets)
  const css = files.filter(name => name.endsWith('.css')).map(name => read(assets, name)).join('\n')
  const neutral = {
    '--background': ['#fafafa', '#09090b'],
    '--accent-mark': ['#18181b'],
    '--accent-signal-2': ['#3f3f46', '#e4e4e7'],
  }
  for (const [token, expected] of Object.entries(neutral)) {
    const values = [...css.matchAll(new RegExp(token + ':([^;}]+)', 'g'))].map(match => match[1])
    assert.deepEqual(new Set(values), new Set(expected), 'Unexpected theme token ' + token)
  }
  const index = files.find(name => /^lesson-catalogue-.*\.json$/.test(name))
  assert(index && html.includes('/assets/' + index), 'Missing lesson catalogue')
  const { catalogue } = JSON.parse(read(assets, index))
  assert(catalogue.length > 0, 'Empty lesson catalogue')
  const ids = new Set(files.map(name => name.replace(/-[\w-]{8}\.json$/, '')))
  for (const { meta } of catalogue) assert(ids.has(meta.id), 'Missing lesson ' + meta.id)
  console.log(`Verified Learn ${version} at ${commit.slice(0, 12)}, ${catalogue.length} lessons, neutral theme and notices`)
}

function pack(tmp) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()
  const bundle = join(tmp, 'bundle')
  const source = join(bundle, 'source')
  const site = join(bundle, 'site')
  mkdirSync(source, { recursive: true })
  const snapshot = join(tmp, 'source.tar')
  execFileSync('git', ['archive', '-o', snapshot, commit, '--', 'app', 'packages', 'package.json',
    'pnpm-workspace.yaml', 'pnpm-lock.yaml', 'tsconfig.json', '.nvmrc', 'README.md', ...notices], { cwd: root })
  execFileSync('tar', ['-xf', snapshot, '-C', source])
  const { version } = JSON.parse(read(source, 'package.json'))
  assert.match(version, /^\d+\.\d+\.\d+(?:-[\w.-]+)?$/)
  // Install and build a separate copy. Only the committed source and public site enter the archive.
  const build = join(tmp, 'build')
  cpSync(source, build, { recursive: true })
  // Do not let a developer's Vite overrides enter the browser bundle.
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('VITE_')))
  const opts = { cwd: build, stdio: 'inherit', env }
  execFileSync('pnpm', ['install', '--offline', '--frozen-lockfile', '--ignore-scripts'], opts)
  execFileSync('pnpm', ['--filter', '@runeazy/learn-app', 'build'], opts)
  cpSync(join(build, 'app/dist'), site, { recursive: true, filter: path => basename(path) !== '.vite' })
  for (const name of notices) copyFileSync(join(source, name), join(site, name))
  mkdirSync(join(site, 'licenses'))
  for (const font of fonts) copyFileSync(join(build, 'app/node_modules', font, 'LICENSE'),
    join(site, 'licenses', basename(font) + '.txt'))
  writeFileSync(join(site, 'NOTICE.txt'), `RunEazy Learn ${version}
Source: ${upstream}/tree/${commit} (also supplied under source/ in the archive).
Application and tooling: MPL-2.0 (LICENSE).
Lessons and designated content: CC BY-SA 4.0 (LICENSE-CONTENT).
Original material by RunEazy Learn contributors. No editorial changes in packaging.
See LICENSING.md for the scope of each licence and TRADEMARK.md for the marks.
Font licences are in licenses/. Dependencies retain their respective licences.
`)
  writeFileSync(join(bundle, 'artifact.json'), JSON.stringify({ version, commit, theme: 'neutral' }, null, 2) + '\n')
  const name = `learn-app-${version}-${commit.slice(0, 12)}.tar.gz`
  const archive = join(tmp, name)
  archiveBundle(bundle, archive)
  const consumer = join(tmp, 'consumer')
  mkdirSync(consumer)
  execFileSync('tar', ['-xzf', archive, '-C', consumer])
  verify(consumer)
  const output = join(root, 'dist')
  mkdirSync(output, { recursive: true })
  const sum = sha256(archive) + '  ' + name
  copyFileSync(archive, join(output, name))
  writeFileSync(join(output, name + '.sha256'), sum + '\n')
  console.log('Archive: ' + join(output, name))
  console.log('SHA-256: ' + sum.split(' ')[0])
}

if (process.argv.length === 3) verify(resolve(process.argv[2]))
else if (process.argv.length === 2) {
  const tmp = mkdtempSync(join(tmpdir(), 'learn-build-'))
  try { pack(tmp) } finally { rmSync(tmp, { recursive: true, force: true }) }
} else throw new Error('Usage: node scripts/package-app.mjs [unpacked-directory]')
