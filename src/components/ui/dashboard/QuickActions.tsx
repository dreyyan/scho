import { Inbox, Plus, Zap } from 'lucide-react';
import { buttonStyles } from '../Button';
import Link from 'next/link';

export default function QuickActions() {
  return (
    <section className='card'>
      <header className='card-header'>
        <Zap className='icon' />
        <h2>Quick actions</h2>
      </header>

      <div className='flex flex-col gap-y-1 sm:gap-y-2'>
        <Link href='/tasks?action=add' className={`gap-x-1 ${buttonStyles('primary', true)}`}>
          <Plus size={16} strokeWidth={2.5} />
          New task
        </Link>
        <Link href='/inbox' className={`gap-x-1 ${buttonStyles('secondary', true)}`}>
          <Inbox size={16} strokeWidth={2.5} />
          Open inbox
        </Link>
      </div>
    </section>
  );
}
