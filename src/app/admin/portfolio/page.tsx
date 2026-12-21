import { redirect } from 'next/navigation';

import { getAdminPortfolioAliasTarget } from '@/lib/utils/portfolioRouteAliases';

export default function AdminPortfolioAliasPage() {
  redirect(getAdminPortfolioAliasTarget());
}
