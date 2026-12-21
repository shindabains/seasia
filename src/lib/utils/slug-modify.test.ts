import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { NextRequest } from 'next/server';
import { handleCaseRedirect } from './slug-modify';

describe('handleCaseRedirect', () => {
  it('permanently redirects a mixed-case static page to its lowercase path', () => {
    const request = new NextRequest(
      'https://www.seasiainfotech.com/aRtificial-intelligence-consulting',
    );

    const response = handleCaseRedirect(request);

    assert.equal(response?.status, 301);
    assert.equal(
      response?.headers.get('location'),
      'https://www.seasiainfotech.com/artificial-intelligence-consulting',
    );
  });

  it('lowercases dynamic route segments and preserves the query string', () => {
    const request = new NextRequest(
      'https://www.seasiainfotech.com/blog/AI-In-Healthcare?ref=NewsLetter&utm_source=Email',
    );

    const response = handleCaseRedirect(request);

    assert.equal(response?.status, 301);
    assert.equal(
      response?.headers.get('location'),
      'https://www.seasiainfotech.com/blog/ai-in-healthcare?ref=NewsLetter&utm_source=Email',
    );
  });

  it('does not redirect an already lowercase page', () => {
    const request = new NextRequest(
      'https://www.seasiainfotech.com/news/company-update',
    );

    assert.equal(handleCaseRedirect(request), null);
  });

  it('does not rewrite API, framework, or file requests', () => {
    const skippedUrls = [
      'https://www.seasiainfotech.com/api/News',
      'https://www.seasiainfotech.com/_next/Static/chunk.js',
      'https://www.seasiainfotech.com/images/CompanyLogo.svg',
    ];

    for (const url of skippedUrls) {
      assert.equal(handleCaseRedirect(new NextRequest(url)), null);
    }
  });
});
