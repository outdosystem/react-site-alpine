import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, buildRouteUrl, PAGE_TITLES } from './navigation';

test('parseRoute resolves all four corporate pages accurately', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home', serviceId: null, sectionHash: null });
  assert.deepEqual(parseRoute('/about'), { page: 'about', serviceId: null, sectionHash: null });
  assert.deepEqual(parseRoute('/about-us/'), { page: 'about', serviceId: null, sectionHash: null });
  assert.deepEqual(parseRoute('/services'), { page: 'services', serviceId: null, sectionHash: null });
  assert.deepEqual(parseRoute('/contact'), { page: 'contact', serviceId: null, sectionHash: null });
  assert.deepEqual(parseRoute('/contact-us'), { page: 'contact', serviceId: null, sectionHash: null });
});

test('parseRoute extracts service query parameters and section hashes', () => {
  assert.deepEqual(parseRoute('/contact', '?service=eld-compliance'), {
    page: 'contact',
    serviceId: 'eld-compliance',
    sectionHash: null,
  });

  assert.deepEqual(parseRoute('/services', '', '#gps-fleet-tracking'), {
    page: 'services',
    serviceId: null,
    sectionHash: 'gps-fleet-tracking',
  });
});

test('parseRoute falls back cleanly to home for unknown paths', () => {
  assert.equal(parseRoute('/unknown-route').page, 'home');
});

test('buildRouteUrl composes clean URLs with optional service query and hash', () => {
  assert.equal(buildRouteUrl('home'), '/');
  assert.equal(buildRouteUrl('about'), '/about');
  assert.equal(buildRouteUrl('services', { sectionHash: 'ifta-fuel-analytics' }), '/services#ifta-fuel-analytics');
  assert.equal(buildRouteUrl('contact', { serviceId: 'vehicle-diagnostics' }), '/contact?service=vehicle-diagnostics');
});

test('every page has a descriptive SEO document title', () => {
  for (const key of ['home', 'about', 'services', 'contact'] as const) {
    assert.ok(PAGE_TITLES[key].includes('AlpineEldSolutions'));
  }
});
