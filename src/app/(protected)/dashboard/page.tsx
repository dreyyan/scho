'use client';

import { Loader2 } from 'lucide-react';

import useDashboardStats from '@/hooks/useDashboardStats';
import UpNext from '@/components/ui/dashboard/UpNext';
import QuickCapture from '@/components/ui/dashboard/QuickCapture';
import StatCard from '@/components/ui/dashboard/StatCard';
import EmptyState from '@/components/ui/EmptyState';
import TaskProgress from '@/components/ui/dashboard/TaskProgress';
import QuickActions from '@/components/ui/dashboard/QuickActions';

import { STAT_CARDS_DATA } from '@/lib/constants/dashboard';

export default function Dashboard() {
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
      <h1 className='text-gray-700'>Dashboard</h1>
      <div className='stack grid grid-cols-1 xl:grid-cols-2 gap-x-8'>
        {/* Left Section */}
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
        {/* Right Section */}
        <div className='stack'>
          <TaskProgress tasksCompleted={stats.completedTasks} totalTasks={totalTasks} />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
