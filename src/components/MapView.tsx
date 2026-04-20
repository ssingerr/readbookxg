import { useMemo, useRef, useState } from "react";
import type { LocationPoint, RouteEvent } from "@/lib/types";

type Props = {
  locationsById: Record<string, LocationPoint>;
  allLocations: LocationPoint[];
  orderedEvents: RouteEvent[];
  selectedEventId: string;
  onSelect: (eventId: string) => void;
  onLocationChange: (locationId: string, x: number, y: number) => void;
};

export function MapView({
  locationsById,
  allLocations,
  orderedEvents,
  selectedEventId,
  onSelect,
  onLocationChange
}: Props) {
  const points = orderedEvents.map((event) => ({ event, location: locationsById[event.locationId] }));
  const [mapSrc, setMapSrc] = useState("/maps/han-late-map.png");
  const [calibrating, setCalibrating] = useState(false);
  const [draggingLocationId, setDraggingLocationId] = useState<string | null>(null);
  const [copyTip, setCopyTip] = useState("");
  const mapRef = useRef<HTMLDivElement | null>(null);

  const selectedQuote = orderedEvents.find((event) => event.id === selectedEventId)?.mapQuote;

  const calibrateJson = useMemo(() => JSON.stringify(allLocations, null, 2), [allLocations]);

  const updateByPointer = (locationId: string, clientX: number, clientY: number) => {
    const map = mapRef.current;
    if (!map) return;
    const rect = map.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const nx = Math.min(98, Math.max(2, Number(x.toFixed(2))));
    const ny = Math.min(98, Math.max(2, Number(y.toFixed(2))));
    onLocationChange(locationId, nx, ny);
  };

  return (
    <section className="panel map-view">
      <h2>东汉末全图（袁绍路线叠加）</h2>
      <div className="map-toolbar">
        <button type="button" onClick={() => setCalibrating((v) => !v)} className={calibrating ? "active" : ""}>
          {calibrating ? "退出校准模式" : "进入校准模式"}
        </button>
        {calibrating && (
          <>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(calibrateJson);
                setCopyTip("坐标 JSON 已复制");
                setTimeout(() => setCopyTip(""), 1500);
              }}
            >
              复制坐标 JSON
            </button>
            {copyTip && <span className="copy-tip">{copyTip}</span>}
          </>
        )}
      </div>
      <div
        ref={mapRef}
        className={`map-canvas ${calibrating ? "calibrating" : ""}`}
        role="img"
        aria-label="东汉末全图与袁绍路线"
        onPointerMove={(e) => {
          if (!calibrating || !draggingLocationId) return;
          updateByPointer(draggingLocationId, e.clientX, e.clientY);
        }}
        onPointerUp={() => setDraggingLocationId(null)}
        onPointerLeave={() => setDraggingLocationId(null)}
      >
        <img
          className="map-bg"
          src={mapSrc}
          alt="东汉末全图底图"
          onError={() => setMapSrc("/maps/han-late-map.svg")}
        />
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
              onPointerDown={(e) => {
                if (!calibrating) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDraggingLocationId(location.id);
                updateByPointer(location.id, e.clientX, e.clientY);
              }}
              title={`${location.name} · ${event.year}`}
            >
              <span>{location.name}</span>
              <em className="point-quote">{event.mapQuote}</em>
              {calibrating && (
                <small className="point-coords">
                  {location.x.toFixed(2)}, {location.y.toFixed(2)}
                </small>
              )}
            </button>
          );
        })}
        {selectedQuote && <div className="map-quote-banner">{selectedQuote}</div>}
        <div className="map-legend">
          已支持图片底图：优先读取 `public/maps/han-late-map.png`，不存在则回退到 SVG 演示图。
        </div>
      </div>
    </section>
  );
}
