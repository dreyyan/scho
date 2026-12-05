import type {
  DashboardStats,
  GetDashboardStatsResponse,
  GetUpcomingTasksResponse,
} from '@/types/dashboard';
import type { TaskResponse } from '@/types/task';

import { throwApiError } from '@/lib/utils/api';
import { DASHBOARD_API_URL } from '@/lib/constants/dashboard';

/**
 ** Sends a GET request to retrieve the user's dashboard statistics.
 *
 * @returns The user's dashboard statistics.
 * @throws Error if the request fails.
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  const res = await fetch(DASHBOARD_API_URL);

  if (!res.ok) {
    await throwApiError(res, 'Failed to retrieve dashboard statistics.');
  }

  const result: GetDashboardStatsResponse = await res.json();
  return result.data.dashboardStats;
}

/**
 ** Sends a GET request to retrieve the user's upcoming tasks.
 *
 * @returns The user's upcoming tasks.
 * @throws Error if the request fails.
 */
export async function getUpcomingTasks(): Promise<TaskResponse[]> {
  const res = await fetch(`${DASHBOARD_API_URL}/upcoming-tasks`);

  if (!res.ok) {
    await throwApiError(res, 'Failed to retrieve upcoming tasks.');
  }

  const result: GetUpcomingTasksResponse = await res.json();
  return result.data.upcomingTasks;
}
