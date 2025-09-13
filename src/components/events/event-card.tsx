import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Event } from '@/lib/types';

interface EventCardProps {
  event: Event;
  showDetails?: boolean;
}

export function EventCard({ event, showDetails = true }: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="overflow-hidden">
      {event.images.length > 0 && (
        <div className="relative aspect-video">
          <Image
            src={event.images[0]}
            alt={event.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="line-clamp-2">{event.title}</CardTitle>
        <CardDescription>
          {event.location.city}, {event.location.region} • {formatDate(event.date)}
        </CardDescription>
      </CardHeader>
      {showDetails && (
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {event.description}
          </p>

          {event.attendees && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>👥 {event.attendees} partecipanti</span>
            </div>
          )}

          {event.highlights && event.highlights.length > 0 && (
            <div className="space-y-1">
              <p className="text-sm font-medium">Highlights:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {event.highlights.slice(0, 3).map((highlight, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {event.organizers && event.organizers.length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                Organizzato da: {event.organizers.join(', ')}
              </p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}