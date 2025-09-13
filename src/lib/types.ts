// Core entities for Polenta & Friends network showcase website

export interface Event {
  id: string;
  title: string;
  status: 'past' | 'upcoming' | 'planned';
  location: {
    city: string;
    region: string;
    venue?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  date: string;
  endDate?: string;
  description: string;
  theme: string;
  themeDescription: string;
  attendees?: number;
  expectedAttendees?: number;
  images: string[];
  highlights?: string[];
  organizers?: string[];
}

export interface Region {
  id: string;
  name: string;
  visited: boolean;
  events: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  visitedDate?: string;
  plannedDate?: string;
  description?: string;
  theme?: string;
  specialties?: string[];
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'event' | 'milestone' | 'expansion';
  location?: string;
  eventId?: string;
  images?: string[];
}

export interface ProjectStats {
  totalEvents: number;
  regionsVisited: number;
  totalAttendees: number;
  plannedEvents?: number;
  expectedAttendees?: number;
  yearsActive: number;
  lastUpdate: string;
  nextEvent?: string;
  networkDescription?: string;
}