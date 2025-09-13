'use client';

import Link from 'next/link';
import { NavigationMenu, MobileNavigationMenu } from './navigation';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation with Italian flair */}
      <header className="sticky top-0 z-50 w-full nav-polenta">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">

          {/* Logo with personality */}
          <Link
            className="flex items-center space-x-3 hover-crescendo"
            href="/"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-xl text-warm">
              Polenta
              <span className="accent-calabrese">&</span>
              Friends
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavigationMenu />

            {/* Italian flag mini accent */}
            <div className="w-6 h-4 rounded-sm overflow-hidden italia-border opacity-60"></div>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-border/40 bg-background/95 backdrop-blur md:hidden">
            <div className="container py-4">
              <MobileNavigationMenu />
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer with Italian warmth */}
      <footer className="bg-gradient-to-r from-background via-muted/20 to-background border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Brand section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <span className="font-bold text-lg text-warm">Polenta & Friends</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                Una rete di conferenze tech a tema gastronomico.
                Food-themed tech conferences across the beautiful regions of Italy.
              </p>
            </div>

            {/* Mission */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">La Nostra Missione</h3>
              <p className="text-sm text-muted-foreground">
                Unire innovazione digitale e sapori tradizionali per creare
                community tech locali autentiche e memorabili.
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Il Nostro Viaggio</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium accent-calabrese">20+</span>
                  <p className="text-muted-foreground">Regioni Visitate</p>
                </div>
                <div>
                  <span className="font-medium accent-mediterraneo">50+</span>
                  <p className="text-muted-foreground">Eventi Organizzati</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-border/40 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 Polenta & Friends. Made with
              <span className="text-primary mx-1">❤️</span>
              in Italy.
            </p>

            {/* Mini Italian flag */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground">Proudly Italian</span>
              <div className="w-6 h-4 rounded-sm overflow-hidden border border-border/40">
                <div className="w-full h-1/3 bg-accent"></div>
                <div className="w-full h-1/3 bg-background"></div>
                <div className="w-full h-1/3 bg-primary"></div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}