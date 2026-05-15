const bars = [35, 55, 42, 70, 62, 85, 76, 92, 78, 96, 88, 100];

export default function RevenueChart() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <div className="mb-8">
        <h2 className="text-xl font-semibold">Ingresos</h2>
        <p className="text-sm text-white/40">Evolución mensual simulada</p>
      </div>

      <div className="flex h-64 items-end gap-3">
        {bars.map((height, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-3">
            <div
              className="w-full rounded-t-xl bg-white/80"
              style={{ height: `${height}%` }}
            />
            <span className="text-xs text-white/30">{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}