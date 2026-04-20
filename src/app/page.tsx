"use client";

import { useEffect, useMemo, useState } from "react";
import { CharacterHeader } from "@/components/CharacterHeader";
import { EventPanel } from "@/components/EventPanel";
import { MapView } from "@/components/MapView";
import { RouteList } from "@/components/RouteList";
import { locations, quickQuestions, routeEvents, routePlan, yuanshaoCharacter } from "@/data/yuanshao";
import type { LocationPoint } from "@/lib/types";

export default function HomePage() {
  const locationStorageKey = "sanguo:yuanshao:locations:v1";
  const orderedEvents = useMemo(
    () => routePlan.routeOrder.map((id) => routeEvents.find((event) => event.id === id)).filter(Boolean),
    []
  ) as typeof routeEvents;

  const defaultEventId = "ys_05_yecheng";
  const [selectedEventId, setSelectedEventId] = useState(defaultEventId);
  const [locationState, setLocationState] = useState<LocationPoint[]>(locations);

  useEffect(() => {
    const raw = window.localStorage.getItem(locationStorageKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as LocationPoint[];
      if (!Array.isArray(parsed)) return;
      const isValid = parsed.every(
        (item) =>
          typeof item?.id === "string" &&
          typeof item?.name === "string" &&
          typeof item?.x === "number" &&
          typeof item?.y === "number"
      );
      if (!isValid) return;
      setLocationState(parsed);
    } catch {
      // ignore invalid local cache
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(locationStorageKey, JSON.stringify(locationState));
  }, [locationState]);

  const locationsById = useMemo(() => {
    return Object.fromEntries(locationState.map((location) => [location.id, location]));
  }, [locationState]);

  const selectedEvent = orderedEvents.find((event) => event.id === selectedEventId) ?? orderedEvents[0];
  const selectedLocation = locationsById[selectedEvent.locationId];

  return (
    <main className="app-shell">
      <CharacterHeader character={yuanshaoCharacter} />
      <div className="layout">
        <RouteList orderedEvents={orderedEvents} selectedEventId={selectedEventId} onSelect={setSelectedEventId} />
        <MapView
          orderedEvents={orderedEvents}
          locationsById={locationsById}
          allLocations={locationState}
          selectedEventId={selectedEventId}
          onSelect={setSelectedEventId}
          onLocationChange={(locationId, x, y) => {
            setLocationState((prev) =>
              prev.map((location) => (location.id === locationId ? { ...location, x, y } : location))
            );
          }}
        />
        <EventPanel event={selectedEvent} location={selectedLocation} quickQuestions={quickQuestions} />
      </div>
    </main>
  );
}
