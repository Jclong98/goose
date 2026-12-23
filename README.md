# Goose UI ![NPM Version](https://img.shields.io/npm/v/%40jclong98%2Fgoose) [![build status](https://github.com/Jclong98/goose/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Jclong98/goose/actions/workflows/ci.yml)

**Goose** is a library of Vue 3 components, composables, and directives that
leans heavily into modern HTML and CSS.

## Installation

```sh
pnpm add @jclong98/goose
```

For styles, peer dependencies, and usage examples, see the
[library README](packages/goose/README.md). To scaffold a project with Goose
already wired up, run `vp create github:@jclong98/goose-starter`.

## Packages

This is a Vite+ monorepo. The root `vite.config.ts` only owns shared
lint/format/check settings and cross-package tasks; each package keeps its
own `vite.config.ts` and README.

| Package                                                | Description                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| [`packages/goose`](packages/goose/README.md)           | The publishable `@jclong98/goose` library, built with Vite library mode |
| [`packages/dev`](packages/dev/README.md)               | Dev harness aliased straight at `packages/goose/src`                    |
| [`packages/playground`](packages/playground/README.md) | Standalone SFC playground, against the published package                |
| [`packages/docs`](packages/docs/README.md)             | VitePress documentation site                                            |

## Development

```sh
vp install              # Install workspace dependencies
vp check                # Format, lint, and type-check (also run on staged files)
vpr dev                 # Start the dev harness
vpr -r test             # Run tests in every package
vpr -r build            # Build every package
vpr -r type-check       # Type-check every package
```

Package-specific commands are documented in each package's README.

## Releasing

Releases are published automatically to npm by GitHub Actions when a `vX.Y.Z`
tag is pushed from `main`. The tag must match the `version` in
`packages/goose/package.json`; the workflow verifies this, then checks
linting and formatting, then publishes.

```sh
pnpm --filter @jclong98/goose version patch  # Bump version, commit, and tag vX.Y.Z
git push origin main v0.3.1 # Push the tag to trigger the publish
```

Use `pnpm --filter @jclong98/goose version minor` or `major` as needed, and
watch the run under the repo's
[Actions](https://github.com/Jclong98/goose/actions) tab.

## License

ISC
