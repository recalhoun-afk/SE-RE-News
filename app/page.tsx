import Link from "next/link";
import { getAvailableRegions } from "@/lib/sources";

export default async function HomePage() {
  const regions = getAvailableRegions();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Southeast Real Estate News</h1>
      <p className="text-gray-600 max-w-3xl">
        Headlines from official city/county agendas and trusted outlets. Click a state/city to view its feed.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {regions.map((r) => (
          <Link key={r.state} href={`/${r.state}`} className="block rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold capitalize">{r.state}</h2>
            <p className="text-sm text-gray-600 mt-2">Cities: {r.cities.map(c => c.name).join(", ")}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h3 className="font-semibold mb-2">About</h3>
        <p className="text-sm text-gray-700">This site shows headlines/snippets only and always links to original publishers.</p>
      </div>
    </div>
  );
}
