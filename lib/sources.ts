import { Source } from "./types";

// Real-estate focused sources for Charleston, SC
const SOURCES: Source[] = [
  // City of Charleston agendas (high-signal for development/land/permits)
  {
    id: "chs-agenda-planning-commission",
    name: "City of Charleston – Planning Commission (Agenda RSS)",
    url: "https://www.charleston-sc.gov/RSSFeed.aspx?CID=Planning-Commission-30&ModID=63",
    homepage: "https://www.charleston-sc.gov/rss.aspx",
    type: "rss",
    category: "gov",
    state: "sc",
    city: "charleston",
  },
  {
    id: "chs-agenda-real-estate-committee",
    name: "City of Charleston – Real Estate Committee (Agenda RSS)",
    url: "https://www.charleston-sc.gov/RSSFeed.aspx?CID=Real-Estate-Committee-13&ModID=65",
    homepage: "https://www.charleston-sc.gov/rss.aspx",
    type: "rss",
    category: "gov",
    state: "sc",
    city: "charleston",
  },
  {
    id: "chs-agenda-technical-review",
    name: "City of Charleston – Technical Review Committee (Agenda RSS)",
    url: "https://www.charleston-sc.gov/RSSFeed.aspx?CID=Technical-Review-Committee-80&ModID=63",
    homepage: "https://www.charleston-sc.gov/rss.aspx",
    type: "rss",
    category: "gov",
    state: "sc",
    city: "charleston",
  },

  // Local TV / Biz that sometimes publish RE stories (kept for breadth)
  {
    id: "wcbd",
    name: "WCBD News 2 – CountOn2",
    url: "https://www.counton2.com/feed/",
    homepage: "https://www.counton2.com/",
    type: "rss",
    category: "tv",
    state: "sc",
    city: "charleston",
  },
  {
    id: "abcnews4",
    name: "ABC News 4 – RSS Index",
    url: "https://abcnews4.com/topic/RSS",
    homepage: "https://abcnews4.com/topic/RSS",
    type: "rss",
    category: "tv",
    state: "sc",
    city: "charleston",
  },
  {
    id: "fox24",
    name: "FOX 24 Charleston",
    url: "https://foxcharleston.com/feed",
    homepage: "https://foxcharleston.com/",
    type: "rss",
    category: "tv",
    state: "sc",
    city: "charleston",
  },

  // Newspapers (best-effort; some items may be paywalled)
  {
    id: "pnc-business",
    name: "The Post and Courier – Business (best-effort)",
    url: "https://postandcourier.com/search/?f=rss&t=article&c=business",
    homepage: "https://postandcourier.com/business/",
    type: "rss",
    category: "biz",
    state: "sc",
    city: "charleston",
  },
  {
    id: "pnc-real-estate",
    name: "The Post and Courier – Real Estate (best-effort)",
    url: "https://postandcourier.com/search/?f=rss&t=article&c=real_estate",
    homepage: "https://postandcourier.com/real-estate/",
    type: "rss",
    category: "biz",
    state: "sc",
    city: "charleston",
  },
];

export function getAvailableRegions() {
  const byState: Record<string, Set<string>> = {};
  for (const s of SOURCES) {
    if (!byState[s.state]) byState[s.state] = new Set();
    byState[s.state].add(s.city);
  }
  return Object.entries(byState).map(([state, cities]) => ({
    state,
    cities: Array.from(cities).map((slug) => ({ slug, name: getCityDisplayName(state, slug), summary: "Real-estate headlines only" })),
  }));
}

export function getCitiesForState(state: string) {
  const seen = new Set<string>();
  const cities = SOURCES.filter(s => s.state === state).map(s => s.city);
  return cities.filter(c => (seen.has(c) ? false : (seen.add(c), true))).map(slug => ({ slug, name: getCityDisplayName(state, slug), summary: "Real-estate headlines only" }));
}

export function getCityDisplayName(state: string, city: string) {
  if (state === "sc" && city === "charleston") return "Charleston, South Carolina";
  return `${city}, ${state.toUpperCase()}`;
}

export function getSourcesForCity(state: string, city: string) {
  return SOURCES.filter(s => s.state === state && s.city === city);
}

export function groupedSources() {
  const out: Record<string, Record<string, Source[]>> = {};
  for (const s of SOURCES) {
    out[s.state] ||= {};
    out[s.state][s.city] ||= [];
    out[s.state][s.city].push(s);
  }
  return out;
}
