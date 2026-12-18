# RunEazy OSS · Check a Learn contribution

Use Git, Node 24 and the pnpm version pinned in `package.json`. From the root of a fresh clone run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [Learn](http://localhost:5180) or run `pnpm run playground` in a separate terminal for
[the playground](http://localhost:5181). Use synthetic examples. Keep credentials out of the checkout.

## Before opening a PR

Run `pnpm check` for the full local validation. It checks portability, package exports, tests,
TypeScript, both production builds and bundle budgets. The portability check fetches the exact
public Devkit commit pinned in `scripts/cloud-terms.mjs` into a temporary folder using Git.
It needs network access and no GitHub Packages token. For a fork with the original repository configured as `upstream`, run
`git fetch upstream main` and `pnpm run cloud-terms --base=upstream/main` to compare the baseline.

| Change | Fast local check | What CI runs |
| --- | --- | --- |
| Only the root documents listed in [CI](./.github/workflows/ci.yml) | Check links and Markdown | Repository checks, DCO on PRs and portability |
| A lesson, including `content.md` | Open the lesson in the playground and run `pnpm run test:ci` | Full tests and build in parallel |
| Code, public exports, dependencies or workflows | `pnpm check` | Full tests and build in parallel |
| Mixed or unrecognised paths | `pnpm check` | Full validation |

All pushes to main use full validation. The build runs the type checker once. The required
`node` job checks that the expected validation finished. Inspect the failing job above it.
A newer push cancels previous CI for that PR. Maintainers approve external contributors' workflow runs before CI starts.

## Fix common failures

- **DCO.** Compare `git log -1 --format='%an <%ae>%n%B'` with the sign-off. Each commit needs
  its own matching author name and email. Use `git commit -s` when committing. To repair your
  latest unpublished commit, check your Git identity and use `git commit --amend -s`.
- **Exports.** Run `node scripts/sync-exports.mjs`, inspect the package changes and include
  the generated maps in the PR. Verify with `pnpm run check:exports`.
- **Portability.** Check the flagged line and keep vendor-specific examples in lesson content.
  Never raise the baseline to silence the check.
- **Tests.** Run `pnpm exec vitest run app/tests/slim-icons.test.ts` as an example of a focused
  run. Substitute the failing file. Wait for other local runs to finish.
- **Build.** Run `pnpm run build` and read the first failing phase. Explain unexpected bundle
  growth and reduce it before proposing a budget change.

## Review and release

Include reproduction steps, expected behaviour, commands run and any skipped checks.
For visual changes attach a small screenshot or recording with private information removed.
Maintainers inspect changes to dependencies, workflows and build scripts before approving fork runs.
One eligible human reviewer must approve changes to main. Resolve conversations and obtain a new
approval after code changes. An automated suggestion is advisory. Release work happens separately.

Read [the security policy](./SECURITY.md) before sharing logs. Never put tokens or private links in an issue.
