import Parser from "rss-parser";
import { AggregatedItem, Source } from "./types";
import { normalizeUrl } from "./utils";

const parser = new Parser({
  timeout: 15000,
  requestOptions: {
    headers: { "User-Agent": "se-re-news/1.0 (+https://yourdomain.com)" }
  }
});

// RE-only behavior baked in
export async function aggregateFeed(sources: Source[], category: string): Promise<AggregatedItem[]> {
  const filtered = category === "all" ? sources : sources.filter(s => s.category === category);
  const feeds = await Promise.allSettled(filtered.map(async (s) => {
    const feed = await parser.parseURL(s.url);
    return feed.items.map((it, idx): AggregatedItem => ({
      uid: `${s.id}-${idx}-${it.link}`,
      title: it.title || "Untitled",
      link: normalizeUrl(it.link || s.homepage || "#"),
      published: (it.isoDate || it.pubDate || new Date().toISOString()),
      summary: (it['content:encoded'] as string) || it.contentSnippet || it.content || "",
      sourceName: s.name,
      category: s.category,
    }));
  }));

  let items: AggregatedItem[] = feeds.flatMap(r => r.status === "fulfilled" ? r.value : []);

  // Real-estate keyword filter (always enforced)
  const RE_WORDS = [
    /real\s?estate/i,
    /multifamily|apartment(s)?/i,
    /office|industrial|retail|warehouse/i,
    /leasing|lease|tenant|landlord/i,
    /acre(s)?|parcel|\blot\b/i,
    /rezoning|entitlement|site plan|permit|approval/i,
    /construction|groundbreaking|development|redevelopment/i,
    /\bCRE\b|commercial real estate/i,
    /broker|brokerage|CBRE|Colliers|NAI|JLL|Cushman/i,
    /zoning|planning commission|board of architectural review/i,
  ];

  items = items.filter(i => {
    const hay = `${i.title}\n${i.summary || ""}`;
    return RE_WORDS.some(rx => rx.test(hay));
  });

  // de-dupe by link
  const seen = new Set<string>();
  const deduped = items.filter(i => {
    const key = normalizeUrl(i.link).toLowerCase();
    if (seen.has(key)) return false; seen.add(key); return true;
  });

  // sort by date desc
  deduped.sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime());
  return deduped.slice(0, 200);
}
