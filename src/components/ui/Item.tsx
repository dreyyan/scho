import { File, Link, X, Check, SquarePen, ArrowRightLeft } from 'lucide-react';
import { formatCreatedAt, formatDeadline } from '@/lib/utils/date';
import { ItemProps } from '@/types/item';

export default function Item(props: ItemProps) {
  const isCompleted = props.category === 'Task' && props.isChecked;
  const titleClassName = `item-title ${isCompleted ? 'line-through text-gray-400' : ''}`;

  return (
    <div
      className='
      flex justify-between items-center
      px-3 py-2 sm:px-4 sm:py-3
      rounded-sm
      bg-gray-50
      border border-gray-300
      transition-colors duration-200
      hover:bg-white
    '
    >
      <div className='flex justify-center items-center space-x-3 min-w-0'>
        {props.category === 'Task' && (
          <label className='relative flex size-6 cursor-pointer items-center justify-center'>
            <input
              type='checkbox'
              aria-label={`Complete ${props.title}`}
              checked={props.isChecked}
              onChange={(e) => props.onCheckedChange(e.target.checked)}
              className='
                peer
                appearance-none
                size-5 sm:size-5.5 md:size-6 rounded-full
                border-2 border-gray-600
                hover:checked:bg-green-700
                hover:checked:border-green-700
                hover:not-checked:bg-gray-200
                checked:bg-green-600
                checked:border-green-600
                active:bg-gray-300
                active:border-gray-800
                cursor-pointer
              '
            />

            <Check
              size={10}
              strokeWidth={4}
              className='
                pointer-events-none
                absolute
                text-white
                opacity-0
                peer-checked:opacity-100
                peer-active:text-transparent
              '
            />
          </label>
        )}
        {props.category === 'Link' ? (
          <Link className='icon text-gray-600' />
        ) : props.category === 'Note' ? (
          <File className='icon text-gray-600' />
        ) : (
          ''
        )}

        <span className='flex flex-col min-w-0'>
          {props.onView ? (
            <button
              type='button'
              onClick={props.onView}
              aria-label={`View ${props.title}`}
              className={`${titleClassName} text-left hover:underline cursor-pointer`}
            >
              {props.title}
            </button>
          ) : (
            <span className={titleClassName}>{props.title}</span>
          )}
          <span className='item-description'>
            <span className='font-semibold'>{props.category}&nbsp;·&nbsp;</span>
            <span>
              {props.category === 'Link' || props.category === 'Note'
                ? formatCreatedAt(props.createdAt)
                : formatDeadline(props.deadline)}
            </span>
          </span>
        </span>
      </div>

      <div className='flex shrink-0 items-center gap-1'>
        {props.canEdit && (
          <button
            onClick={props.onEdit}
            aria-label={`Edit ${props.title}`}
            className='
              item-button
              text-gray-600
              hover:text-gray-900
              hover:bg-gray-200
            '
          >
            <SquarePen className='icon-small' />
          </button>
        )}

        {props.category !== 'Task' && props.onConvert && (
          <button
            type='button'
            onClick={props.onConvert}
            aria-label={`Convert ${props.title} to task`}
            className='
              item-button
              text-gray-700
              hover:text-gray-900
              hover:bg-gray-200
            '
          >
            <ArrowRightLeft className='icon-small' />
          </button>
        )}

        {props.canDelete && (
          <button
            onClick={props.onDelete}
            aria-label={`Delete ${props.title}`}
            className='
              item-button
              text-red-700
              hover:text-red-900
              hover:bg-red-100
            '
          >
            <X className='icon-small' />
          </button>
        )}
      </div>
    </div>
  );
}
