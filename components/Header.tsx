import Link from "next/link";

export function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl p-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-600">
            <path d="M4 10l8-6 8 6v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          <span className="font-bold">Southeast RE News</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/sc" className="hover:underline">South Carolina</Link>
          <Link href="/sources" className="hover:underline">Sources</Link>
        </nav>
      </div>
    </header>
  );
}
