import { aggregateFeed } from "@/lib/aggregate";
import { getSourcesForCity, getCityDisplayName } from "@/lib/sources";
import { FeedItem } from "@/components/FeedItem";

export const revalidate = 600; // ISR every 10 minutes

export default async function CityFeedPage({ params }: { params: { state: string; city: string }}) {
  const sources = getSourcesForCity(params.state, params.city);
  const items = await aggregateFeed(sources, "all"); // category param retained but ignored for RE-only behavior
  const cityName = getCityDisplayName(params.state, params.city);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold capitalize">{cityName} – Headlines</h1>
          <p className="text-gray-600">{items.length} real-estate stories • updated frequently</p>
        </div>
      </div>

      <ul className="space-y-4">
        {items.map((it) => (
          <FeedItem key={it.uid} item={it} />
        ))}
      </ul>

      <p className="text-xs text-gray-500">Headlines link to original publishers. Respect each publisher’s terms.</p>
    </div>
  );
}
