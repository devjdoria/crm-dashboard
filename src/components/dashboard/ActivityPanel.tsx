import { activities } from "@/data/dashboard";

export default function ActivityPanel() {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <h2 className="mb-1 text-xl font-semibold">Actividad reciente</h2>
      <p className="mb-6 text-sm text-white/40">Últimos movimientos</p>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity} className="flex gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-white" />
            <p className="text-sm leading-relaxed text-white/60">{activity}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}