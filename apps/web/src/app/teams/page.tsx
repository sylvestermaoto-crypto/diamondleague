import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function TeamsPage() {
  const clubs = await api<any[]>("/clubs");

  const southern = clubs.filter((c) => c.zone === "SOUTHERN");
  const northern = clubs.filter((c) => c.zone === "NORTHERN");

  return (
    <AppShell title="All clubs and team names by zone.">
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">Southern Zone</h2>
          <div className="mt-4 grid gap-3">
            {southern.map((club) => (
              <div key={club.id} className="rounded-2xl bg-slate-100 p-3">
                <p className="font-semibold">{club.name}</p>
                <p className="text-sm text-slate-700">{club.city}</p>
                <p className="text-sm text-slate-700">{club.teams.map((t: any) => t.name).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">Northern Zone</h2>
          <div className="mt-4 grid gap-3">
            {northern.map((club) => (
              <div key={club.id} className="rounded-2xl bg-slate-100 p-3">
                <p className="font-semibold">{club.name}</p>
                <p className="text-sm text-slate-700">{club.city}</p>
                <p className="text-sm text-slate-700">{club.teams.map((t: any) => t.name).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
