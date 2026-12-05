import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

import { logger } from '@/lib/logger';

/**
 * Requires an authenticated user.
 *
 * @returns the authorized user's ID or a NextResponse containing the error message and status.
 */
export async function requireUserId(): Promise<string | NextResponse> {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    return session.user.id;
  } catch (err: unknown) {
    unstable_rethrow(err);
    logger.error('Authentication failed: ', err);

    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
