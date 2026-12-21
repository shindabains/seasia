import { redirect } from 'next/navigation';

import { getAdminPortfolioAliasTarget } from '@/lib/utils/portfolioRouteAliases';

interface AdminPortfolioDetailAliasPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AdminPortfolioDetailAliasPage({
  params,
}: AdminPortfolioDetailAliasPageProps) {
  const { id } = await params;
  redirect(getAdminPortfolioAliasTarget(id));
}
