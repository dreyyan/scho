import { LucideIcon } from 'lucide-react';
import Button from '@/components/ui/Button';

interface EmptyStateProps {
  title?: string;
  description: string;
  variant?: 'default' | 'error';
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  icon?: LucideIcon;
  iconClassName?: string;
}

const TEXT_VARIANTS = {
  default: 'text-gray-700',
  error: 'text-red-700',
};

export default function EmptyState({
  title,
  description,
  variant = 'default',
  action,
  icon: Icon,
  iconClassName,
}: EmptyStateProps) {
  return (
    <div
      role='status'
      className='flex flex-1 flex-col justify-center items-center gap-y-2 sm:gap-y-3 md:gap-y-4'
    >
      <div className='flex flex-col justify-center items-center text-center'>
        {Icon && (
          <Icon
            aria-hidden='true'
            className={`${iconClassName ?? ''} ${TEXT_VARIANTS[variant]} mb-2 lg:mb-4 size-12 lg:size-18`}
          />
        )}
        {title && (
          <span className={`${TEXT_VARIANTS[variant]} text-lg lg:text-xl font-bold`}>{title}</span>
        )}
        <span className='text-xs sm:text-sm'>{description}</span>
      </div>
      {action && (
        <div>
          <Button label={action.label} variant={action.variant} onClick={action.onClick} />
        </div>
      )}
    </div>
  );
}
