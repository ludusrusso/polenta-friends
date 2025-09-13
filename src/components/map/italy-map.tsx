'use client';

import { Region } from '@/lib/types';
import { useState } from 'react';

interface ItalyMapProps {
  regions: Region[];
  className?: string;
}

export function ItalyMap({ regions, className = "" }: ItalyMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  // Get region by name for highlighting
  const getRegion = (name: string) => regions.find(r => r.name === name);

  const getRegionColor = (regionName: string) => {
    const region = getRegion(regionName);
    if (!region) return "hsl(var(--muted))";

    if (region.visited) {
      // Different colors for different themes
      switch (region.theme) {
        case "Seaside Tuscany":
          return "hsl(200 85% 45%)"; // Ocean blue
        case "Lakes of Lombardy":
          return "hsl(158 74% 40%)"; // Lake green
        case "Puglia Countryside":
          return "hsl(43 91% 51%)"; // Golden yellow
        default:
          return "hsl(var(--primary))";
      }
    } else if (region.events.length > 0) {
      return "hsl(var(--secondary))"; // Upcoming events
    }

    return "hsl(var(--muted))";
  };

  const getRegionStroke = (regionName: string) => {
    const region = getRegion(regionName);
    if (hoveredRegion === regionName) return "hsl(var(--primary))";
    if (region?.visited || region?.events.length) return "hsl(var(--foreground) / 0.3)";
    return "hsl(var(--border))";
  };

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 400 500"
        className="w-full h-full"
        style={{ maxHeight: "500px" }}
      >
        {/* Simplified Italy outline with major regions */}

        {/* Puglia */}
        <path
          d="M320 380 L340 370 L360 375 L365 390 L355 410 L340 420 L325 415 L315 400 Z"
          fill={getRegionColor("Puglia")}
          stroke={getRegionStroke("Puglia")}
          strokeWidth="2"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Puglia")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Toscana */}
        <path
          d="M120 220 L160 210 L180 225 L175 250 L160 270 L140 275 L115 260 L110 240 Z"
          fill={getRegionColor("Toscana")}
          stroke={getRegionStroke("Toscana")}
          strokeWidth="2"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Toscana")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Lombardia */}
        <path
          d="M140 120 L200 110 L220 125 L215 145 L190 155 L160 150 L135 140 Z"
          fill={getRegionColor("Lombardia")}
          stroke={getRegionStroke("Lombardia")}
          strokeWidth="2"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Lombardia")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Other regions (simplified) */}
        {/* Piemonte */}
        <path
          d="M80 110 L135 100 L140 120 L135 140 L100 145 L75 135 Z"
          fill={getRegionColor("Piemonte")}
          stroke={getRegionStroke("Piemonte")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Piemonte")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Veneto */}
        <path
          d="M220 125 L270 120 L285 135 L280 155 L250 160 L220 150 Z"
          fill={getRegionColor("Veneto")}
          stroke={getRegionStroke("Veneto")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Veneto")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Emilia-Romagna */}
        <path
          d="M160 150 L250 145 L265 165 L245 185 L180 185 L160 170 Z"
          fill={getRegionColor("Emilia-Romagna")}
          stroke={getRegionStroke("Emilia-Romagna")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Emilia-Romagna")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Liguria */}
        <path
          d="M80 145 L160 140 L155 160 L110 165 L85 155 Z"
          fill={getRegionColor("Liguria")}
          stroke={getRegionStroke("Liguria")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Liguria")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Lazio */}
        <path
          d="M160 270 L200 260 L220 280 L210 310 L185 320 L155 310 Z"
          fill={getRegionColor("Lazio")}
          stroke={getRegionStroke("Lazio")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Lazio")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Campania */}
        <path
          d="M210 340 L250 330 L270 350 L265 380 L240 390 L215 380 Z"
          fill={getRegionColor("Campania")}
          stroke={getRegionStroke("Campania")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Campania")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Sicily */}
        <path
          d="M200 450 L280 445 L290 465 L275 480 L220 485 L195 475 Z"
          fill={getRegionColor("Sicilia")}
          stroke={getRegionStroke("Sicilia")}
          strokeWidth="1"
          className="cursor-pointer transition-all duration-300 hover:brightness-110"
          onMouseEnter={() => setHoveredRegion("Sicilia")}
          onMouseLeave={() => setHoveredRegion(null)}
        />

        {/* Event markers for visited/planned regions */}
        {regions.map((region) => {
          if (!region.coordinates || (!region.visited && !region.events.length)) return null;

          const scale = 400 / 20; // Approximate scale factor for our SVG
          const x = (region.coordinates.lng - 5) * scale / 2; // Rough projection
          const y = 500 - (region.coordinates.lat - 35) * scale / 2; // Flip Y and offset

          return (
            <g key={region.id}>
              {/* Event marker */}
              <circle
                cx={x}
                cy={y}
                r={region.visited ? 8 : 6}
                fill={region.visited ? "hsl(var(--primary))" : "hsl(var(--secondary))"}
                stroke="white"
                strokeWidth="2"
                className="drop-shadow-md"
              />

              {/* Pulse animation for upcoming events */}
              {!region.visited && region.events.length > 0 && (
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  fill="none"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="2"
                  opacity="0.7"
                >
                  <animate
                    attributeName="r"
                    values="6;12;6"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.7;0;0.7"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {hoveredRegion && (
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 shadow-lg max-w-xs">
          {(() => {
            const region = getRegion(hoveredRegion);
            if (!region) return null;

            return (
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground">{region.name}</h4>
                {region.theme && (
                  <p className="text-sm text-primary font-medium">{region.theme}</p>
                )}
                <p className="text-xs text-muted-foreground">{region.description}</p>
                {region.events.length > 0 && (
                  <p className="text-xs text-secondary font-medium">
                    {region.visited ? "Evento concluso" : "Prossimo evento"}
                  </p>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}