import { stats } from "@/data/dashboard";

export default function StatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
        >
          <p className="text-sm text-white/50">{stat.label}</p>
          <div className="mt-4 flex items-end justify-between">
            <h3 className="text-3xl font-bold">{stat.value}</h3>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
              {stat.change}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}