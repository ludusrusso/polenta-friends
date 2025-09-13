import Image from 'next/image';
import { TimelineEntry } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getTypeIcon = (type: TimelineEntry['type']) => {
    switch (type) {
      case 'event':
        return '🎉';
      case 'milestone':
        return '🏆';
      case 'expansion':
        return '🌍';
      default:
        return '📅';
    }
  };

  const getTypeLabel = (type: TimelineEntry['type']) => {
    switch (type) {
      case 'event':
        return 'Evento';
      case 'milestone':
        return 'Traguardo';
      case 'expansion':
        return 'Espansione';
      default:
        return 'Evento';
    }
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Nessun evento nella timeline.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {entries.map((entry, index) => (
        <div key={entry.id} className="relative">
          {/* Timeline line */}
          {index < entries.length - 1 && (
            <div className="absolute left-4 top-16 w-0.5 h-full bg-border" />
          )}

          <div className="flex items-start space-x-4">
            {/* Timeline marker */}
            <div className="flex-shrink-0 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center text-sm">
              {getTypeIcon(entry.type)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{entry.title}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{getTypeLabel(entry.type)}</span>
                      <span>•</span>
                      <time dateTime={entry.date}>
                        {formatDate(entry.date)}
                      </time>
                    </div>
                  </div>
                  {entry.location && (
                    <CardDescription>📍 {entry.location}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {entry.description}
                  </p>

                  {entry.images && entry.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      {entry.images.map((image, imageIndex) => (
                        <div key={imageIndex} className="relative aspect-video rounded-md overflow-hidden">
                          <Image
                            src={image}
                            alt={`${entry.title} - immagine ${imageIndex + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}