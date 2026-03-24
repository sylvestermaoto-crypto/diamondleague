import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function StandingsPage() {
  const standings = await api<any[]>("/standings");

  const group = (zone: string, division: string) =>
    standings
      .filter((s) => s.zone === zone && s.division === division)
      .sort((a, b) => b.points - a.points || b.runDifference - a.runDifference)
      .slice(0, 4);

  const groups = [
    ["Southern Men", group("SOUTHERN", "MEN")],
    ["Northern Men", group("NORTHERN", "MEN")],
    ["Southern Ladies", group("SOUTHERN", "LADIES")],
    ["Northern Ladies", group("NORTHERN", "LADIES")],
  ] as const;

  return (
    <AppShell title="Top 4 teams from each zone qualify for the Top 8 championship.">
      <div className="grid gap-6 xl:grid-cols-2">
        {groups.map(([title, rows]) => (
          <div key={title} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">{title}</h2>
            <div className="mt-4 space-y-3">
              {rows.map((row) => (
                <div key={row.id} className="rounded-2xl bg-slate-100 p-3">
                  <p className="font-semibold">{row.teamId}</p>
                  <p className="text-sm text-slate-700">Points {row.points}, RF {row.runsFor}, RA {row.runsAgainst}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
