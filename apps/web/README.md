# @labjm/web

Frontend for [lab.jakubmisilo.com](https://jakubmisilo.com) — a place to experiment with latest tech & ideas.

## Features

- **[Extendable AI Widget](<./src/app/(projects)/ai-widget>)** — embeddable chat component backed by multiple AI providers (Gemini, GPT, Claude)

## Development

From the repo root:

```sh
pnpm dev
```

App runs at `http://localhost:3000`. Requires the API (`apps/api`) running at `http://localhost:8080`.

## Stack

- [Next.js](https://nextjs.org) 16
- [StyleX](https://stylexjs.com) with [JM design tokens](../../packages/design-system/src/tokens.css)
- [Vercel AI SDK](https://sdk.vercel.ai) — streaming UI
- [Motion](https://motion.dev) — animations

## Styling

Define component styles with `stylex.create` and compose them with `stylex.props`.
The default Next.js Turbopack commands use the StyleX Babel transform. PostCSS reads
the same Babel configuration and replaces `@stylex` in the root stylesheet with
static CSS from `src`. Keep runtime injection disabled so the server and client
use the same classes.

The `jm` scope supplies the shared palette, type and spacing. Global CSS includes
a browser reset and styles for the elements and `data-streamdown` attributes
rendered by Streamdown, including dialogs mounted outside the widget.
