import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

import { assertCatalog, deriveCatalog, readRegistry } from './catalog.mjs';

const packageRoot = dirname(fileURLToPath(import.meta.url));
const showcaseEntry = join(packageRoot, 'showcase/index.tsx');
const distDirectory = join(packageRoot, 'dist');
const javascriptOutput = join(distDirectory, 'showcase.js');
const cssOutput = join(distDirectory, 'showcase.css');

const rawImportPlugin = {
  name: 'jm-raw-import',
  setup(context) {
    context.onResolve({ filter: /\?raw$/ }, (args) => ({
      namespace: 'jm-raw-file',
      path: resolve(args.resolveDir, args.path.slice(0, -4)),
    }));
    context.onLoad({ filter: /.*/, namespace: 'jm-raw-file' }, (args) => ({
      contents: `export default ${JSON.stringify(readFileSync(args.path, 'utf8'))};`,
      loader: 'js',
    }));
  },
};

function typecheck() {
  const result = spawnSync('tsc', ['--noEmit', '--pretty', 'false'], {
    cwd: packageRoot,
    stdio: 'inherit',
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    return false;
  }

  return true;
}

async function buildShowcase() {
  if (!typecheck()) return;

  const registry = readRegistry();
  const catalog = assertCatalog(deriveCatalog(registry), registry);

  rmSync(distDirectory, { force: true, recursive: true });
  mkdirSync(distDirectory, { recursive: true });

  if (!existsSync(showcaseEntry)) {
    console.log('No showcase/index.tsx yet; source typecheck passed.');
    return;
  }

  await build({
    absWorkingDir: packageRoot,
    assetNames: 'assets/[name]-[hash]',
    bundle: true,
    entryPoints: [relative(packageRoot, showcaseEntry)],
    format: 'iife',
    loader: {
      '.css': 'css',
      '.js': 'js',
      '.jsx': 'jsx',
      '.png': 'file',
      '.svg': 'file',
      '.ts': 'ts',
      '.tsx': 'tsx',
      '.webp': 'file',
      '.woff': 'file',
      '.woff2': 'file',
    },
    outfile: javascriptOutput,
    platform: 'browser',
    plugins: [rawImportPlugin],
    sourcemap: false,
    target: 'es2022',
    define: {
      __JM_CATALOG__: JSON.stringify(catalog),
    },
  });

  const cssLink = existsSync(cssOutput) ? '<link rel="stylesheet" href="./showcase.css">' : '';
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>JM design system</title>
    ${cssLink}
  </head>
  <body>
    <div id="root"></div>
    <script src="./showcase.js"></script>
  </body>
</html>
`;

  writeFileSync(join(distDirectory, 'index.html'), html);
  console.log(`Built showcase to ${distDirectory}`);
}

await buildShowcase();
