import { ComponentProps } from 'react';

import Button from '@/components/ui/Button';
import Filter, { FilterProps } from '@/components/ui/Filter';
import SearchBar from '@/components/ui/SearchBar';
import Sort, { SortProps } from '@/components/ui/Sort';

interface ToolbarProps<F extends string, S extends string> {
  search: ComponentProps<typeof SearchBar>;
  filter?: FilterProps<F>;
  sort?: SortProps<S>;
  action?: ComponentProps<typeof Button>;
}

export default function Toolbar<F extends string, S extends string>({
  search,
  filter,
  sort,
  action,
}: ToolbarProps<F, S>) {
  return (
    <div
      className='
      flex flex-col gap-3
      mb-1 sm:mb-1.5
      lg:flex-row lg:items-center
    '
    >
      <div className='h-10 lg:w-64'>
        <SearchBar {...search} />
      </div>

      <div className='flex flex-1 justify-between h-10 gap-x-2'>
        <div className='flex items-center h-full gap-x-2'>
          {filter && <Filter {...filter} />}
          {sort && <Sort {...sort} />}
        </div>

        {action && (
          <div className='shrink-0'>
            <Button {...action} />
          </div>
        )}
      </div>
    </div>
  );
}
