# Contributing a standalone Learn build

This supplements [Contributing](./CONTRIBUTING.md). Build the open app at a reviewed
commit with Node 24, the pnpm version in `package.json`, Git and tar. The first
install populates the pnpm store. The packer uses the same store offline. The two
Learn dependencies are local workspace packages.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
pnpm run build
node scripts/package-app.mjs
```

The packer exports **committed HEAD** to a temporary directory, builds a separate
copy of the app, unpacks the archive as a consumer and checks its contents.
Uncommitted edits and existing build output are excluded. The archive in `dist/`
uses the root version plus the first 12 characters of the source commit. Its
`artifact.json` records the full revision. Keep the archive and its SHA-256
sidecar together outside Git. A local checksum detects damage. Verify the source
of an archive separately before unpacking it.

## Consume a local build

Start in the same checkout and use Python 3 to serve the extracted files.
The local server needs only the archive’s static site.

```sh
name="learn-app-$(node -p 'require("./package.json").version')-$(git rev-parse --short=12 HEAD).tar.gz"
(cd dist && shasum -a 256 -c "$name.sha256") || exit 1
example=$(mktemp -d)
tar -xzf "dist/$name" -C "$example"
node scripts/package-app.mjs "$example"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$example/site"
```

Open <http://127.0.0.1:8080/>. Stop with Ctrl+C. Serve only `site/` and keep
`source/` with the distribution. For a full site, route application paths to
`index.html` and serve static assets directly. The example server has no fallback
for deep links. To roll back, verify and serve a previous complete archive.

The check reads the app entry, the catalogue and every lesson filename. It
checks the light and dark background, highlighter and mark colours in the built
CSS, plus the notice, code and content licences, trademark policy and font
licences. As a negative control, move `site/NOTICE.txt` aside in the temporary
copy and repeat the check. It must fail. Restore the file before use.

## Extend the source copy

Changes to these slots require a new build. The static site does not load
executable extensions at runtime.

- **Appearance.** Replace the variables in `source/app/src/theme/theme.css` and
  `accents.css` together. The original grey palette passes the neutral check.
- **Progress.** The default `ProgressStore` saves in the browser. Supply
  synchronous `load()` and `save(progress)` methods to replace it.
- **Voice.** The default teacher uses captions. Implement the optional
  `assistant.voice` interface, including playback, cancellation and status.
- **Privacy policy.** Set `privacyPolicy` to the address of your own policy and
  the home and course pages link to it. Without it there is no link.
- **Registration.** Import `provideExtensions` from
  `app/src/slots/extensions.ts` in the source copy and call it once before
  the store or bootstrap module loads. Keep the contract in that file.
- **Lessons.** See [Adding a lesson](./README.md#adding-a-lesson). The Vite plugin
  builds the catalogue and the lazy lesson assets together.

From `source/`, run `pnpm install --frozen-lockfile --ignore-scripts` and
`pnpm --filter @runeazy/learn-app build`. The new files are in `app/dist/`.
Restore notices and record adaptations when distributing a changed build.

## Credit and marks

The original app keeps its RunEazy Learn title and logo. The neutral theme does
not give permission to use the marks for another site. Review
[TRADEMARK.md](./TRADEMARK.md) before preparing a fork. Keep the source,
[code licence](./LICENSE), [content licence](./LICENSE-CONTENT),
[licensing map](./LICENSING.md) and credit together. Review third-party
dependencies and artwork separately before distribution.
