import Link from "next/link";
import type { ReactNode } from "react";

const links = [
  ["Dashboard", "/dashboard"],
  ["Teams", "/teams"],
  ["Standings", "/standings"],
  ["Tournaments", "/tournaments"],
  ["Players", "/players"],
  ["Transfers", "/transfers"],
  ["Ads", "/ads"],
  ["Backend", "/backend"],
];

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl p-6">
        <div className="mb-6 rounded-3xl border bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold">DiamondLeague</h1>
          <p className="mt-2 text-slate-600">{title}</p>
        </div>
        <nav className="mb-6 flex flex-wrap gap-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-2xl border bg-white px-4 py-2 text-sm shadow-sm">
              {label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
