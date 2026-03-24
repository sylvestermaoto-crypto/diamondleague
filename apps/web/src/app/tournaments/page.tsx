import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function TournamentsPage() {
  const tournaments = await api<any[]>("/tournaments");

  return (
    <AppShell title="Season tournaments for Men and Ladies.">
      <div className="space-y-4">
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">{tournament.name}</h2>
            <p className="text-slate-700 mt-2">
              {new Date(tournament.startDate).toDateString()} to {new Date(tournament.endDate).toDateString()}
            </p>
            <p className="text-sm text-slate-700 mt-2">Qualifying teams: {tournament.qualifyingTeams}</p>
            <p className="text-sm text-slate-700">Divisions: {tournament.divisions}</p>
            <p className="text-sm text-slate-700">{tournament.qualificationRule}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
