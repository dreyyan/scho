/**
 * Represents the dashboard's statistics data.
 */
export type DashboardStats = {
  inboxItems: number;
  activeTasks: number;
  completedTasks: number;
};

/**
 * Represents the API response when retrieving dashboard statistics.
 */
export interface GetDashboardStatsResponse {
  message: string;
  data: {
    dashboardStats: DashboardStats;
  };
}
