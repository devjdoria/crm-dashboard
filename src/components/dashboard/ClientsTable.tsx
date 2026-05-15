import { clients } from "@/data/dashboard";

export default function ClientsTable() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Clientes recientes</h2>
          <p className="text-sm text-white/40">Resumen de cuentas activas</p>
        </div>
        <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black">
          Añadir cliente
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.04] text-white/50">
            <tr>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.email} className="border-t border-white/10">
                <td className="px-4 py-4 font-medium">{client.name}</td>
                <td className="px-4 py-4 text-white/50">{client.email}</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    {client.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">{client.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}