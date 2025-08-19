import Link from "next/link";
import { getCitiesForState } from "@/lib/sources";

export default function StatePage({ params }: { params: { state: string } }) {
  const cities = getCitiesForState(params.state);
  if (!cities.length) return <div>No cities configured yet.</div>;
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold capitalize">{params.state}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cities.map((c) => (
          <Link key={c.slug} href={`/${params.state}/${c.slug}`} className="block rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold capitalize">{c.name}</h2>
            <p className="text-sm text-gray-600 mt-2">{c.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
