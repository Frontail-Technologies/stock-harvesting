import { createMap } from "svg-dotted-map";
import { cn } from "@/utils/cn";

const WIDTH = 100;
const HEIGHT = 112;

const CITIES: Array<{
  name: string;
  lat: number;
  lng: number;
  major?: boolean;
  side?: "left" | "right";
}> = [
  { name: "Mumbai", lat: 19.07, lng: 72.88, major: true, side: "left" },
  { name: "New Delhi", lat: 28.61, lng: 77.21, major: true, side: "right" },
  { name: "Bengaluru", lat: 12.97, lng: 77.59, side: "left" },
  { name: "Chennai", lat: 13.08, lng: 80.27, side: "right" },
  { name: "Kolkata", lat: 22.57, lng: 88.36, side: "right" },
  { name: "Ahmedabad", lat: 23.02, lng: 72.57, side: "left" },
  { name: "Hyderabad", lat: 17.39, lng: 78.49, side: "right" },
  { name: "Pune", lat: 18.52, lng: 73.86, side: "right" },
  { name: "Jaipur", lat: 26.91, lng: 75.79, side: "left" },
  { name: "Chandigarh", lat: 30.73, lng: 76.78, side: "right" },
  { name: "Kochi", lat: 9.93, lng: 76.27, side: "left" },
  { name: "Guwahati", lat: 26.14, lng: 91.74, side: "right" },
];

const MAP = createMap({
  width: WIDTH,
  height: HEIGHT,
  countries: ["IND"],
  region: { lat: { min: 6, max: 37.5 }, lng: { min: 67.5, max: 97.5 } },
  mapSamples: 9000,
});

const POINTS = MAP.points;
const MARKERS = MAP.addMarkers(
  CITIES.map((city) => ({ ...city, size: city.major ? 1.5 : 1 })),
);

export function IndiaDotMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Dotted map of India with the cities where many listed companies are based"
    >
      {POINTS.map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r={0.26}
          className="fill-landing-text-muted opacity-60 dark:opacity-90"
        />
      ))}
      {MARKERS.map((marker) => {
        const labelX = marker.side === "left" ? marker.x - 2.2 : marker.x + 2.2;
        return (
          <g key={marker.name}>
            <circle
              cx={marker.x}
              cy={marker.y}
              r={marker.size * 1.6}
              className="fill-brand-gold"
              opacity={0.18}
            />
            <circle
              cx={marker.x}
              cy={marker.y}
              r={marker.size * 0.95}
              className="fill-card stroke-brand-gold"
              strokeWidth={0.45}
            />
            <circle
              cx={marker.x}
              cy={marker.y}
              r={marker.size * 0.42}
              className="fill-brand-gold"
            />
            <text
              x={labelX}
              y={marker.y + 0.9}
              textAnchor={marker.side === "left" ? "end" : "start"}
              className="fill-foreground font-sans"
              style={{
                fontSize: marker.major ? 2.6 : 2.2,
                fontWeight: marker.major ? 700 : 500,
              }}
            >
              {marker.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
