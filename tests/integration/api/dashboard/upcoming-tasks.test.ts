import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { Session } from 'next-auth';
import { auth } from '@/auth';

import { prisma } from '@/lib/prisma';

import { GET } from '@/app/api/dashboard/upcoming-tasks/route';

import { DASHBOARD_API_URL, UPCOMING_TASKS_LIMIT } from '@/lib/constants/dashboard';

import { generateRandomEmail } from '../../../helpers/generateRandomEmail';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
const mockAuth = vi.mocked(auth as () => Promise<Session | null>);

/**
 * Call the route and return only the titles, in the order the API returned them.
 */
const getUpcomingTaskTitles = async (): Promise<string[]> => {
  const response = await GET();
  const result = await response.json();
  return result.data.upcomingTasks.map((task: { title: string }) => task.title);
};

describe(`GET ${DASHBOARD_API_URL}/upcoming-tasks`, () => {
  let testUserId: string;
  let otherUserId: string;

  beforeAll(async () => {
    const user = await prisma.user.create({
      data: { email: generateRandomEmail('upcoming'), passwordHash: 'x' },
    });
    testUserId = user.id;

    const otherUser = await prisma.user.create({
      data: { email: generateRandomEmail('other'), passwordHash: 'x' },
    });
    otherUserId = otherUser.id;

    // An active task with the earliest possible deadline, so it would show up first if not filtered out.
    await prisma.task.create({
      data: { userId: otherUserId, title: 'Not yours', deadline: new Date('2000-01-01') },
    });
  });

  beforeEach(async () => {
    vi.resetAllMocks();
    mockAuth.mockResolvedValue({
      user: { id: testUserId },
      expires: '2026-12-31T00:00:00.000Z',
    });

    // Start every test with no tasks, so each test controls its own data.
    await prisma.task.deleteMany({ where: { userId: testUserId } });
  });

  afterAll(async () => {
    await prisma.task.deleteMany({ where: { userId: { in: [testUserId, otherUserId] } } });
    await prisma.user.deleteMany({ where: { id: { in: [testUserId, otherUserId] } } });
  });

  it('rejects an unauthorized user', async () => {
    mockAuth.mockResolvedValue(null);

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(401);
    expect(result.error).toBe('Unauthorized.');
  });

  it('returns an empty list when the user has no active tasks', async () => {
    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result.message).toBe('Upcoming tasks retrieved successfully.');
    expect(result.data.upcomingTasks).toEqual([]);
  });

  it("excludes completed tasks and other users' tasks", async () => {
    await prisma.task.createMany({
      data: [
        { userId: testUserId, title: 'Active' },
        { userId: testUserId, title: 'Completed', isCompleted: true },
      ],
    });

    expect(await getUpcomingTaskTitles()).toEqual(['Active']);
  });

  it('orders tasks by the earliest deadline first', async () => {
    await prisma.task.createMany({
      data: [
        { userId: testUserId, title: 'Third', deadline: new Date('2030-03-01') },
        { userId: testUserId, title: 'First', deadline: new Date('2030-01-01') },
        { userId: testUserId, title: 'Second', deadline: new Date('2030-02-01') },
      ],
    });

    expect(await getUpcomingTaskTitles()).toEqual(['First', 'Second', 'Third']);
  });

  it('puts tasks without a deadline last', async () => {
    await prisma.task.createMany({
      data: [
        { userId: testUserId, title: 'No deadline' },
        { userId: testUserId, title: 'Has deadline', deadline: new Date('2030-01-01') },
      ],
    });

    expect(await getUpcomingTaskTitles()).toEqual(['Has deadline', 'No deadline']);
  });

  it('orders tasks with the same deadline by creation date, oldest first', async () => {
    const deadline = new Date('2030-01-01');

    // Set createdAt explicitly: rows inserted together can share a timestamp.
    await prisma.task.createMany({
      data: [
        { userId: testUserId, title: 'Newer', deadline, createdAt: new Date('2026-01-02') },
        { userId: testUserId, title: 'Older', deadline, createdAt: new Date('2026-01-01') },
      ],
    });

    expect(await getUpcomingTaskTitles()).toEqual(['Older', 'Newer']);
  });

  it(`returns at most ${UPCOMING_TASKS_LIMIT} tasks`, async () => {
    await prisma.task.createMany({
      data: Array.from({ length: UPCOMING_TASKS_LIMIT + 2 }, (_, i) => ({
        userId: testUserId,
        title: `Task ${i}`,
      })),
    });

    expect(await getUpcomingTaskTitles()).toHaveLength(UPCOMING_TASKS_LIMIT);
  });
});
