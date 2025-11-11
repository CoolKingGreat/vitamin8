"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';


function Home() {
  const pathname = usePathname();
  const containerClasses = clsx('container', {
      'dark-mode': pathname == '/dark-mode',
  });
  
    return (
      <div className={containerClasses}>
      <h1>Welcome to the homepage! {pathname}</h1>
      <Link href="/dark-mode">
        Go to dark mode
      </Link>
      <Link href="/light-mode">
        Go to light mode
      </Link>
    </div>
  )
}

export default Home;