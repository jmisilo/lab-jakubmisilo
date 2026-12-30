import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

import { readRegistry } from '@labjm/styles/catalog';

import { buildSite } from '../build.mjs';

test('documented imports resolve to the shared styles package', () => {
  const registry = readRegistry();
  assert.equal(import.meta.resolve(registry.name), import.meta.resolve('@labjm/styles'));
  assert.equal(
    import.meta.resolve(registry.exports.styles.import),
    import.meta.resolve('@labjm/styles/styles.css'),
  );
  assert.equal(
    import.meta.resolve(registry.exports.tokens.import),
    import.meta.resolve('@labjm/styles/tokens.css'),
  );
});

test('the published directory contains the reference and every local asset', async (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'jm-reference-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  await buildSite(directory);
  const index = pathToFileURL(join(directory, 'index.html'));
  const html = readFileSync(index, 'utf8');
  function asset(relative, base = index) {
    const url = new URL(relative, base);
    assert.ok(url.href.startsWith(new URL('./', index).href), relative);
    assert.ok(existsSync(url), relative);
    return url;
  }
  const css = asset(html.match(/href="([^"]+\.css)"/)[1]);
  const script = asset(html.match(/src="([^"]+\.js)"/)[1]);
  const styles = readFileSync(css, 'utf8');
  const fonts = [...styles.matchAll(/url\(["']?([^"')]+\.woff2)/g)];
  assert.equal(fonts.length, 3);
  for (const [, font] of fonts) asset(font, css);
  assert.match(styles, /--jm-color-status-healthy:/);
  const source = readFileSync(script, 'utf8');
  asset(source.match(/"(\.\/assets\/[^"]+\.webp)"/)[1]);
  assert.match(source, /LabStatusExample/);
  assert.match(source, /--jm-color-status-healthy/);
});
