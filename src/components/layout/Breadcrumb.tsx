'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { routes } from '@/constants/routes';
import { TERMINAL_PROMPT } from '@/constants/terminal';
import { cn } from '@/styles/tailwind-utils';

const Breadcrumb = () => {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb-wrap relative">
      <ol className="breadcrumb-links flex items-center overflow-x-auto font-mono whitespace-nowrap text-green-500/80">
        <li className="flex items-center">
          <Link
            className="focus-visible:ring-accent mr-1 cursor-pointer text-[clamp(0.75rem,2vw,1rem)] transition-all hover:text-green-500 hover:underline focus-visible:ring-1 focus-visible:outline-none"
            href={routes.root}
          >
            {TERMINAL_PROMPT}
          </Link>
        </li>

        {segments.map((segment, index) => {
          const urlPath = `/${segments.slice(0, index + 1).join('/')}`;
          const isLast = index === segments.length - 1;
          return (
            <li key={urlPath} className="flex items-center text-[clamp(0.75rem,2vw,1rem)]">
              <span className="mx-0.5 text-gray-500" aria-hidden="true">
                ./
              </span>
              {isLast ? (
                <span className="text-text-primary font-medium" aria-current="page">
                  {segment}
                </span>
              ) : (
                <Link
                  href={urlPath}
                  className="text-text-secondary hover:text-text-primary decoration-accent/30 focus-visible:ring-accent underline-offset-4 hover:underline focus-visible:ring-1 focus-visible:outline-none"
                >
                  {segment}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <div aria-hidden="true" className="breadcrumb-bars pointer-events-none absolute inset-0 flex items-center gap-2">
        <div className="skeleton-pulse h-[clamp(0.95rem,1.2vw,1.1rem)] w-45" />
        {segments.map((segment, index) => (
          <div key={`${segment}-${index}`} className="flex items-center gap-2">
            <span className="text-[clamp(0.75rem,2vw,1rem)] text-gray-500">./</span>
            <div
              className={cn(
                'skeleton-pulse h-[clamp(0.95rem,1.2vw,1.1rem)]',
                index === segments.length - 1
                  ? 'w-[clamp(5.5rem,calc(4rem+4vw),9rem)]'
                  : 'w-[clamp(4rem,calc(3rem+2.5vw),6.5rem)]',
              )}
            />
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Breadcrumb;
