import type { LocationPoint, RouteEvent } from "@/lib/types";

type Props = {
  locationsById: Record<string, LocationPoint>;
  orderedEvents: RouteEvent[];
  selectedEventId: string;
  onSelect: (eventId: string) => void;
};

export function MapView({ locationsById, orderedEvents, selectedEventId, onSelect }: Props) {
  const points = orderedEvents.map((event) => ({ event, location: locationsById[event.locationId] }));

  return (
    <section className="panel map-view">
      <h2>东汉末全图（袁绍路线叠加）</h2>
      <div className="map-canvas" role="img" aria-label="东汉末全图与袁绍路线">
        <img className="map-bg" src="/maps/han-late-map.svg" alt="东汉末全图底图" />
        <svg className="map-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
          {points.slice(0, -1).map((point, index) => {
            const next = points[index + 1];
            return (
              <line
                key={`${point.event.id}-${next.event.id}`}
                x1={point.location.x}
                y1={point.location.y}
                x2={next.location.x}
                y2={next.location.y}
                stroke="rgba(128, 78, 41, 0.45)"
                strokeWidth="0.8"
                strokeDasharray="1.5 1.2"
              />
            );
          })}
        </svg>

        {points.map(({ event, location }) => {
          const isActive = event.id === selectedEventId;
          return (
            <button
              key={event.id}
              className={`map-point ${isActive ? "active" : ""}`}
              type="button"
              style={{ left: `${location.x}%`, top: `${location.y}%` }}
              onClick={() => onSelect(event.id)}
              title={`${location.name} · ${event.year}`}
            >
              <span>{location.name}</span>
            </button>
          );
        })}
        <div className="map-legend">提示：将你的高清历史底图替换为 `public/maps/han-late-map.svg` 即可。</div>
      </div>
    </section>
  );
}
