import { Region, ProjectStats } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ItalyMap } from '@/components/map/italy-map';

interface RegionStatsProps {
  regions: Region[];
  stats: ProjectStats;
}

export function RegionStats({ regions, stats }: RegionStatsProps) {
  const visitedRegions = regions.filter(region => region.visited);
  const plannedRegions = regions.filter(region => !region.visited && region.events.length > 0);
  const unvisitedRegions = regions.filter(region => !region.visited && region.events.length === 0);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
    });
  };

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
              {stats.plannedEvents && `+${stats.plannedEvents} in programma`}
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
              {stats.expectedAttendees && `+${stats.expectedAttendees} previsti`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prossimo Evento</CardTitle>
            <span className="text-2xl">🗓</span>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">Maggio 2025</div>
            <p className="text-xs text-muted-foreground">
              Monte Isola, Lombardia
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Italy Map */}
      <Card>
        <CardHeader>
          <CardTitle>La Nostra Italia</CardTitle>
          <CardDescription>
            Esplora le regioni della rete Polenta & Friends
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Map */}
            <div className="flex items-center justify-center">
              <ItalyMap regions={regions} className="w-full max-w-sm" />
            </div>

            {/* Legend and Details */}
            <div className="space-y-6">
              {/* Legend */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Legenda</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: "hsl(200 85% 45%)"}}></div>
                    <span className="text-sm text-muted-foreground">Seaside Tuscany - Cacciucco & Deploy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: "hsl(158 74% 40%)"}}></div>
                    <span className="text-sm text-muted-foreground">Lakes of Lombardy - Polenta, Sardine & Deploy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: "hsl(43 91% 51%)"}}></div>
                    <span className="text-sm text-muted-foreground">Puglia Countryside - Ciceri & Deploy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Future destinations</span>
                  </div>
                </div>
              </div>

              {/* Events Overview */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">La Nostra Rete</h4>
                {visitedRegions.map((region) => (
                  <div key={region.id} className="border border-border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-green-600">{region.name} ✓</p>
                        <p className="text-sm text-muted-foreground">{region.theme}</p>
                        {region.visitedDate && (
                          <p className="text-xs text-muted-foreground">
                            {formatDate(region.visitedDate)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {plannedRegions.map((region) => (
                  <div key={region.id} className="border border-border rounded-lg p-3 border-dashed">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-blue-600">{region.name} 🕘</p>
                        <p className="text-sm text-muted-foreground">{region.theme}</p>
                        {region.plannedDate && (
                          <p className="text-xs text-blue-600">
                            {formatDate(region.plannedDate)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Network Description */}
      {stats.networkDescription && (
        <Card>
          <CardHeader>
            <CardTitle>Il Network Polenta & Friends</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {stats.networkDescription}
            </p>
            <div className="mt-4 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>1 evento completato</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>2 eventi in programma</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}