import { LoaderCircle } from 'lucide-react';

import ProgressBar from '@/components/ui/ProgressBar';

import { getCompletionPercent } from '@/lib/utils/task';

interface TaskProgressProps {
  tasksCompleted: number;
  totalTasks: number;
}

export default function TaskProgress({ tasksCompleted, totalTasks }: TaskProgressProps) {
  const percent = getCompletionPercent(tasksCompleted, totalTasks);

  return (
    <section className='card'>
      <header className='card-header'>
        <LoaderCircle className='icon' />
        <h2>Task progress</h2>
      </header>

      <div className='flex flex-col gap-y-1'>
        <span className='text-metric'>{percent}%</span>
        <ProgressBar percent={percent} />
        <span className='text-xs sm:text-sm'>
          <b>{tasksCompleted}</b> of <b>{totalTasks}</b> task{totalTasks !== 1 ? 's' : ''} completed
        </span>
      </div>
    </section>
  );
}
