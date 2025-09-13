import { Event } from '@/lib/types';
import { EventCard } from './event-card';

interface EventGalleryProps {
  events: Event[];
  showDetails?: boolean;
  title?: string;
  description?: string;
}

export function EventGallery({
  events,
  showDetails = true,
  title,
  description
}: EventGalleryProps) {
  if (events.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Nessun evento disponibile al momento.</p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {title && (
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            showDetails={showDetails}
          />
        ))}
      </div>
    </section>
  );
}