import {
  BarChart3,
  LayoutDashboard,
  Settings,
  Users,
  WalletCards,
} from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Clientes", icon: Users },
  { label: "Ingresos", icon: WalletCards },
  { label: "Analytics", icon: BarChart3 },
  { label: "Ajustes", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-white/10 bg-black p-6 text-white lg:block">
      <div className="mb-10">
        <h1 className="text-xl font-bold">CRMFlow</h1>
        <p className="text-sm text-white/40">Business dashboard</p>
      </div>

      <nav className="space-y-2">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                index === 0
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}