import { Inbox, Plus, Zap } from 'lucide-react';
import { buttonStyles } from '../Button';
import Link from 'next/link';

export default function QuickActions() {
  return (
    <div className='space-y-1'>
      <header className='card-header'>
        <Zap size={20} />
        <h2 className='text-gray-700 font-bold'>Quick actions</h2>
      </header>

      <section
        className='
        card
        flex flex-col
        h-auto
        gap-y-2
      '
      >
        <Link href='/tasks?action=add' className={`gap-x-1 ${buttonStyles('primary', true)}`}>
          <Plus size={16} strokeWidth={2.5} />
          New task
        </Link>
        <Link href='/inbox' className={`gap-x-1 ${buttonStyles('secondary', true)}`}>
          <Inbox size={16} strokeWidth={2.5} />
          Open inbox
        </Link>
      </section>
    </div>
  );
}
