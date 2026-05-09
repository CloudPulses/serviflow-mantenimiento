import { Search, Monitor, Snowflake, Car, Server } from 'lucide-react';

export default function Equipment() {
  const equips = [
    { id: 'EQ-001', name: 'Aire Acondicionado Central', ref: 'Carrier 24000 BTU', type: 'AC', client: 'Acme S.A.S', lastMaintained: 'Hace 2 meses', status: 'Operativo' },
    { id: 'EQ-002', name: 'Nevera Exhibidora', ref: 'Mabe 400L', type: 'Refrigeración', client: 'Tienda La 45', lastMaintained: 'Hoy', status: 'En revisión' },
    { id: 'EQ-003', name: 'Servidor Principal', ref: 'Dell PowerEdge', type: 'Computación', client: 'Universidad Nacional', lastMaintained: 'Hace 5 meses', status: 'Operativo' },
    { id: 'EQ-004', name: 'AC Automotriz', ref: 'Toyota Hilux 2022', type: 'Autos', client: 'Flota Transportes', lastMaintained: 'Hace 1 año', status: 'Alerta' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'AC': case 'Refrigeración': return <Snowflake className="w-5 h-5 text-blue-500" />;
      case 'Computación': return <Server className="w-5 h-5 text-indigo-500" />;
      case 'Autos': return <Car className="w-5 h-5 text-slate-500" />;
      default: return <Monitor className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="animate-in fade-in duration-500 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Base de Equipos</h1>
          <p className="text-slate-500">Gestión de todos los elementos registrados que reciben mantenimiento.</p>
        </div>
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Buscar equipo o serie..." 
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full sm:w-64 text-sm transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <span className="text-sm font-semibold text-slate-600">Catálogo de Activos</span>
        </div>
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="min-w-full divide-y divide-slate-100">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Equipo</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Cliente Asignado</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Últ. Mantenimiento</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Estado Actual</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {equips.map((eq) => (
                <tr key={eq.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 border border-slate-200 bg-slate-50 rounded-xl text-slate-600">
                        {getIcon(eq.type)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-800">{eq.name}</div>
                        <div className="text-xs text-slate-500 font-medium mt-0.5">{eq.id} <span className="text-slate-300 px-1">•</span> {eq.ref}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">
                    {eq.client}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                    {eq.lastMaintained}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 inline-flex text-[11px] leading-5 font-bold uppercase tracking-wider rounded-md 
                      ${eq.status === 'Operativo' ? 'bg-emerald-100 text-emerald-800' : 
                        eq.status === 'En revisión' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                      {eq.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-bold">
                    <button className="text-blue-600 hover:text-blue-800 transition mr-4 tracking-tight">Historial</button>
                    <button className="text-slate-400 hover:text-slate-700 transition tracking-tight">Editar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
