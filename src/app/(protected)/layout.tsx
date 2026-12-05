import { auth } from '@/auth';
import { redirect } from 'next/navigation';

import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';
import Sidebar from '@/components/layout/Sidebar';

export const instant = false;

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className='grid min-h-screen sm:grid-cols-[12rem_1fr] grid-rows-[auto_1fr]'>
      <header className='col-span-full'>
        <Header />
      </header>

      <aside className='hidden sm:block'>
        <Sidebar />
      </aside>

      <main
        className='
        min-w-0
        px-4 sm:px-6 md:px-8 lg:px-12
        py-6 sm:py-7 md:py-8 lg:py-9
        pb-24
      '
      >
        <div className='max-w-4xl mx-auto'>{children}</div>
      </main>
      <MobileNav />
    </div>
  );
}
