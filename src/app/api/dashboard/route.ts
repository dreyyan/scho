import { NextResponse } from 'next/server';

import { logger } from '@/lib/logger';
import { requireUserId } from '@/lib/auth/require-user-id';
import { getDashboardStats } from '@/server/dashboard';

/**
 ** GET — Retrieve the user's dashboard statistics.
 *
 * @returns a JSON response of the user's dashboard statistics.
 */
export async function GET() {
  const authResult = await requireUserId();

  if (authResult instanceof NextResponse) return authResult;
  const userId = authResult;

  try {
    const dashboardStats = await getDashboardStats(userId);

    return NextResponse.json(
      {
        message: 'Dashboard statistics retrieved successfully.',
        data: { dashboardStats },
      },
      { status: 200 },
    );
  } catch (err: unknown) {
    // Log unexpected dashboard statistics errors.
    logger.error('Retrieving dashboard statistics failed: ', err);

    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
