# @jclong98/goose-docs

Private [VitePress](https://vitepress.dev) documentation site for
`@jclong98/goose`. Demo components are written against the library sources
via the `@/` alias (`../goose/src`), and auto-resolved with
`unplugin-vue-components` from `../goose/src/components`.

## Commands

From the repo root:

```sh
vpr docs:dev      # dev server
vpr docs:build    # production build
vpr docs:preview  # preview the production build
vp -C packages/docs run type-check
```

Set `GOOSE_PLAYGROUND_URL` to point the per-demo "Open in Playground"
buttons at a deployed playground; by default they use
`http://localhost:5199` during `vitepress dev` and are hidden in production
builds.
