import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { build, context } from 'esbuild';

import { assertCatalog, deriveCatalog, readRegistry } from '@labjm/design-system/catalog';

const root = import.meta.dirname;
const publicDir = join(root, 'public');
const packageRoot = dirname(fileURLToPath(import.meta.resolve('@labjm/design-system/catalog')));

const options = {
  absWorkingDir: root,
  entryPoints: ['src/index.tsx'],
  bundle: true,
  assetNames: 'assets/[name]-[hash]',
  format: 'iife',
  target: 'es2022',
  loader: { '.webp': 'file', '.woff2': 'file' },
  plugins: [
    {
      name: 'jm-reference',
      setup(builder) {
        // The preview and its code panel always read the same example.
        builder.onLoad({ filter: /\.tsx$/ }, ({ path, suffix }) => {
          if (suffix === '?raw') return { contents: readFileSync(path, 'utf8'), loader: 'text' };
        });
        builder.onResolve({ filter: /^virtual:jm-catalog$/ }, ({ path }) => ({
          path,
          namespace: 'jm',
        }));
        builder.onLoad({ filter: /.*/, namespace: 'jm' }, () => {
          const registry = readRegistry();
          const catalog = assertCatalog(deriveCatalog(registry), registry);
          return {
            contents: JSON.stringify(catalog),
            loader: 'json',
            watchFiles: globSync(
              ['registry.json', 'tsconfig.json', 'src/*.{ts,tsx,css}', 'docs/*.md'],
              { cwd: packageRoot },
            ).map((file) => join(packageRoot, file)),
          };
        });
      },
    },
  ],
};

export async function buildSite(directory) {
  const { metafile } = await build({
    ...options,
    outdir: directory,
    entryNames: '[name]-[hash]',
    minify: true,
    metafile: true,
  });
  const [script, { cssBundle }] = Object.entries(metafile.outputs).find(
    ([, output]) => output.entryPoint,
  );
  const html = readFileSync(join(publicDir, 'index.html'), 'utf8')
    .replace('./index.js', './' + basename(script))
    .replace('./index.css', './' + basename(cssBundle));
  writeFileSync(join(directory, 'index.html'), html);
}

if (import.meta.main) {
  if (process.argv.includes('--dev')) {
    const server = await context({ ...options, outdir: publicDir, write: false });
    const { port } = await server.serve({
      servedir: publicDir,
      host: '127.0.0.1',
      port: Number(process.env.PORT ?? 3001),
    });
    console.log(`JM design system at http://127.0.0.1:${port}`);
  } else {
    const dist = join(root, 'dist');
    rmSync(dist, { recursive: true, force: true });
    await buildSite(dist);
    console.log(`Built JM design system at ${dist}`);
  }
}
