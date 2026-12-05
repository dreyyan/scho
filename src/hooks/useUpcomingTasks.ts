'use client';

import { useEffect, useState } from 'react';

import * as dashboardApi from '@/lib/api-client/dashboard';
import * as taskApi from '@/lib/api-client/task';
import { logger } from '@/lib/logger';
import { getErrorMessage } from '@/lib/utils/error';

import type { TaskResponse } from '@/types/task';

/**
 * Provides access to upcoming tasks.
 *
 * @returns The user's upcoming tasks, loading and error state, retry function, and toggle upcoming task function.
 */
export default function useUpcomingTasks() {
  const [upcomingTasks, setUpcomingTasks] = useState<TaskResponse[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [reloadKey, setReloadKey] = useState(0);

  // Retrieve the user's upcoming tasks from the backend.
  useEffect(() => {
    let ignore = false;

    const fetchUpcomingTasks = async () => {
      try {
        const fetchedUpcomingTasks = await dashboardApi.getUpcomingTasks();
        if (!ignore) setUpcomingTasks(fetchedUpcomingTasks);
      } catch (err: unknown) {
        if (!ignore) {
          logger.error('Failed to retrieve upcoming tasks: ', err);
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchUpcomingTasks();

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
   * Optimistically updates an upcoming task's `isCompleted` in local state, then saves it to the server.
   *
   * @param id - The upcoming task's ID.
   * @param isCompleted - The upcoming task's `isCompleted` field.
   * @throws If the request fails; the optimistic update is reverted.
   */
  const toggleUpcomingTask = async (id: string, isCompleted: boolean) => {
    const prevUpcomingTask = upcomingTasks.find((task) => task.id === id);

    if (!prevUpcomingTask) return;

    try {
      // Update the UI immediately (optimistic update).
      setUpcomingTasks((prevUpcomingTasks) =>
        prevUpcomingTasks.map((task) => (task.id === id ? { ...task, isCompleted } : task)),
      );

      await taskApi.editTask(id, { isCompleted });
    } catch (err: unknown) {
      // Revert the UI update if the request fails.
      setUpcomingTasks((prevUpcomingTasks) =>
        prevUpcomingTasks.map((upcomingTask) =>
          upcomingTask.id === id
            ? { ...upcomingTask, isCompleted: prevUpcomingTask.isCompleted }
            : upcomingTask,
        ),
      );

      throw err;
    }
  };

  return { upcomingTasks, isLoading, error, retry, toggleUpcomingTask };
}
