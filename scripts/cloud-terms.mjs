// Run the same public Devkit release locally and on forks without a registry credential.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const release = '96556db42748c7e8c839867a50e6d269eb7135e6' // runeazy-devkit v0.1.4
const dir = mkdtempSync(join(tmpdir(), 'learn-checks-'))
try {
  const git = (...args) => execFileSync('git', ['-C', dir, ...args], {
    encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  })
  git('init', '--quiet')
  git('fetch', '--quiet', '--depth=1', 'https://github.com/runeazy/runeazy-devkit.git', release)
  if (git('rev-parse', 'FETCH_HEAD').trim() !== release) throw Error('Unexpected Devkit revision')
  git('checkout', '--quiet', release, '--', 'packages/devkit-checks/src')
  const args = [join(dir, 'packages/devkit-checks/src/cli.mjs'), 'cloud-terms']
  if (process.env.PR_BASE) args.push('--base=' + process.env.PR_BASE)
  execFileSync(process.execPath, [...args, ...process.argv.slice(2)], { stdio: 'inherit' })
} finally {
  rmSync(dir, { recursive: true, force: true })
}
