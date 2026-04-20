import type { RouteEvent } from "@/lib/types";

type Props = {
  orderedEvents: RouteEvent[];
  selectedEventId: string;
  onSelect: (eventId: string) => void;
};

export function RouteList({ orderedEvents, selectedEventId, onSelect }: Props) {
  return (
    <aside className="panel route-list">
      <h2>袁绍路线</h2>
      <ol>
        {orderedEvents.map((event) => (
          <li key={event.id}>
            <button
              type="button"
              onClick={() => onSelect(event.id)}
              className={selectedEventId === event.id ? "active" : ""}
            >
              <span>{event.title.replace(/^.*?\s/, "")}</span>
              <small>{event.year}</small>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}
