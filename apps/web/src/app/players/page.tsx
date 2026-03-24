import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function PlayersPage() {
  const [players, ads] = await Promise.all([
    api<any[]>("/players"),
    api<any[]>("/ads"),
  ]);

  return (
    <AppShell title="Player ratings, upgrades, and monetization placements.">
      <div className="space-y-4">
        {ads.map((ad) => (
          <div key={ad.id} className="rounded-3xl border border-amber-300 bg-amber-50 p-5 shadow-sm">
            <p className="text-sm font-semibold text-amber-700">Sponsored upgrade</p>
            <h2 className="text-xl font-bold mt-1">{ad.title}</h2>
            <p className="mt-2 text-slate-700">{ad.body}</p>
            <button className="mt-3 rounded-2xl bg-slate-900 px-4 py-2 text-white">{ad.cta}</button>
          </div>
        ))}

        {players.map((player) => (
          <div key={player.id} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">{player.firstName} {player.lastName}</h2>
            <p className="text-slate-600">{player.team?.name}, {player.position}, age {player.age}</p>
            <p className="mt-2 text-sm text-slate-700">
              Rating {String(player.rating)}, potential {String(player.potential)}, peak age {player.peakAge}, market value {String(player.marketValue)}
            </p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
