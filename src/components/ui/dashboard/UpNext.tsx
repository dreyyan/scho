import { CheckCircle2, Loader2 } from 'lucide-react';

import Item from '../Item';
import EmptyState from '../EmptyState';

import useUpcomingTasks from '@/hooks/useUpcomingTasks';
import useErrorModal from '@/hooks/useErrorModal';
import useModal from '@/hooks/useModal';
import { logger } from '@/lib/logger';

interface UpNextProps {
  onToggle?: (isCompleted: boolean) => void;
}

export default function UpNext({ onToggle }: UpNextProps) {
  const { upcomingTasks, isLoading, error, retry, toggleUpcomingTask } = useUpcomingTasks();
  const { closeModal } = useModal();
  const showErrorModal = useErrorModal();

  const handleCheckedChange = async (id: string, checked: boolean) => {
    try {
      await toggleUpcomingTask(id, checked);
      onToggle?.(checked);
    } catch (err: unknown) {
      logger.error('Failed to update upcoming task completion: ', err);
      showErrorModal('Failed to update upcoming task completion', err, () => {
        closeModal();
        handleCheckedChange(id, checked);
      });
    }
  };

  let content;

  if (isLoading) {
    content = (
      <EmptyState
        description='Loading upcoming tasks...'
        icon={Loader2}
        iconClassName='animate-spin'
      />
    );
  } else if (error) {
    content = (
      <EmptyState
        title='Failed to load upcoming tasks'
        description={error}
        variant='error'
        action={{
          label: 'Try again',
          onClick: retry,
        }}
      />
    );
  } else if (upcomingTasks.length === 0) {
    content = (
      <EmptyState description="You're all caught up." icon={CheckCircle2} variant='default' />
    );
  } else {
    content = (
      <ul className='flex flex-1 flex-col gap-y-2'>
        {upcomingTasks.map((task) => (
          <li key={task.id}>
            <Item
              id={task.id}
              category='Task'
              title={task.title}
              isChecked={task.isCompleted}
              deadline={task.deadline ?? ''}
              onCheckedChange={(checked) => handleCheckedChange(task.id, checked)}
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className='space-y-1'>
      <header className='flex justify-between items-center'>
        <h2 className='text-gray-700 font-bold'>Up next</h2>
      </header>

      <section
        className='
        flex flex-col
        h-auto
        rounded-lg
        p-6
        bg-gray-100 border-2 border-gray-300
      '
      >
        {content}
      </section>
    </div>
  );
}
