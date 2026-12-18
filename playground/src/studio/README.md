# Engine studio

From the repository root, run `pnpm run playground` and open
[Models](http://localhost:5181/?studio=models). The preview renders the engine’s
database model. Edit `Discs` in `packages/learn-engine/src/models/index.tsx`
and watch the preview update. Use the theme buttons to check both palettes.

## Add a panel

1. Create a component in this directory. Pass a short `title` and the panel’s
   `controls` to `Studio`. Its children fill the preview area. For a model,
   keep one Canvas and change its contents. A component that already provides
   a Canvas, such as the engine’s Scene, goes directly in the preview.
2. Use the studio host for theme and stage state. The engine has a single
   active host. Keep lesson data and workers out of the model panel. Import
   engine modules by package name and keep app code out of the playground.
3. For a separate screen, add a dynamic import for its query value in
   `playground/src/main.tsx`. Use ordinary links between screens so each
   navigation starts with a fresh host. Unknown values open the lesson viewer.

## Check isolation

- Block requests matching `*lesson-catalogue*` and `*/lessons/*` in the browser.
  Hard-reload Models. Check for one canvas, no lesson requests and no workers.
  Toggle both themes with the keyboard and resize to phone width.
- Unblock requests. Follow Lesson viewer, then hard-reload
  [DNS](http://localhost:5181/?lesson=dns). Advance an example, switch to
  Live system and pause and resume. Follow Open engine studio to return.
