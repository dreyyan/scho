import { auth } from '@/auth';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import { redirect } from 'next/navigation';

export const instant = false;

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className='grid min-h-screen sm:grid-cols-[12rem_1fr] grid-rows-[4rem_1fr]'>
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
      '
      >
        {children}
      </main>
    </div>
  );
}
