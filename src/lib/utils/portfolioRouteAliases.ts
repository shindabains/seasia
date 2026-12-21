export function getAdminPortfolioAliasTarget(segment?: string) {
  if (!segment) {
    return '/admin/portfolios';
  }

  return `/admin/portfolios/${encodeURIComponent(segment)}`;
}

export function getPublicPortfolioAliasTarget(id?: string) {
  if (!id) {
    return '/portfolio';
  }

  return `/portfolio/${encodeURIComponent(id)}`;
}

export function getPortfolioAliasRedirectPath(pathname: string) {
  const normalizedPathname = pathname.replace(/\/+$/, '') || '/';

  if (normalizedPathname === '/admin/portfolio') {
    return getAdminPortfolioAliasTarget();
  }

  if (normalizedPathname.startsWith('/admin/portfolio/')) {
    return normalizedPathname.replace('/admin/portfolio/', '/admin/portfolios/');
  }

  if (normalizedPathname === '/portflios') {
    return getPublicPortfolioAliasTarget();
  }

  if (normalizedPathname === '/portfolios') {
    return getPublicPortfolioAliasTarget();
  }

  if (normalizedPathname.startsWith('/portflios/')) {
    return normalizedPathname.replace('/portflios/', '/portfolio/');
  }

  if (normalizedPathname.startsWith('/portfolios/')) {
    return normalizedPathname.replace('/portfolios/', '/portfolio/');
  }

  return null;
}
