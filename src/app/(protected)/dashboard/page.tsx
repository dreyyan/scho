'use client';

import { CheckCircle2, CheckSquare2, Inbox, Loader2 } from 'lucide-react';

import QuickCapture from '@/components/ui/dashboard/QuickCapture';
import StatCard from '@/components/ui/dashboard/StatCard';
import useDashboardStats from '@/hooks/useDashboardStats';
import EmptyState from '@/components/ui/EmptyState';
import UpNext from '@/components/ui/dashboard/UpNext';

export default function Dashboard() {
  const { stats, isLoading, error, retry, incrementInboxItems, updateTaskCompletion } =
    useDashboardStats();

  if (isLoading) {
    return (
      <EmptyState description='Loading dashboard...' icon={Loader2} iconClassName='animate-spin' />
    );
  }

  if (error) {
    return (
      <EmptyState
        title='Failed to load dashboard'
        description={error}
        variant='error'
        action={{
          label: 'Try again',
          onClick: retry,
        }}
      />
    );
  }

  return (
    <div className='space-y-6'>
      <h1 className='text-gray-700 font-bold'>Dashboard</h1>

      <div className='flex justify-between gap-x-4'>
        <StatCard icon={Inbox} value={stats.inboxItems} label='Inbox items' />
        <StatCard icon={CheckSquare2} value={stats.activeTasks} label='Active tasks' />
        <StatCard icon={CheckCircle2} value={stats.completedTasks} label='Completed tasks' />
      </div>

      <QuickCapture onCapture={incrementInboxItems} />

      <UpNext onToggle={updateTaskCompletion} />
    </div>
  );
}
