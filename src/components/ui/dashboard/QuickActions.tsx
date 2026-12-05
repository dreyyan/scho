import { Inbox, Plus, Zap } from 'lucide-react';
import Link from 'next/link';

import { buttonStyles } from '@/components/ui/Button';

export default function QuickActions() {
  return (
    <section className='card'>
      <header className='card-header'>
        <Zap className='icon' />
        <h2>Quick actions</h2>
      </header>

      <div className='flex flex-col gap-y-1 sm:gap-y-2'>
        <Link href='/tasks?action=add' className={buttonStyles('primary', true)}>
          <Plus className='size-4 stroke-[2.5]' />
          New task
        </Link>
        <Link href='/inbox' className={buttonStyles('secondary', true)}>
          <Inbox className='size-4 stroke-[2.5]' />
          Open inbox
        </Link>
      </div>
    </section>
  );
}
