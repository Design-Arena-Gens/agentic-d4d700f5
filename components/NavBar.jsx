'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DarkModeToggle from './DarkModeToggle';

const links = [
  { href: '/', label: 'Home' },
  { href: '/video-lessons', label: 'Video Lessons' },
  { href: '/song-chords', label: 'Song Chords' },
  { href: '/text-lessons', label: 'Text Lessons' },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-950/70 backdrop-blur">
      <div className="container-padding max-w-6xl mx-auto flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-lg title-gradient">
          Guitar Learning Hub
        </Link>
        <nav className="hidden md:flex gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <div className="md:hidden">
            <details>
              <summary className="cursor-pointer px-3 py-2 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                Menu
              </summary>
              <div className="absolute right-4 mt-2 w-48 card">
                <div className="flex flex-col">
                  {links.map(({ href, label }) => (
                    <Link key={href} href={href} className="px-3 py-2 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

