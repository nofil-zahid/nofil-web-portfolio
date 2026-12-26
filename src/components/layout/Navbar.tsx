'use client';
import { navLinks } from '@/constants/links';
import { cn } from '@/styles/tailwind-utils';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

interface PathRouting {
  from: string;
  to: string;
}

export const Navbar = () => {
  const pathname = usePathname();
  const [pendingState, setPendingState] = useState<PathRouting | null>(null);

  const pendingHref = (pendingState && pendingState.from === pathname) ? pendingState.to : null;

  const activeHref = pendingHref ?? pathname;

  return (
    <nav aria-label="Desktop Navigation" className="flex items-end">
      {navLinks.slice(1).map((link) => {
        const isActive = pathname === link.href;
        const isVisuallyActive = activeHref === link.href;
        const isPending = pendingHref === link.href && !isActive;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              if (pathname !== link.href) {
                setPendingState({ to: link.href, from: pathname });
              }
            }}
            className={cn(
              'group relative flex min-h-[44px] items-center font-mono leading-none tracking-tighter transition-all duration-300',
              'px-[clamp(0.5rem,1vw,1.25rem)] py-2.5',
              'gap-[clamp(0.25rem,0.5vw,0.5rem)] text-[clamp(10px,0.8vw,12.5px)]',
              'rounded-t-lg border-t border-r border-l',
              'focus-visible:ring-2 focus-visible:ring-[#00FF66] focus-visible:outline-none',
              isVisuallyActive
                ? 'text-accent border-border-glow z-10 translate-y-px bg-[var(--color-background-primary)]'
                : 'text-text-secondary hover:text-text-primary hover:bg-background-secondary/70 border-transparent',
              (pendingHref !== null && pendingState?.from === link.href) && 'bg-[var(--color-background-primary)]',
            )}
          >
            <span
              className={cn(
                'text-accent hidden opacity-70 transition-opacity group-hover:opacity-100 xl:inline',
                isPending && 'opacity-100',
              )}
            >
              _
            </span>

            <span className="whitespace-nowrap">{link.name}</span>

            <span className="ml-0.5 hidden text-[8px] opacity-0 group-hover:opacity-50 xl:inline">x</span>
          </Link>
        );
      })}
    </nav>
  );
};
