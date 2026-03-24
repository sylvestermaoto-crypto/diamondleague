import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function DashboardPage() {
  const [clubs, tournaments, ads] = await Promise.all([
    api<any[]>("/clubs"),
    api<any[]>("/tournaments"),
    api<any[]>("/ads"),
  ]);

  const southern = clubs.filter((c) => c.zone === "SOUTHERN");
  const northern = clubs.filter((c) => c.zone === "NORTHERN");

  return (
    <AppShell title="Zonal league, Top 8 championship, seasonal tournaments, and upgrade monetization.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Southern clubs", String(southern.length)],
          ["Northern clubs", String(northern.length)],
          ["Tournaments", String(tournaments.length)],
          ["Active ads", String(ads.length)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">League format</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <p>Southern Zone and Northern Zone run the league season.</p>
            <p>Top 4 teams from each zone qualify for the Top 8 tournament.</p>
            <p>The Top 8 winner becomes the league champion.</p>
            <p>Easter, Selebi Phikwe Extravaganza, and Independence tournaments each qualify 8 teams for Men and 8 teams for Ladies through eliminations.</p>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">Current tournaments</h2>
          <div className="mt-4 space-y-3">
            {tournaments.map((t) => (
              <div key={t.id} className="rounded-2xl bg-slate-100 p-3">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-slate-700">{new Date(t.startDate).toDateString()} to {new Date(t.endDate).toDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
