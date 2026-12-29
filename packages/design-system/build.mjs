import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

const packageRoot = dirname(fileURLToPath(import.meta.url));
const showcaseEntry = join(packageRoot, 'showcase/index.tsx');
const distDirectory = join(packageRoot, 'dist');
const javascriptOutput = join(distDirectory, 'showcase.js');
const cssOutput = join(distDirectory, 'showcase.css');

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
    sourcemap: false,
    target: 'es2022',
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
