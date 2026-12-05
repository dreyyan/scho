'use client';

import { useEffect, useState } from 'react';

import * as dashboardApi from '@/lib/api-client/dashboard';
import { logger } from '@/lib/logger';
import { getErrorMessage } from '@/lib/utils/error';

import type { DashboardStats } from '@/types/dashboard';

/**
 * Provides access to the user's dashboard statistics.
 *
 * @returns The user's dashboard statistics, loading and error state, retry function, inbox count updater, and task completion update.
 */
export default function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats>({
    inboxItems: 0,
    activeTasks: 0,
    completedTasks: 0,
  });

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [reloadKey, setReloadKey] = useState(0);

  // Retrieve the user's stats from the backend.
  useEffect(() => {
    let ignore = false;

    const fetchStatistics = async () => {
      try {
        const fetchedStats = await dashboardApi.getDashboardStats();
        if (!ignore) setStats(fetchedStats);
      } catch (err: unknown) {
        if (!ignore) {
          logger.error('Failed to retrieve dashboard statistics: ', err);
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchStatistics();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setError(null);
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  /**
   * Represents the user's total tasks.
   */
  const totalTasks = stats.activeTasks + stats.completedTasks;

  /**
   * Increments the current inbox items count in local state.
   */
  const incrementInboxItems = () => {
    setStats((prev) => ({ ...prev, inboxItems: prev.inboxItems + 1 }));
  };

  /**
   * Moves one task between the active and completed counts in local state.
   *
   * @param isCompleted - The task's new completion state.
   */
  const updateTaskCompletion = (isCompleted: boolean) => {
    const delta = isCompleted ? 1 : -1;

    setStats((prev) => ({
      ...prev,
      activeTasks: prev.activeTasks - delta,
      completedTasks: prev.completedTasks + delta,
    }));
  };

  return { stats, isLoading, error, retry, totalTasks, incrementInboxItems, updateTaskCompletion };
}
