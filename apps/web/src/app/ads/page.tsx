import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function AdsPage() {
  const ads = await api<any[]>("/ads");

  return (
    <AppShell title="Ad placements for player upgrades and revenue generation.">
      <div className="space-y-4">
        {ads.map((ad) => (
          <div key={ad.id} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">{ad.title}</h2>
            <p className="text-slate-700 mt-2">{ad.body}</p>
            <p className="text-sm text-slate-700 mt-2">Placement: {ad.placement}</p>
            <button className="mt-3 rounded-2xl bg-slate-900 px-4 py-2 text-white">{ad.cta}</button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
