'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface NavigationItem {
  href: string;
  label: string;
  accent?: string;
}

const navigationItems: NavigationItem[] = [
  { href: '/', label: 'Home' },
  { href: '/eventi', label: 'Eventi', accent: 'calabrese' },
  { href: '/timeline', label: 'Timeline', accent: 'mediterraneo' },
  { href: '/regioni', label: 'Regioni', accent: 'melanzana' },
];

export function NavigationMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center space-x-2 lg:space-x-4">
      {navigationItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg',
              'hover:bg-muted/50 hover-crescendo',
              isActive
                ? 'text-primary bg-primary/10 border border-primary/20'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {item.label}

            {/* Active indicator with Italian flair */}
            {isActive && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-1 h-1 bg-primary rounded-full"></div>
            )}

            {/* Subtle accent color on hover */}
            {!isActive && item.accent && (
              <div className={cn(
                'absolute inset-0 rounded-lg opacity-0 hover:opacity-10 transition-opacity duration-300',
                item.accent === 'calabrese' && 'bg-gradient-to-r from-orange-500 to-red-500',
                item.accent === 'mediterraneo' && 'bg-gradient-to-r from-blue-600 to-blue-500',
                item.accent === 'melanzana' && 'bg-gradient-to-r from-purple-600 to-purple-500'
              )}></div>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNavigationMenu() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col space-y-3">
      {navigationItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Button
            key={item.href}
            variant={isActive ? 'default' : 'ghost'}
            size="sm"
            asChild
            className={cn(
              'justify-start h-auto py-3 px-4 font-medium',
              isActive
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'hover:bg-muted/70 hover:text-foreground'
            )}
          >
            <Link href={item.href}>
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-secondary rounded-full"></div>
              )}
            </Link>
          </Button>
        );
      })}

      {/* Mobile menu footer */}
      <div className="pt-4 mt-4 border-t border-border/40">
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
          <span>Made in Italy</span>
          <div className="w-4 h-3 rounded-sm overflow-hidden border border-border/40">
            <div className="w-full h-1 bg-accent"></div>
            <div className="w-full h-1 bg-background"></div>
            <div className="w-full h-1 bg-primary"></div>
          </div>
        </div>
      </div>
    </div>
  );
}