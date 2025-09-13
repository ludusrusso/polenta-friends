import { Event, Region, TimelineEntry, ProjectStats } from './types';

// Import static data files
import eventsData from '@/data/events.json';
import regionsData from '@/data/regions.json';
import timelineData from '@/data/timeline.json';
import statsData from '@/data/stats.json';

// Data loading utilities for Polenta & Deploy showcase

export function getEvents(): Event[] {
  return eventsData as Event[];
}

export function getEventById(id: string): Event | undefined {
  return getEvents().find(event => event.id === id);
}

export function getEventsByRegion(regionName: string): Event[] {
  return getEvents().filter(event => event.location.region === regionName);
}

export function getRegions(): Region[] {
  return regionsData as Region[];
}

export function getRegionById(id: string): Region | undefined {
  return getRegions().find(region => region.id === id);
}

export function getVisitedRegions(): Region[] {
  return getRegions().filter(region => region.visited);
}

export function getUnvisitedRegions(): Region[] {
  return getRegions().filter(region => !region.visited);
}

export function getTimeline(): TimelineEntry[] {
  return timelineData as TimelineEntry[];
}

export function getTimelineByType(type: TimelineEntry['type']): TimelineEntry[] {
  return getTimeline().filter(entry => entry.type === type);
}

export function getProjectStats(): ProjectStats {
  return statsData as ProjectStats;
}

// Computed data utilities

export function getRecentEvents(limit: number = 3): Event[] {
  return getEvents()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export function getUpcomingEvents(): Event[] {
  const now = new Date();
  return getEvents()
    .filter(event => new Date(event.date) > now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getPastEvents(): Event[] {
  const now = new Date();
  return getEvents()
    .filter(event => new Date(event.date) <= now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getTimelineSorted(): TimelineEntry[] {
  return getTimeline().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getRegionByEventId(eventId: string): Region | undefined {
  const event = getEventById(eventId);
  if (!event) return undefined;

  return getRegions().find(region => region.name === event.location.region);
}

// Statistics helpers

export function getTotalAttendees(): number {
  return getEvents().reduce((total, event) => total + (event.attendees || 0), 0);
}

export function getEventCountByRegion(): Record<string, number> {
  const counts: Record<string, number> = {};

  getEvents().forEach(event => {
    const region = event.location.region;
    counts[region] = (counts[region] || 0) + 1;
  });

  return counts;
}