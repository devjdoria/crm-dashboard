import ActivityPanel from "@/components/dashboard/ActivityPanel";
import ClientsTable from "@/components/dashboard/ClientsTable";
import RevenueChart from "@/components/dashboard/RevenueChart";
import Sidebar from "@/components/dashboard/Sidebar";
import StatCards from "@/components/dashboard/StatCards";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex">
        <Sidebar />

        <section className="flex-1 p-5 lg:p-8">
          <header className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm text-white/40">Demo SaaS Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold md:text-5xl">
                Gestión simple para negocios modernos
              </h1>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm text-white/60">
              Abril 2026
            </div>
          </header>

          <StatCards />

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <RevenueChart />
              <ClientsTable />
            </div>

            <ActivityPanel />
          </div>
        </section>
      </div>
    </main>
  );
}
