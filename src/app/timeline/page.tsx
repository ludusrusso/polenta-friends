import { PageHeader } from "@/components/layout/page-header";
import { Timeline } from "@/components/events/timeline";
import { getTimelineSorted } from "@/lib/data";

export default function TimelinePage() {
  const timeline = getTimelineSorted();

  return (
    <div>
      <PageHeader
        title="Timeline"
        description="La storia del progetto Polenta & Deploy: dai primi passi ai traguardi raggiunti"
      />

      <div className="container pb-16">
        <Timeline entries={timeline} />
      </div>
    </div>
  );
}