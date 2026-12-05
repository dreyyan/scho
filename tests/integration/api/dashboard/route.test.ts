import { afterAll, beforeEach, beforeAll, describe, expect, it, vi } from 'vitest';
import * as argon2 from 'argon2';

import { Session } from 'next-auth';
import { auth } from '@/auth';

import { prisma } from '@/lib/prisma';

import { GET } from '@/app/api/dashboard/route';

import { validLoginData } from '../../../fixtures/auth';
import { DASHBOARD_API_URL } from '@/lib/constants/dashboard';

import { generateRandomEmail } from '../../../helpers/generateRandomEmail';

const testLoginData = {
  ...validLoginData,
  email: generateRandomEmail('dashboard'),
};

vi.mock('@/auth', () => ({ auth: vi.fn() }));
const mockAuth = vi.mocked(auth as () => Promise<Session | null>);

describe(`GET ${DASHBOARD_API_URL}`, () => {
  let testUserId: string;
  let otherUserId: string;

  beforeAll(async () => {
    const user = await prisma.user.create({
      data: {
        email: testLoginData.email,
        passwordHash: await argon2.hash(testLoginData.password, {
          type: argon2.argon2id,
        }),
      },
    });

    testUserId = user.id;

    const otherUser = await prisma.user.create({
      data: {
        email: generateRandomEmail('other'),
        passwordHash: 'x',
      },
    });

    otherUserId = otherUser.id;

    await prisma.task.create({
      data: {
        userId: otherUserId,
        title: 'Not yours',
      },
    });

    await prisma.task.createMany({
      data: [
        { userId: testUserId, title: 'Active task' },
        { userId: testUserId, title: 'Completed task 1', isCompleted: true },
        { userId: testUserId, title: 'Completed task 2', isCompleted: true },
      ],
    });

    await prisma.inboxItem.createMany({
      data: [
        { userId: testUserId, content: 'My inbox item' },
        { userId: otherUserId, content: 'Not yours' },
      ],
    });
  });

  beforeEach(() => {
    vi.resetAllMocks();

    mockAuth.mockResolvedValue({
      user: {
        id: testUserId,
      },
      expires: '2026-12-31T00:00:00.000Z',
    });
  });

  afterAll(async () => {
    if (!testUserId) return;

    await prisma.task.deleteMany({
      where: { userId: testUserId },
    });

    await prisma.task.deleteMany({
      where: { userId: otherUserId },
    });

    await prisma.inboxItem.deleteMany({
      where: { userId: { in: [testUserId, otherUserId] } },
    });

    await prisma.user.delete({
      where: { id: testUserId },
    });

    await prisma.user.delete({
      where: { id: otherUserId },
    });
  });

  it("returns the user's dashboard statistics successfully", async () => {
    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result.message).toBe('Dashboard statistics retrieved successfully.');
    expect(result.data.dashboardStats).toEqual({
      inboxItems: 1,
      activeTasks: 1,
      completedTasks: 2,
    });
  });

  it('rejects an unauthorized user', async () => {
    mockAuth.mockResolvedValue(null);

    const response = await GET();
    const result = await response.json();

    expect(response.status).toBe(401);
    expect(result.error).toBe('Unauthorized.');
  });
});
