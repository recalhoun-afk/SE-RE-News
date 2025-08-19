export type SourceCategory = "gov" | "biz" | "tv" | "brokers";
export type SourceType = "rss" | "api";

export interface Source {
  id: string;
  name: string;
  url: string;
  homepage?: string;
  type: SourceType;
  category: SourceCategory;
  state: string;
  city: string;
}

export interface AggregatedItem {
  uid: string;
  title: string;
  link: string;
  published: string;
  summary?: string;
  sourceName: string;
  category: SourceCategory;
}
