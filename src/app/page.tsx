import { Hero } from "@/components/layout/hero";
import { EventGallery } from "@/components/events/event-gallery";
import { RegionStats } from "@/components/events/region-stats";
import { getEvents, getRegions, getProjectStats } from "@/lib/data";

export default function Home() {
  const allEvents = getEvents();
  const regions = getRegions();
  const stats = getProjectStats();

  return (
    <div>
      <Hero
        title="Polenta & Friends"
        subtitle="Food-themed tech conferences across Italy"
        description="Una rete di conferenze tecnologiche che celebra la diversità culinaria italiana. Dove ogni regione racconta la sua storia attraverso sapori unici e innovazione digitale."
      />

      <div className="container space-y-16 py-16">
        {/* Event Gallery */}
        <EventGallery
          events={allEvents}
          title="La Nostra Rete"
          description="Tre eventi regionali che uniscono tradizione gastronomica e passione per la tecnologia"
          showDetails={true}
        />

        {/* Statistics */}
        <RegionStats regions={regions} stats={stats} />
      </div>
    </div>
  );
}