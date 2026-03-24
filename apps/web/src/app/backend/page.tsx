import { AppShell } from "../../components/app-shell";

const routes = [
  "POST /api/auth/login",
  "GET /api/clubs",
  "GET /api/players",
  "POST /api/players",
  "PATCH /api/players/:id",
  "GET /api/standings",
  "POST /api/matches/simulate",
  "GET /api/transfers",
  "POST /api/transfers",
  "POST /api/transfers/:id/bids",
  "GET /api/tournaments",
  "GET /api/ads",
  "GET /api/challenges",
  "POST /api/challenges"
];

export default function BackendPage() {
  return (
    <AppShell title="API routes for the updated league and tournament system.">
      <div className="rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold">Routes</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {routes.map((route) => (
            <div key={route} className="rounded-2xl bg-slate-100 p-3 font-mono text-sm">
              {route}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
