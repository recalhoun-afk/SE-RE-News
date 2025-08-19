import Link from "next/link";
import { AggregatedItem } from "@/lib/types";

export function FeedItem({ item }: { item: AggregatedItem }) {
  return (
    <li className="rounded-2xl border bg-white p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Link href={item.link} target="_blank" className="text-lg font-semibold leading-snug hover:underline">
            {item.title}
          </Link>
          {item.summary ? (
            <p className="text-sm text-gray-700 line-clamp-3" dangerouslySetInnerHTML={{ __html: item.summary }} />
          ) : null}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span>{new Date(item.published).toLocaleString()}</span>
            <span>•</span>
            <span className="text-gray-700">{item.sourceName}</span>
          </div>
        </div>
      </div>
    </li>
  );
}
