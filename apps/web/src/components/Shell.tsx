import type { ReactNode } from 'react';
import { en } from '@/copy/en.ts';
import { Logo } from './Logo.tsx';

/**
 * Every page sits in this frame: a slim top bar with the logo (and an optional action on the right), the page,
 * and a footer naming the wage sources, their licences and how plans are kept.
 */
export function Shell({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        {en.app.skipToContent}
      </a>
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="/" className="rounded-md">
            <Logo />
          </a>
          {action}
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <footer className="border-t bg-background text-[13px] text-muted-foreground">
        <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-4 px-4 py-7 sm:px-6 md:grid-cols-[1.25fr_1fr]">
          <ul aria-label={en.plan.sources} className="grid content-start gap-1.5">
            {Object.entries(en.footer.sources).map(([country, line]) => (
              <li key={country}>{line}</li>
            ))}
          </ul>
          <div className="grid gap-1.5">
            <p>{en.footer.privacy}</p>
            <p>{en.footer.notAdvice}</p>
            <p>{en.footer.owner}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
