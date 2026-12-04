import type { TaskResponse } from '@/types/task';
import type { LucideIcon } from 'lucide-react';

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

/**
 * Represents the API response when retrieving the user's upcoming tasks.
 */
export interface GetUpcomingTasksResponse {
  message: string;
  data: {
    upcomingTasks: TaskResponse[];
  };
}

/**
 * Represents a stat card's data.
 */
export type StatCardData = {
  key: keyof DashboardStats;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
};
