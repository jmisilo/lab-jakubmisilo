# lab-jakubmisilo

[My](https://jakubmisilo.com) place to experiment with latest tech & ideas.

## Open Source projects

- [Model Router](https://github.com/jmisilo/model-router) - routes AI interactions to the right model using evaluators like Typesafe AI's Jev.
- [Custom AI Agent](https://github.com/jmisilo/lab-jakubmisilo/tree/main/apps/agent)
- [Extendable AI Widget](https://github.com/jmisilo/lab-jakubmisilo/tree/main/apps/web/src/app/ai-widget)
- [CLIP x GPT Captioning](https://github.com/jmisilo/clip-gpt-captioning)

## Setup

```sh
git clone git@github.com:jmisilo/lab-jakubmisilo.git

cd lab-jakubmisilo

corepack enable
pnpm install
```

Requires Node.js 24+, pnpm 10, and Vercel CLI.

```sh
pnpm add -g vercel
```

Model Router is linked at [`apps/model-router`](./apps/model-router) as a Git submodule.
To fetch its source after cloning:

```sh
git submodule update --init apps/model-router
```

It maintains its own workspace and dependencies and is excluded from this repository's pnpm workspace.

## Environment

Create local env files:

```sh
cp apps/api/.env.local.example apps/api/.env.local
cp apps/agent/.env.local.example apps/agent/.env.local
```

Fill the provider keys if you want to use real AI calls locally.

## Development

```sh
pnpm dev
```

This starts:

- web: http://localhost:3000
- [JM design system](./apps/design-system/README.md) at http://127.0.0.1:3001
- api: http://localhost:8080
- agent: TUI

Health check:

```sh
curl http://localhost:8080/health
```

## Design system

The [`@labjm/design-system` app](./apps/design-system/README.md) can be built and hosted
independently. It shares tokens, fonts and reusable components with Lab through
[`@labjm/styles`](./packages/styles/README.md).

```sh
pnpm --filter @labjm/design-system build
```

Publish `apps/design-system/dist/` on a static host.

## Deployment alternative

`vercel deploy --prod --project lab-jm-<project>`
