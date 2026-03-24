import { AppShell } from "../../components/app-shell";
import { api } from "../../lib/api";

export default async function TransfersPage() {
  const transfers = await api<any[]>("/transfers");

  return (
    <AppShell title="Transfer market and bidding.">
      <div className="space-y-4">
        {transfers.map((transfer) => (
          <div key={transfer.id} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">Transfer listing</h2>
            <p className="text-sm text-slate-700 mt-2">Player ID: {transfer.playerId}</p>
            <p className="text-sm text-slate-700">Asking price: {String(transfer.askingPrice)}</p>
            <p className="text-sm text-slate-700">Status: {transfer.status}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
