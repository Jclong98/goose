# @jclong98/goose-dev

Harness for developing new `@jclong98/goose` features.

## Commands

From the repo root:

```sh
vpr dev                    # dev server (via the root task, same as below)
vp -C packages/dev dev     # dev server directly
vp -C packages/dev build   # production build
vp -C packages/dev preview # preview the production build
vp -C packages/dev run type-check
```
