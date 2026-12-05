import { CheckCircle2, CheckSquare2, Inbox } from 'lucide-react';
import type { StatCardData } from '@/types/dashboard';

const UPCOMING_TASKS_LIMIT = 3;
const DASHBOARD_API_URL = '/api/dashboard';

const STAT_CARDS_DATA: StatCardData[] = [
  { key: 'inboxItems', label: 'Inbox items', shortLabel: 'Inbox', icon: Inbox },
  { key: 'activeTasks', label: 'Active tasks', shortLabel: 'Active', icon: CheckSquare2 },
  { key: 'completedTasks', label: 'Completed tasks', shortLabel: 'Completed', icon: CheckCircle2 },
];

export { UPCOMING_TASKS_LIMIT, DASHBOARD_API_URL, STAT_CARDS_DATA };
