import { test, expect } from '@playwright/test';

import { createTask } from '../helpers/task/createTask';
import { getTaskForm } from '../helpers/task/getTaskForm';

test.describe('Dashboard', () => {
  test.describe('when logged out', () => {
    // Start logged out: the config loads a saved session for every test by default.
    test.use({ storageState: { cookies: [], origins: [] } });

    test('redirects to the login page', async ({ page }) => {
      await page.goto('/dashboard');

      await expect(page).toHaveURL(/\/login\/?$/);
    });
  });

  test.describe('when logged in', () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to 'Dashboard' page.
      await page.goto('/dashboard');
      await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
    });

    test('the page loads', async ({ page }) => {
      const inboxItemsStatCard = page.getByText('Inbox items', { exact: true });
      const activeTasksStatCard = page.getByText('Active tasks', { exact: true });
      const completedTasksStatCard = page.getByText('Completed tasks', { exact: true });

      await expect(inboxItemsStatCard).toBeVisible();
      await expect(activeTasksStatCard).toBeVisible();
      await expect(completedTasksStatCard).toBeVisible();

      const quickCaptureButton = page.getByRole('button', { name: 'Capture', exact: true });
      await expect(quickCaptureButton).toBeVisible();

      const upNextTitle = page.getByRole('heading', { name: 'Up next', exact: true });
      await expect(upNextTitle).toBeVisible();

      const taskProgressTitle = page.getByRole('heading', { name: 'Task progress', exact: true });
      await expect(taskProgressTitle).toBeVisible();

      const quickActionsTitle = page.getByRole('heading', { name: 'Quick actions', exact: true });
      await expect(quickActionsTitle).toBeVisible();
    });

    test("clicking the 'New task' quick action button navigates to the 'Tasks' page and opens the 'Add task' form", async ({
      page,
    }) => {
      const newTaskLink = page.getByRole('link', { name: 'New task', exact: true });
      await expect(newTaskLink).toBeVisible();
      await newTaskLink.click();
      await expect(page).toHaveURL('/tasks');

      // Verify that the form is visible.
      const { dialog } = getTaskForm(page, 'Add task', 'Add');
      await expect(dialog).toBeVisible();
    });

    test("clicking the 'Open inbox' quick action button navigates to the 'Inbox' page", async ({
      page,
    }) => {
      const openInboxLink = page.getByRole('link', { name: 'Open inbox', exact: true });
      await expect(openInboxLink).toBeVisible();
      await openInboxLink.click();
      await expect(page).toHaveURL('/inbox');
    });

    test.describe('Quick Capture', () => {
      test("'Capture' button is disabled when there's nothing to capture", async ({ page }) => {
        const captureButton = page.getByRole('button', { name: 'Capture', exact: true });
        await expect(captureButton).toBeVisible();
        await expect(captureButton).toBeDisabled();

        // Verify 'Capture' button is still disabled even if filled with whitespaces.
        const quickCaptureInputField = page.getByPlaceholder("What's on your mind?");
        await quickCaptureInputField.fill(' '.repeat(5));
        await expect(captureButton).toBeDisabled();
      });

      test('successfully captures an inbox item', async ({ page }) => {
        const inboxCount = page
          .getByRole('group', { name: 'Inbox items' })
          .getByTestId('stat-value');
        const before = Number(await inboxCount.textContent());

        const inboxItemTitle = `Test inbox item ${Date.now()}`;
        const quickCaptureInputField = page.getByPlaceholder("What's on your mind?");
        await expect(quickCaptureInputField).toBeVisible();
        await quickCaptureInputField.fill(inboxItemTitle);

        const captureButton = page.getByRole('button', { name: 'Capture', exact: true });
        await expect(captureButton).toBeVisible();
        await expect(captureButton).toBeEnabled();
        await captureButton.click();

        // Verify whether a confirmation dialog opens.
        const inboxItemCreatedConfirmationDialog = page.getByRole('dialog', {
          name: 'Inbox item created',
        });
        await expect(inboxItemCreatedConfirmationDialog).toBeVisible();
        await expect(quickCaptureInputField).toHaveValue('');

        // Verify whether inbox item count increased.
        await expect(inboxCount).toHaveText(String(before + 1));
      });
    });

    test.describe('Up Next', () => {
      let task: { id: string; title: string };

      test.beforeEach(async ({ page, request }) => {
        // 'Up next' only shows the 3 earliest deadlines, and every browser shares one user.
        // A negated timestamp gives each newer task an EARLIER deadline, so this test's task
        // always sorts to the top, even while other workers create tasks in parallel.
        const deadline = new Date(-Date.now()).toISOString();
        task = await createTask(request, `Up next task ${crypto.randomUUID()}`, deadline);

        // The parent beforeEach loaded the dashboard before this task existed.
        await page.reload();
        await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
      });

      test.afterEach(async ({ request }) => {
        // Remove the task so leftover early deadlines don't crowd out future runs.
        await request.delete(`/api/tasks/${task.id}`);
      });

      test('shows a newly created task', async ({ page }) => {
        await expect(page.getByRole('checkbox', { name: `Complete ${task.title}` })).toBeVisible();
      });

      test('ticking a task completes it and updates the stats', async ({ page }) => {
        const checkbox = page.getByRole('checkbox', { name: `Complete ${task.title}` });
        const activeCount = page
          .getByRole('group', { name: 'Active tasks' })
          .getByTestId('stat-value');
        const completedCount = page
          .getByRole('group', { name: 'Completed tasks' })
          .getByTestId('stat-value');

        const activeBefore = Number(await activeCount.textContent());
        const completedBefore = Number(await completedCount.textContent());
        const totalTasks = activeBefore + completedBefore;

        await checkbox.check();
        await expect(checkbox).toBeChecked();

        // Verify the stat cards and the progress section update together.
        await expect(activeCount).toHaveText(String(activeBefore - 1));
        await expect(completedCount).toHaveText(String(completedBefore + 1));
        await expect(
          page.getByText(new RegExp(`^${completedBefore + 1} of ${totalTasks} tasks? completed$`)),
        ).toBeVisible();

        // Verify the completion was saved: completed tasks are excluded from 'Up next'.
        await page.reload();
        await expect(checkbox).toHaveCount(0);
      });
    });
  });
});
