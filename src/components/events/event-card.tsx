import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Event } from '@/lib/types';
import { MapPin, Users, Calendar, Clock, Utensils } from 'lucide-react';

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
    <Card className="card-polenta group overflow-hidden">
      {event.images.length > 0 && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={event.images[0]}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          {/* Status and theme badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="badge-regione backdrop-blur-sm">
              {event.location.region}
            </span>
            {event.status === 'past' && (
              <span className="badge-evento backdrop-blur-sm bg-green-500/20 text-green-700 border-green-500/30">
                Evento Concluso
              </span>
            )}
            {event.status === 'upcoming' && (
              <span className="badge-evento backdrop-blur-sm bg-blue-500/20 text-blue-700 border-blue-500/30">
                Prossimo Evento
              </span>
            )}
          </div>

          {/* Theme badge in top right */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full text-white text-xs font-medium">
              <Utensils className="w-3 h-3" />
              <span>{event.theme}</span>
            </div>
          </div>
        </div>
      )}

      <CardHeader className="space-y-3">
        <CardTitle className="font-display text-xl line-clamp-2 group-hover:text-primary transition-colors">
          {event.title}
        </CardTitle>

        {/* Theme description */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground italic">
          <span>"{event.themeDescription}"</span>
        </div>

        {/* Location and date with icons */}
        <div className="space-y-2">
          <CardDescription className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-medium">{event.location.city}</span>
            <span className="text-muted-foreground/60">•</span>
            <span>{event.location.region}</span>
          </CardDescription>

          <CardDescription className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-secondary" />
            <span>{formatDate(event.date)}</span>
            {event.endDate && event.endDate !== event.date && (
              <>
                <span className="text-muted-foreground/60">→</span>
                <span>{formatDate(event.endDate)}</span>
              </>
            )}
          </CardDescription>
        </div>
      </CardHeader>

      {showDetails && (
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {event.description}
          </p>

          {/* Stats section */}
          <div className="flex items-center gap-4 text-sm">
            {event.attendees && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-accent" />
                <span className="font-medium accent-calabrese">{event.attendees}</span>
                <span className="text-muted-foreground">partecipanti</span>
              </div>
            )}
            {event.expectedAttendees && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-blue-600">{event.expectedAttendees}</span>
                <span className="text-muted-foreground">previsti</span>
              </div>
            )}
          </div>

          {/* Highlights with Italian flair */}
          {event.highlights && event.highlights.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">✨ Highlights:</p>
              <ul className="space-y-1">
                {event.highlights.slice(0, 3).map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full flex-shrink-0 mt-2" />
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Organizers section */}
          {event.organizers && event.organizers.length > 0 && (
            <div className="italia-border pl-3 py-2 bg-muted/30 rounded-r-lg">
              <p className="text-xs text-muted-foreground">
                <span className="font-medium">Organizzato da:</span>{' '}
                <span className="text-foreground">{event.organizers.join(', ')}</span>
              </p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}