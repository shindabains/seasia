import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getCountryHomepageRewrite,
  getRequestCountryCode,
} from './countryHomepage';

describe('getRequestCountryCode', () => {
  it('reads and normalizes common deployment country headers', () => {
    assert.equal(
      getRequestCountryCode(new Headers({ 'x-vercel-ip-country': 'us' })),
      'US',
    );
    assert.equal(
      getRequestCountryCode(new Headers({ 'cf-ipcountry': 'CA' })),
      'CA',
    );
    assert.equal(
      getRequestCountryCode(
        new Headers({ 'cloudfront-viewer-country': 'IN' }),
      ),
      'IN',
    );
    assert.equal(
      getRequestCountryCode(new Headers({ 'x-country-code': 'US, CA' })),
      'US',
    );
  });

  it('ignores unknown and malformed country values', () => {
    assert.equal(
      getRequestCountryCode(new Headers({ 'cf-ipcountry': 'XX' })),
      null,
    );
    assert.equal(
      getRequestCountryCode(
        new Headers({ 'x-country-code': 'United States' }),
      ),
      null,
    );
  });
});

describe('getCountryHomepageRewrite', () => {
  it('rewrites the homepage to /us for confirmed US traffic', () => {
    assert.equal(
      getCountryHomepageRewrite(
        '/',
        new Headers({ 'cloudfront-viewer-country': 'US' }),
      ),
      '/us',
    );
  });

  it('keeps the current homepage for non-US or unknown traffic', () => {
    assert.equal(
      getCountryHomepageRewrite(
        '/',
        new Headers({ 'cloudfront-viewer-country': 'GB' }),
      ),
      null,
    );
    assert.equal(getCountryHomepageRewrite('/', new Headers()), null);
  });

  it('does not rewrite other routes', () => {
    assert.equal(
      getCountryHomepageRewrite(
        '/contact',
        new Headers({ 'cloudfront-viewer-country': 'US' }),
      ),
      null,
    );
  });
});
