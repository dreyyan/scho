import { NextResponse } from 'next/server';

import { logger } from '@/lib/logger';
import { requireUserId } from '@/lib/auth/require-user-id';
import { listUpcomingTasks } from '@/server/task';

/**
 ** GET — Retrieve the user's upcoming tasks.
 *
 * @returns a JSON response of the user's upcoming tasks.
 */
export async function GET() {
  const authResult = await requireUserId();

  if (authResult instanceof NextResponse) return authResult;
  const userId = authResult;

  try {
    const upcomingTasks = await listUpcomingTasks(userId);

    return NextResponse.json(
      {
        message: 'Upcoming tasks retrieved successfully.',
        data: { upcomingTasks },
      },
      { status: 200 },
    );
  } catch (err: unknown) {
    // Log unexpected upcoming tasks retrieval errors.
    logger.error('Retrieving upcoming tasks failed: ', err);

    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
