import { LoaderCircle } from 'lucide-react';
import ProgressBar from '../ProgressBar';
import { getCompletionPercent } from '@/lib/utils/task';

interface TaskProgressProps {
  tasksCompleted: number;
  totalTasks: number;
}

export default function TaskProgress({ tasksCompleted, totalTasks }: TaskProgressProps) {
  const percent = getCompletionPercent(tasksCompleted, totalTasks);

  return (
    <div className='space-y-1'>
      <header className='card-header'>
        <LoaderCircle size={16} />
        <h3 className='text-gray-700 font-bold'>Task Progress</h3>
      </header>

      <section
        className='
        card p-4
        flex flex-col
        gap-y-1
      '
      >
        <span className='text-metric'>{percent}%</span>
        <ProgressBar percent={percent} />
        <span className='text-xs'>
          <b>{tasksCompleted}</b> of <b>{totalTasks}</b> task{totalTasks !== 1 ? 's' : ''} completed
        </span>
      </section>
    </div>
  );
}
