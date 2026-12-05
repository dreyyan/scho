import 'server-only';

import { Prisma } from '@/generated/prisma/client';

import { UPCOMING_TASKS_LIMIT } from '@/lib/constants/dashboard';
import { prisma } from '@/lib/prisma';
import { TASK_SELECT } from '@/lib/selects/task';

import { TaskFormData, UpdateTaskFormData } from '@/types/task';

/**
 * Retrieve the user's tasks from the database.
 *
 * @param userId - The user's ID.
 * @returns The user's tasks.
 */
export async function listTasks(userId: string) {
  return prisma.task.findMany({
    where: {
      userId,
    },
    select: TASK_SELECT,
  });
}

/**
 * Retrieve the user's upcoming tasks (incomplete tasks, soonest deadline first) from the database.
 *
 * @param userId - The user's ID.
 * @returns The user's upcoming tasks.
 */
export async function listUpcomingTasks(userId: string) {
  return prisma.task.findMany({
    where: {
      userId,
      isCompleted: false,
    },
    select: TASK_SELECT,
    orderBy: [{ deadline: { sort: 'asc', nulls: 'last' } }, { createdAt: 'asc' }],
    take: UPCOMING_TASKS_LIMIT,
  });
}

/**
 * Create a task for the user in the database.
 *
 * @param userId - The user's ID.
 * @param data - The form data for the new task.
 * @returns The new task.
 */
export async function createTask(userId: string, data: TaskFormData) {
  const { title, deadline } = data;

  return await prisma.task.create({
    data: {
      userId,
      title,
      deadline,
    },
    select: TASK_SELECT,
  });
}

/**
 * Update a user's task in the database.
 *
 * @param userId - The user's ID.
 * @param taskId - The task's ID.
 * @param data - THe form data for the updated task.
 * @returns The updated task.
 */
export async function updateTask(userId: string, taskId: string, data: UpdateTaskFormData) {
  const { title, isCompleted, deadline } = data;

  try {
    return await prisma.task.update({
      where: {
        id: taskId,
        userId,
      },
      data: {
        title,
        isCompleted,
        deadline,
      },
      select: TASK_SELECT,
    });
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      return null;
    }

    throw err;
  }
}

/**
 * Delete a user's task from the database.
 *
 * @param userId - THe user's ID;
 * @param taskId - The task's ID.
 * @returns True or false, depending on whether the operation succeeded.
 */
export async function deleteTask(userId: string, taskId: string): Promise<boolean> {
  try {
    await prisma.task.delete({
      where: {
        id: taskId,
        userId,
      },
    });

    return true;
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      return false;
    }

    throw err;
  }
}
