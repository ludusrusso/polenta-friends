// Core entities for Polenta & Deploy showcase website

export interface Event {
  id: string;
  title: string;
  location: {
    city: string;
    region: string;
    venue?: string;
  };
  date: string;
  description: string;
  attendees?: number;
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
  description?: string;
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
  yearsActive: number;
  lastUpdate: string;
}