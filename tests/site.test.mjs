import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import * as fc from 'fast-check';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');

describe('Vertice B2B Flagship Build & Hardening Invariants', () => {
  it('builds core static pages with canonical and escaped JSON-LD', () => {
    for (const rel of ['index.html', 'privacy/index.html', 'terms/index.html', 'llms.txt']) {
      assert.ok(existsSync(join(DIST, rel)), `Missing dist/${rel}`);
    }

    const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
    assert.match(indexHtml, /<link rel="canonical" href="https:\/\/[^"]+"/);
    assert.match(indexHtml, /<script type="application\/ld\+json">/);

    // Extract JSON-LD blocks and ensure no raw </script> or < characters exist inside
    const ldBlocks = [...indexHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(ldBlocks.length >= 1);
    for (const match of ldBlocks) {
      assert.doesNotMatch(match[1], /</);
      const parsed = JSON.parse(match[1]);
      if (parsed['@type'] === 'Organization') {
        assert.match(parsed.url, /^https:\/\//);
      }
    }
  });

  it('implements Meta Pixel stub, init, PageView, and consent revoke in BaseLayout', () => {
    const layout = readFileSync(join(ROOT, 'src/layouts/BaseLayout.astro'), 'utf8');
    assert.match(layout, /window\.fbq/);
    assert.match(layout, /window\.fbq\('init',\s*metaPixelId\)/);
    assert.match(layout, /window\.fbq\('track',\s*'PageView'\)/);
    assert.match(layout, /window\.fbq\('consent',\s*'revoke'\)/);
    assert.match(layout, /replace\(\/<\/g,\s*'\\\\u003c'\)/);
  });

  it('configures Nginx CSP for regional GA4 endpoints and Meta Pixel form-action', () => {
    const nginx = readFileSync(join(ROOT, 'deploy/nginx-hardening.conf'), 'utf8');
    assert.match(nginx, /https:\/\/\*\.google-analytics\.com/);
    assert.match(nginx, /https:\/\/\*\.analytics\.google\.com/);
    assert.match(nginx, /https:\/\/www\.googletagmanager\.com/);
    assert.match(nginx, /https:\/\/www\.facebook\.com/);
    assert.match(nginx, /form-action 'self' https:\/\/www\.facebook\.com/);
  });

  it('enforces accessible mobile nav, keyboard consent dialog, FAQ indicator, and print reveal', () => {
    const header = readFileSync(join(ROOT, 'src/components/Header.astro'), 'utf8');
    assert.doesNotMatch(header, /\.v-nav\s*\{\s*display:\s*none;/);

    const footer = readFileSync(join(ROOT, 'src/components/Footer.astro'), 'utf8');
    assert.doesNotMatch(footer, /onclick=/i);
    assert.match(footer, /data-open-consent/);

    const banner = readFileSync(join(ROOT, 'src/components/ConsentBanner.astro'), 'utf8');
    assert.match(banner, /Escape/);
    assert.match(banner, /focus\(/);

    const indexAstro = readFileSync(join(ROOT, 'src/pages/index.astro'), 'utf8');
    assert.match(indexAstro, /summary::-webkit-details-marker/);
    assert.match(indexAstro, /summary::after/);

    const tokensCss = readFileSync(join(ROOT, 'src/styles/tokens.css'), 'utf8');
    assert.match(tokensCss, /@media print[\s\S]*\[data-reveal\]/);
  });

  it('property-tests JSON-LD < escaping against script-breakout payloads', () => {
    const serializeJsonLd = (payload) => JSON.stringify(payload).replace(/</g, '\\u003c');

    fc.assert(
      fc.property(
        fc.string(),
        fc.constantFrom('</script><script>alert(1)</script>', '<!--', '<img src=x>', '</SCRIPT>'),
        (prefix, injection) => {
          const payload = { '@context': 'https://schema.org', name: `${prefix}${injection}` };
          const serialized = serializeJsonLd(payload);
          assert.equal(serialized.includes('<'), false);
          assert.deepEqual(JSON.parse(serialized), payload);
        }
      ),
      { numRuns: 50 }
    );
  });
});
