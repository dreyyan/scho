import { LoaderCircle } from 'lucide-react';
import ProgressBar from '../ProgressBar';

interface TaskProgressProps {
  tasksCompleted: number;
  totalTasks: number;
}

export default function TaskProgress({ tasksCompleted, totalTasks }: TaskProgressProps) {
  let percent;
  if (totalTasks === 0) percent = 0;
  else percent = Math.round((tasksCompleted / totalTasks) * 100);
  percent = Math.min(100, Math.max(0, percent));

  return (
    <div className='space-y-1'>
      <header className='flex items-center gap-x-2'>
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
