import { Region, ProjectStats } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface RegionStatsProps {
  regions: Region[];
  stats: ProjectStats;
}

export function RegionStats({ regions, stats }: RegionStatsProps) {
  const visitedRegions = regions.filter(region => region.visited);
  const unvisitedRegions = regions.filter(region => !region.visited);

  const getRegionWithMostEvents = () => {
    return visitedRegions.reduce((max, region) =>
      region.events.length > max.events.length ? region : max
    , visitedRegions[0]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
    });
  };

  const mostActiveRegion = visitedRegions.length > 0 ? getRegionWithMostEvents() : null;

  return (
    <div className="space-y-6">
      {/* Overall Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regioni Visitate</CardTitle>
            <span className="text-2xl">🇮🇹</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.regionsVisited}</div>
            <p className="text-xs text-muted-foreground">
              su {regions.length} totali
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eventi Totali</CardTitle>
            <span className="text-2xl">🎉</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEvents}</div>
            <p className="text-xs text-muted-foreground">
              {stats.yearsActive} {stats.yearsActive === 1 ? 'anno' : 'anni'} di attività
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Partecipanti</CardTitle>
            <span className="text-2xl">👥</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAttendees}</div>
            <p className="text-xs text-muted-foreground">
              ~{Math.round(stats.totalAttendees / stats.totalEvents)} per evento
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Copertura</CardTitle>
            <span className="text-2xl">📊</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((stats.regionsVisited / regions.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              d&apos;Italia raggiunta
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Regions Details */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Visited Regions */}
        <Card>
          <CardHeader>
            <CardTitle>Regioni Visitate</CardTitle>
            <CardDescription>
              Dove siamo già stati con successo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {visitedRegions.map((region) => (
                <div key={region.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{region.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {region.events.length} evento{region.events.length !== 1 ? 'i' : ''}
                      {region.visitedDate && ` • ${formatDate(region.visitedDate)}`}
                    </p>
                  </div>
                  <span className="text-green-600">✓</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Targets */}
        <Card>
          <CardHeader>
            <CardTitle>Prossimi Obiettivi</CardTitle>
            <CardDescription>
              Regioni nel nostro radar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {unvisitedRegions.slice(0, 5).map((region) => (
                <div key={region.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{region.name}</p>
                    {region.description && (
                      <p className="text-sm text-muted-foreground">
                        {region.description}
                      </p>
                    )}
                  </div>
                  <span className="text-muted-foreground">⏳</span>
                </div>
              ))}
              {unvisitedRegions.length > 5 && (
                <p className="text-sm text-muted-foreground text-center pt-2">
                  ...e altre {unvisitedRegions.length - 5} regioni
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Most Active Region Highlight */}
      {mostActiveRegion && (
        <Card>
          <CardHeader>
            <CardTitle>Regione Più Attiva</CardTitle>
            <CardDescription>
              La regione con più eventi organizzati
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="text-4xl">🏆</div>
              <div>
                <h3 className="text-xl font-bold">{mostActiveRegion.name}</h3>
                <p className="text-muted-foreground">
                  {mostActiveRegion.events.length} evento{mostActiveRegion.events.length !== 1 ? 'i' : ''} organizzato{mostActiveRegion.events.length !== 1 ? 'i' : ''}
                </p>
                {mostActiveRegion.description && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {mostActiveRegion.description}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}