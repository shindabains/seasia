const COUNTRY_HEADER_NAMES = [
  'x-vercel-ip-country',
  'cf-ipcountry',
  'cloudfront-viewer-country',
  'fastly-client-country-code',
  'x-appengine-country',
  'x-country-code',
  'x-client-country',
  'x-geo-country',
] as const;

const UNKNOWN_COUNTRY_CODES = new Set([
  'A1',
  'A2',
  'AP',
  'EU',
  'T1',
  'XX',
  'ZZ',
]);

type CountryHeaders = Pick<Headers, 'get'>;

function normalizeCountryCode(value: string | null) {
  if (!value) return null;

  const countryCode = value.split(',')[0].trim().toUpperCase();

  if (!/^[A-Z]{2}$/.test(countryCode)) return null;
  if (UNKNOWN_COUNTRY_CODES.has(countryCode)) return null;

  return countryCode;
}

export function getRequestCountryCode(headers: CountryHeaders) {
  for (const headerName of COUNTRY_HEADER_NAMES) {
    const countryCode = normalizeCountryCode(headers.get(headerName));

    if (countryCode) return countryCode;
  }

  return null;
}

export function getCountryHomepageRewrite(
  pathname: string,
  headers: CountryHeaders,
) {
  if (pathname !== '/') return null;

  return getRequestCountryCode(headers) === 'US' ? '/us' : null;
}
