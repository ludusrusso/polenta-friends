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
    <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
      <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          {subtitle}
        </p>
        {description && (
          <p className="max-w-[42rem] leading-normal text-muted-foreground">
            {description}
          </p>
        )}
        {showCta && (
          <div className="space-x-4">
            <Button size="lg" asChild>
              <Link href={ctaLink}>
                {ctaText}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/timeline">
                La nostra storia
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}