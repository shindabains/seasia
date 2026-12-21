import { authOptions } from '@/lib/auth/config';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

const PORTFOLIO_ADMIN_ROLES = new Set(['Admin', 'Editor']);

export function unauthorizedResponse(
  message = 'Unauthorized. Please log in.',
  status = 401,
) {
  return NextResponse.json({ error: message }, { status });
}

export async function requirePortfolioAdminSession() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return {
      session: null,
      response: unauthorizedResponse(),
    };
  }

  const role = session.user?.role;
  if (!role || !PORTFOLIO_ADMIN_ROLES.has(role)) {
    return {
      session: null,
      response: unauthorizedResponse(
        'Unauthorized. Only Admin and Editor users can manage portfolios.',
        403,
      ),
    };
  }

  return {
    session,
    response: null,
  };
}
