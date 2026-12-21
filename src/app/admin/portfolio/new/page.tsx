import { redirect } from 'next/navigation';

import { getAdminPortfolioAliasTarget } from '@/lib/utils/portfolioRouteAliases';

export default function AdminPortfolioNewAliasPage() {
  redirect(getAdminPortfolioAliasTarget('new'));
}
