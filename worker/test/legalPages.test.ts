import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/index.js';
import type { Env } from '../src/types.js';

const env = { BASE_URL: 'https://1stdev.link' } as Env;

test('Legal pages serve canonical crawlable content and do not run client scripts', async () => {
  for (const kind of ['privacy', 'terms']) {
    const response = await app.fetch(new Request('https://1stdev.link/' + kind), env);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') || '', /text\/html/);
    const html = await response.text();
    assert.ok(html.includes('<link rel="canonical" href="https://1stdev.link/' + kind + '?lang=id">'));
    assert.ok(html.includes('application/ld+json'));
    assert.ok(html.includes('2026-11-09'));
    assert.ok(html.includes('support@1stdev.link'));
    assert.ok(!html.includes('<script src='));
  }
});

test('Legal language links override browser preferences and preserve the selected language', async () => {
  for (const kind of ['privacy', 'terms']) {
    const headers = { 'accept-language': 'en-US,en;q=0.9' };
    const english = await (await app.fetch(new Request(`https://1stdev.link/${kind}`, { headers }), env)).text();
    assert.match(english, /<html lang="en">/);
    const switchUrl = english.match(/class="lang" href="([^"]+)"/)?.[1];
    assert.equal(switchUrl, `https://1stdev.link/${kind}?lang=id`);

    const indonesian = await (await app.fetch(new Request(switchUrl!, { headers }), env)).text();
    assert.match(indonesian, /<html lang="id">/);
    assert.ok(indonesian.includes(`<link rel="canonical" href="https://1stdev.link/${kind}?lang=id">`));
    assert.ok(indonesian.includes(`hreflang="id" href="https://1stdev.link/${kind}?lang=id"`));
    assert.ok(indonesian.includes('href="/privacy?lang=id"'));
    assert.ok(indonesian.includes('href="/terms?lang=id"'));

    const returnUrl = indonesian.match(/class="lang" href="([^"]+)"/)?.[1];
    assert.equal(returnUrl, `https://1stdev.link/${kind}?lang=en`);
    const returned = await (await app.fetch(new Request(returnUrl!, { headers: { 'accept-language': 'id-ID' } }), env)).text();
    assert.match(returned, /<html lang="en">/);
  }
});
test('English legal pages have unique language-specific canonical', async () => {
  const response = await app.fetch(new Request('https://1stdev.link/privacy?lang=en'), env);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes('<title>Privacy Policy'));
  assert.ok(html.includes('<link rel="canonical" href="https://1stdev.link/privacy?lang=en">'));
});


test('Both legal pages share responsive reading design and preserve SEO metadata', async () => {
  for (const kind of ['terms', 'privacy']) {
    const response = await app.fetch(new Request('https://1stdev.link/' + kind), env);
    const html = await response.text();
    assert.match(html, /class="hero-layout"/);
    assert.match(html, /class="summary-grid"/);
    assert.match(html, /class="reading-layout"/);
    assert.match(html, /class="mobile-toc"/);
    assert.match(html, /class="contact-banner"/);
    assert.match(html, /@media\(max-width:740px\)/);
    assert.match(html, /href="#section-1"/);
    assert.match(html, /<main id="content"/);
    assert.match(html, /href="mailto:support@1stdev.link"/);
    assert.match(html, /<meta property="og:image"/);
    assert.ok(!html.includes('<script src='));
  }
});
