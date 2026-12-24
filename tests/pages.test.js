import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { before, test } from 'node:test';
import { build } from 'vite';

let documents;
let outputs;

before(async () => {
  const result = await build({ logLevel: 'silent', build: { write: false } });
  outputs = new Set(result.output.map((file) => file.fileName));
  documents = new Map(result.output
    .filter((file) => file.type === 'asset' && file.fileName.endsWith('.html'))
    .map((file) => [file.fileName, String(file.source)]));
});

test('emits real subpage documents with breadcrumbs, parent links, and the correct active navigation', () => {
  for (const route of ['/', '/labs/', '/learning/', '/teacher-support/', '/gallery/', '/about/', '/contact/']) {
    const html = documents.get(`${route.slice(1)}index.html`);
    assert.ok(html, `Missing production route: ${route}`);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route} needs one main heading`);
    assert.ok(!html.includes('<!-- site:'), `Unexpanded shared layout on ${route}`);
    const navigation = html.match(/<nav class="primary-nav"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(navigation, `Missing shared navigation on ${route}`);
    assert.equal((navigation.match(/aria-current="page"/g) || []).length, 1);
    const activeHref = navigation.match(/href="([^"]+)" aria-current="page"/)?.[1];
    assert.equal(new URL(activeHref, 'https://webster.example').pathname, route, `Wrong active page on ${route}`);
    if (route !== '/') {
      assert.match(html, /aria-label="Breadcrumb"/);
      assert.match(html, /class="back-link" href="\/"/);
    }
  }
});

test('all generated internal page links, fragments, and assets resolve without an SPA fallback', () => {
  for (const [filename, html] of documents) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs on ${filename}`);
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(match[1], `https://webster.example/${filename}`);
      if (url.origin !== 'https://webster.example') continue;
      const path = decodeURIComponent(url.pathname.slice(1));
      const target = url.pathname.endsWith('/') ? `${path}index.html` : path;
      if (target.endsWith('.html')) {
        assert.ok(documents.has(target), `Broken page link ${match[1]} from ${filename}`);
        if (url.hash) {
          assert.ok(documents.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
            `Broken fragment ${match[1]} from ${filename}`);
        }
      } else {
        assert.ok(outputs.has(target) || existsSync(resolve('public', target)),
          `Missing asset ${match[1]} from ${filename}`);
      }
    }
  }
});

test('keeps full forms, project tabs, team details, and gallery interactions off the concise homepage', () => {
  const home = documents.get('index.html');
  for (const detail of ['id="planner-form"', 'id="program-panel"', 'class="team-grid"', 'id="gallery-dialog"', 'id="faq"']) {
    assert.ok(!home.includes(detail), `Detailed content still on homepage: ${detail}`);
  }
  assert.ok(documents.get('contact/index.html').includes('id="planner-form"'));
  assert.ok(documents.get('learning/index.html').includes('id="program-panel"'));
  assert.ok(documents.get('about/index.html').includes('class="team-grid"'));
  assert.ok(documents.get('gallery/index.html').includes('id="gallery-dialog"'));
});

test('enquiry links land on the brief panel while FAQ links keep their own destination', () => {
  const contact = documents.get('contact/index.html');
  assert.match(contact, /class="brief-panel"[^>]*id="school-brief"[^>]*tabindex="-1"/);
  for (const [filename, html] of documents) {
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      if (match[1] === '#main') continue;
      const url = new URL(match[1], `https://webster.example/${filename}`);
      if (url.pathname !== '/contact/' && url.pathname !== '/contact/index.html') continue;
      assert.ok(url.hash === '#school-brief' || url.hash === '#faq',
        `Contact link misses its intended section: ${match[1]} from ${filename}`);
    }
  }
});

test('keeps homepage motion controls and enhancement assets off the detail pages', () => {
  const home = documents.get('index.html');
  const detailPages = [...documents].filter(([filename]) => filename !== 'index.html').map(([, html]) => html);
  const assets = [...home.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
  const homeOnly = assets.filter((asset) => detailPages.every((html) => !html.includes(`"${asset}"`)));
  assert.ok(homeOnly.some((asset) => asset.endsWith('.js')), 'Homepage enhancement script is not isolated');
  assert.ok(homeOnly.some((asset) => asset.endsWith('.css')), 'Homepage visual styles are not isolated');
  assert.match(home, /id="motion-toggle"[^>]*hidden/);
  for (const html of detailPages) {
    assert.ok(!html.includes('id="motion-toggle"'));
    assert.ok(!html.includes('data-home'));
  }
});
