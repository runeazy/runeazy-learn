# RunEazy OSS · Learn roadmap

Help learners **predict what a system will do, watch it happen and explain why**.
A good change makes one of those steps easier to see or test.

[Start with the live issue board](https://github.com/runeazy/runeazy-learn/issues/99) ·
[Find a good first issue](https://github.com/runeazy/runeazy-learn/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) ·
[How to contribute](./CONTRIBUTING.md)

## Choose your first change

| If you like… | Start with | Show the reviewer |
| --- | --- | --- |
| Writing | [Trace a packet from the playground to the stage](https://github.com/runeazy/runeazy-learn/issues/107) | A newcomer can follow one request from input to animation |
| TypeScript | [Define the model catalogue](https://github.com/runeazy/runeazy-learn/issues/110) | A model can be described and selected without downloading a lesson |
| Examples | [Write three packet examples](https://github.com/runeazy/runeazy-learn/issues/111) | A delivery, handoff and refusal each have a predictable outcome |
| Accessibility | [Respect reduced motion](https://github.com/runeazy/runeazy-learn/issues/92) | The selected state stays clear with reduced motion on and off |

Read the linked issue for scope and availability. Check for an existing PR and leave a short plan
before starting substantial work. Closed issues are examples of completed work. If a task is taken,
choose a related open issue or ask how to help.

## What comes next

### Make the live lesson easier to follow

In [DNS](https://github.com/runeazy/runeazy-learn/issues/98), explain how an outage affects a
cached lookup and an expired one. In [Caching](https://github.com/runeazy/runeazy-learn/issues/97),
let the learner see why the next insertion evicts a particular item. Check the explanation against
the real simulation. Include a source when correcting a fact.

### Let contributors inspect the engine in isolation

Run `pnpm run playground` and open [Engine studio](http://localhost:5181/?studio=models).
The existing database preview is the starting point. Keep the lesson viewer working at
[the DNS example](http://localhost:5181/?lesson=dns) and keep studio changes out of learner progress.

- **Models.** Build the [gallery](https://github.com/runeazy/runeazy-learn/issues/113) on the catalogue.
  Then add [queue controls](https://github.com/runeazy/runeazy-learn/issues/114) and
  [model bounds](https://github.com/runeazy/runeazy-learn/issues/115).
- **Packets.** Use the fixtures to [play a real example](https://github.com/runeazy/runeazy-learn/issues/116).
  Combine playback with [a deterministic clock](https://github.com/runeazy/runeazy-learn/issues/112)
  to [step through handoffs](https://github.com/runeazy/runeazy-learn/issues/117).
- **Review.** Make a view [reproducible by link](https://github.com/runeazy/runeazy-learn/issues/118)
  and add [a local visual check](https://github.com/runeazy/runeazy-learn/issues/119).

## Propose something else

[Report a bug, correct a lesson or propose a topic](https://github.com/runeazy/runeazy-learn/issues/new/choose).
Include the learner's goal, a small example, expected behaviour and how to verify it. Discuss new
dependencies and changes to shared package APIs before implementation. Keep contributions runnable
from a public clone with synthetic data. [Report security issues privately](./SECURITY.md).

Maintainers update this page when priorities change. Issue discussions track dependencies and
ownership. These priorities carry no release dates.
