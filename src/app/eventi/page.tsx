import { PageHeader } from "@/components/layout/page-header";
import { EventGallery } from "@/components/events/event-gallery";
import { getEvents, getPastEvents, getUpcomingEvents } from "@/lib/data";

export default function EventiPage() {
  const allEvents = getEvents();
  const pastEvents = getPastEvents();
  const upcomingEvents = getUpcomingEvents();

  return (
    <div>
      <PageHeader
        title="Eventi"
        description="Tutti gli eventi Polenta & Deploy organizzati attraverso l'Italia"
      />

      <div className="container space-y-16 pb-16">
        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <EventGallery
            events={upcomingEvents}
            title="Prossimi Eventi"
            description="Non perdere i nostri prossimi appuntamenti!"
          />
        )}

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <EventGallery
            events={pastEvents}
            title={upcomingEvents.length > 0 ? "Eventi Passati" : "I Nostri Eventi"}
            description="Rivivi i momenti più belli del nostro viaggio attraverso l'Italia"
          />
        )}

        {/* All Events fallback */}
        {pastEvents.length === 0 && upcomingEvents.length === 0 && (
          <EventGallery
            events={allEvents}
            title="Tutti gli Eventi"
            description="La collezione completa degli eventi Polenta & Deploy"
          />
        )}
      </div>
    </div>
  );
}