"use client";

import { useMemo, useState } from "react";
import { CharacterHeader } from "@/components/CharacterHeader";
import { EventPanel } from "@/components/EventPanel";
import { MapView } from "@/components/MapView";
import { RouteList } from "@/components/RouteList";
import { locations, quickQuestions, routeEvents, routePlan, yuanshaoCharacter } from "@/data/yuanshao";

export default function HomePage() {
  const orderedEvents = useMemo(
    () => routePlan.routeOrder.map((id) => routeEvents.find((event) => event.id === id)).filter(Boolean),
    []
  ) as typeof routeEvents;

  const defaultEventId = "ys_04_yecheng";
  const [selectedEventId, setSelectedEventId] = useState(defaultEventId);

  const locationsById = useMemo(() => {
    return Object.fromEntries(locations.map((location) => [location.id, location]));
  }, []);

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
          selectedEventId={selectedEventId}
          onSelect={setSelectedEventId}
        />
        <EventPanel event={selectedEvent} location={selectedLocation} quickQuestions={quickQuestions} />
      </div>
    </main>
  );
}
