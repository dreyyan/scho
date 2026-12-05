'use client';

import { Loader2 } from 'lucide-react';

import EmptyState from '@/components/ui/EmptyState';
import QuickActions from '@/components/ui/dashboard/QuickActions';
import QuickCapture from '@/components/ui/dashboard/QuickCapture';
import StatCard from '@/components/ui/dashboard/StatCard';
import TaskProgress from '@/components/ui/dashboard/TaskProgress';
import UpNext from '@/components/ui/dashboard/UpNext';

import useDashboardStats from '@/hooks/useDashboardStats';

import { STAT_CARDS_DATA } from '@/lib/constants/dashboard';

export default function DashboardView() {
  const { stats, isLoading, error, retry, totalTasks, incrementInboxItems, updateTaskCompletion } =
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
    <div className='stack'>
      <h1>Dashboard</h1>
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-2 sm:gap-y-3 md:gap-y-4'>
        {/* Left section */}
        <div className='stack'>
          <div className='grid grid-cols-3 gap-2 sm:gap-3 md:gap-4'>
            {STAT_CARDS_DATA.map((statCard) => (
              <StatCard
                key={statCard.key}
                label={statCard.label}
                shortLabel={statCard.shortLabel}
                value={stats[statCard.key]}
                icon={statCard.icon}
              />
            ))}
          </div>
          <QuickCapture onCapture={incrementInboxItems} />
          <UpNext onToggle={updateTaskCompletion} />
        </div>

        {/* Right section */}
        <div className='stack'>
          <TaskProgress tasksCompleted={stats.completedTasks} totalTasks={totalTasks} />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
