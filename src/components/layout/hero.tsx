import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroProps {
  title: string;
  subtitle: string;
  description?: string;
  showCta?: boolean;
  ctaText?: string;
  ctaLink?: string;
}

export function Hero({
  title,
  subtitle,
  description,
  showCta = true,
  ctaText = 'Scopri gli eventi',
  ctaLink = '/eventi'
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient with Italian flair */}
      <div className="absolute inset-0 hero-gradient opacity-10"></div>
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid-16"></div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 bg-accent/20 rounded-full blur-lg"></div>

      <div className="relative container mx-auto px-4 py-16 sm:py-24 lg:py-32">
        <div className="flex max-w-5xl mx-auto flex-col items-center gap-8 text-center">

          {/* Title with bold Italian typography */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-warm">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                {title.split(' ')[0]}
              </span>
              {title.split(' ').length > 1 && (
                <>
                  <br />
                  <span className="text-foreground">
                    {title.split(' ').slice(1).join(' ')}
                  </span>
                </>
              )}
            </h1>

            {/* Italian flag accent line */}
            <div className="w-24 h-1 mx-auto bg-gradient-to-r from-accent via-background to-primary rounded-full"></div>
          </div>

          {/* Subtitle with personality */}
          <p className="max-w-3xl text-xl sm:text-2xl md:text-3xl leading-relaxed font-medium text-muted-foreground">
            {subtitle}
          </p>

          {/* Description with warmth */}
          {description && (
            <p className="max-w-2xl text-lg sm:text-xl leading-relaxed text-muted-foreground/80">
              {description}
            </p>
          )}

          {/* CTA buttons with Italian flair */}
          {showCta && (
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8">
              <Button
                size="lg"
                asChild
                className="btn-cazzone px-8 py-4 text-lg font-semibold h-auto"
              >
                <Link href={ctaLink}>
                  {ctaText}
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                asChild
                className="px-8 py-4 text-lg font-medium h-auto border-2 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
              >
                <Link href="/timeline">
                  La nostra storia
                </Link>
              </Button>
            </div>
          )}

          {/* Badge indicators */}
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            <span className="badge-regione">
              20+ Regioni Italiane
            </span>
            <span className="badge-evento">
              Cibo & Tecnologia
            </span>
            <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary border border-primary/20">
              Community Driven
            </span>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
    </section>
  );
}