import Link from 'next/link';
import { NavigationMenu } from './navigation';

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <div className="mr-4 hidden md:flex">
            <Link className="mr-6 flex items-center space-x-2" href="/">
              <span className="hidden font-bold sm:inline-block">
                Polenta & Deploy
              </span>
            </Link>
            <NavigationMenu />
          </div>

          {/* Mobile header */}
          <div className="flex flex-1 items-center justify-between space-x-2 md:hidden">
            <Link className="flex items-center space-x-2" href="/">
              <span className="font-bold">Polenta & Deploy</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              Polenta & Deploy - Food-themed tech conferences across Italy
            </p>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © 2024 Polenta & Deploy. Made with ❤️ in Italy.
          </p>
        </div>
      </footer>
    </div>
  );
}