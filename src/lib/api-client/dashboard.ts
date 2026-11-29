import type { DashboardStats, GetDashboardStatsResponse } from '@/types/dashboard';
import { throwApiError } from '@/lib/utils/api';

const DASHBOARD_API_URL = `/api/dashboard`;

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
