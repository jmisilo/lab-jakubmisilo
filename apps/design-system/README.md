# JM design system app

This workspace owns the reference site, navigation, examples and search. Both
this app and [Lab](../web/README.md) consume the [shared design system](../../packages/design-system/README.md).
Edit the package for tokens, fonts and reusable components. Edit
[the examples](./src/examples.tsx) for the previews and their copyable source.

## Development

From the repository root with Node 24 and pnpm 10 installed, run

```sh
pnpm install --frozen-lockfile
pnpm --filter @labjm/design-system-app dev
```

Open [the local app](http://127.0.0.1:3001). Set `PORT` to use a different port.
Refresh to pick up source changes. The app needs no API, environment file or
running Lab server.

## Static hosting

Build from the repository root and publish only `apps/design-system/dist/`.

```sh
pnpm --filter @labjm/design-system-app build
```

For a separate Vercel project, use `apps/design-system` as its root directory
and include workspace source files outside that directory. The
[project config](./vercel.json) selects the build command and output directory.
Keep the monorepo available during the build so pnpm can resolve workspace packages.

The generated site uses relative asset URLs and hash navigation. It works at a
domain root, in a subdirectory with a trailing slash, or by opening the generated
`index.html` offline. Deep links such as `#component-labstatus` need no rewrite.
Revalidate `index.html` on each visit. The hashed scripts, CSS, fonts and images
can be cached across visits.

## Checks

```sh
pnpm --filter @labjm/design-system-app... typecheck
pnpm --filter @labjm/design-system-app... test
pnpm --filter @labjm/design-system-app... lint
```

The build reads the package's public catalog entry to derive props and token
values. The app test builds into an empty directory and checks the published
asset paths. The shared package checks the registry against its React exports.
