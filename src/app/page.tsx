import { Hero } from "@/components/layout/hero";
import { EventGallery } from "@/components/events/event-gallery";
import { RegionStats } from "@/components/events/region-stats";
import { getRecentEvents, getRegions, getProjectStats } from "@/lib/data";

export default function Home() {
  const recentEvents = getRecentEvents(3);
  const regions = getRegions();
  const stats = getProjectStats();

  return (
    <div>
      <Hero
        title="Polenta & Deploy"
        subtitle="Dove la tecnologia incontra la tradizione italiana"
        description="Un viaggio attraverso l'Italia per creare community tech locali, unendo innovazione digitale e sapori tradizionali in eventi unici e memorabili."
      />

      <div className="container space-y-16 py-16">
        {/* Recent Events */}
        <EventGallery
          events={recentEvents}
          title="Ultimi Eventi"
          description="Scopri gli eventi più recenti del nostro tour attraverso l'Italia"
          showDetails={false}
        />

        {/* Statistics */}
        <RegionStats regions={regions} stats={stats} />
      </div>
    </div>
  );
}