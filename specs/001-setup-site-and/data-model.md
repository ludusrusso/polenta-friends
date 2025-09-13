# Data Model: Setup Site and First MVP

**Date**: 2025-09-13
**Status**: Complete

## Core Entities

### Event
Rappresenta un evento/conferenza del progetto Polenta & Deploy
```typescript
interface Event {
  id: string;                    // Unique identifier
  title: string;                 // Nome dell'evento (es. "Polenta & Deploy Milano")
  location: {
    city: string;               // Città (es. "Milano")
    region: string;             // Regione (es. "Lombardia")
    venue?: string;             // Venue specifico (opzionale)
  };
  date: string;                 // Data in formato ISO (es. "2024-03-15")
  description: string;          // Descrizione dell'evento
  attendees?: number;           // Numero partecipanti (opzionale)
  images: string[];            // Array di URL immagini
  highlights?: string[];        // Punti salienti dell'evento
  organizers?: string[];        // Nomi organizzatori
}
```

### Region
Rappresenta una regione italiana visitata dal progetto
```typescript
interface Region {
  id: string;                   // Codice regione (es. "lombardia")
  name: string;                 // Nome regione (es. "Lombardia")
  visited: boolean;             // Se visitata o meno
  events: string[];            // IDs degli eventi in questa regione
  coordinates?: {               // Coordinate per la mappa
    lat: number;
    lng: number;
  };
  visitedDate?: string;         // Prima volta visitata (ISO date)
  description?: string;         // Descrizione della presenza nella regione
}
```

### Timeline Entry
Rappresenta un momento importante nella storia del progetto
```typescript
interface TimelineEntry {
  id: string;                   // Unique identifier
  date: string;                 // Data in formato ISO
  title: string;                // Titolo del milestone
  description: string;          // Descrizione dettagliata
  type: 'event' | 'milestone' | 'expansion';  // Tipo di entry
  location?: string;            // Location se applicabile
  eventId?: string;            // Reference ad Event se correlato
  images?: string[];           // Immagini associate
}
```

### Project Stats
Statistiche generali del progetto
```typescript
interface ProjectStats {
  totalEvents: number;          // Numero totale eventi
  regionsVisited: number;       // Regioni visitate
  totalAttendees: number;       // Partecipanti totali stimati
  yearsActive: number;          // Anni di attività
  lastUpdate: string;           // Ultimo aggiornamento dati (ISO date)
}
```

## Relationships

- **Event → Region**: Event.location.region riferisce Region.name
- **Region → Events**: Region.events contiene array di Event.id
- **TimelineEntry → Event**: TimelineEntry.eventId riferisce Event.id (opzionale)

## Validation Rules

### Event
- `id`: Required, unique, alphanumeric + hyphens
- `title`: Required, 3-100 caratteri
- `location.city`: Required, non-empty string
- `location.region`: Required, deve esistere in Region.name
- `date`: Required, formato ISO date valido
- `description`: Required, 10-1000 caratteri
- `images`: Array non vuoto, URLs validi

### Region
- `id`: Required, lowercase, no spaces
- `name`: Required, nome regione italiana ufficiale
- `visited`: Required boolean
- `events`: Array di Event.id esistenti

### TimelineEntry
- `id`: Required, unique
- `date`: Required, formato ISO date valido
- `title`: Required, 3-100 caratteri
- `type`: Required, enum value
- `description`: Required, 10-500 caratteri

## Static Data Files

### /src/data/events.json
```json
[
  {
    "id": "polenta-deploy-milano-2024",
    "title": "Polenta & Deploy Milano",
    "location": {
      "city": "Milano",
      "region": "Lombardia",
      "venue": "TBD"
    },
    "date": "2024-03-15",
    "description": "Primo evento del progetto...",
    "attendees": 50,
    "images": ["/images/eventi/milano-2024-1.jpg"],
    "highlights": ["Talk su DevOps", "Networking cena"],
    "organizers": ["Team Milano"]
  }
]
```

### /src/data/regions.json
```json
[
  {
    "id": "lombardia",
    "name": "Lombardia",
    "visited": true,
    "events": ["polenta-deploy-milano-2024"],
    "coordinates": { "lat": 45.4642, "lng": 9.1900 },
    "visitedDate": "2024-03-15",
    "description": "Prima regione visitata dal progetto"
  }
]
```

### /src/data/timeline.json
```json
[
  {
    "id": "project-start",
    "date": "2024-01-01",
    "title": "Nascita del progetto",
    "description": "Ideazione del progetto Polenta & Deploy",
    "type": "milestone"
  }
]
```

### /src/data/stats.json
```json
{
  "totalEvents": 5,
  "regionsVisited": 3,
  "totalAttendees": 200,
  "yearsActive": 1,
  "lastUpdate": "2024-09-13T00:00:00Z"
}
```

## State Management

Dato che è un sito statico showcase:
- **No state management library** (Redux, Zustand) necessario
- **React state locale** per UI interactions (mappa hover, gallery navigation)
- **Static imports** per i dati JSON
- **URL state** per navigazione (Next.js routing)

## Data Loading Strategy

1. **Build time**: Dati JSON importati staticamente
2. **Runtime**: No API calls, tutto pre-generato
3. **Images**: Ottimizzate con Next.js Image component
4. **Map data**: Caricata lazy per performance

## Future Extensions

Se il progetto crescerà:
- CMS headless per editing più semplice (Strapi, Contentful)
- Image management con CDN
- Analytics integration
- RSS feed per updates