import 'server-only';

import { prisma } from '@/lib/prisma';
import { DashboardStats } from '@/types/dashboard';

/**
 * Retrieve the user's dashboard statistics from the database.
 *
 * @param userId - The user's ID.
 * @returns The user's dashboard statistics.
 */
export async function getDashboardStats(userId: string): Promise<DashboardStats> {
  const [inboxItems, activeTasks, completedTasks] = await Promise.all([
    prisma.inboxItem.count({
      where: { userId },
    }),
    prisma.task.count({
      where: { userId, isCompleted: false },
    }),
    prisma.task.count({
      where: { userId, isCompleted: true },
    }),
  ]);

  return { inboxItems, activeTasks, completedTasks };
}
