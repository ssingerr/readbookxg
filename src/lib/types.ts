export type Character = {
  id: string;
  name: string;
  styleName: string;
  era: string;
  summary: string;
  startYear: number;
  endYear: number;
};

export type LocationPoint = {
  id: string;
  name: string;
  x: number;
  y: number;
};

export type RouteEvent = {
  id: string;
  characterId: string;
  locationId: string;
  year: string;
  title: string;
  mapQuote: string;
  summary: string;
  importance: string;
  relatedPeople: string[];
  keywords: string[];
};

export type RoutePlan = {
  characterId: string;
  routeOrder: string[];
};
