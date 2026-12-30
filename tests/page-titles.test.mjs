import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = fileURLToPath(new URL('../app/', import.meta.url));
// Language switch stubs that send the visitor to the home page.
const stubs = new Set(['en', 'bn']);

function routes(dir = app, found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) routes(path.join(dir, e.name), found);
    else if (e.name === 'page.tsx') found.push(path.relative(app, dir));
  }
  return found;
}

// Read one string field from the metadata a route defines itself, not one it inherits.
function own(route, field) {
  for (const name of ['page.tsx', 'layout.tsx']) {
    const file = path.join(app, route, name);
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, 'utf8');
    const at = src.indexOf('export const metadata');
    if (at < 0) continue;
    const body = src.slice(at);
    const text = String.raw`\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")`;
    const literal = body.match(new RegExp(`\\b${field}:${text}`));
    if (literal) return literal[1].slice(1, -1);
    if (new RegExp(`\\b${field},`).test(body)) {
      const named = src.match(new RegExp(`const ${field} =${text}`));
      if (named) return named[1].slice(1, -1);
    }
  }
  return null;
}

const fixed = routes().filter((r) => !r.includes('[') && !stubs.has(r));

for (const field of ['title', 'description']) {
  test(`every fixed page has its own ${field}`, () => {
    const seen = new Map();
    for (const route of fixed) {
      const value = own(route, field);
      assert.ok(value, `/${route} has no ${field} of its own, so it repeats its parent's`);
      assert.ok(!seen.has(value), `/${route} repeats the ${field} of /${seen.get(value)}`);
      seen.set(value, route);
    }
  });
}

test('Bangla and English hub pages point at each other', () => {
  for (const hub of ['blog', 'research']) {
    for (const route of [hub, `bn/${hub}`]) {
      const src = fs.readFileSync(path.join(app, route, 'page.tsx'), 'utf8');
      assert.ok(src.includes('en: `${siteUrl}/' + hub + '/`'), `/${route} does not name the English page`);
      assert.ok(src.includes('bn: `${siteUrl}/bn/' + hub + '/`'), `/${route} does not name the Bangla page`);
    }
  }
});
