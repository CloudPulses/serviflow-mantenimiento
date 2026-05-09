import { Users, Clock, CheckCircle, Wrench } from 'lucide-react';

export default function Overview() {
  const stats = [
    { name: 'Peticiones Pendientes', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { name: 'Mantenimientos Hoy', value: '8', icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Completados (Semana)', value: '34', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Clientes Totales', value: '156', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Panel de Control</h1>
          <p className="text-slate-500">Supervisión general de solicitudes y mantenimientos activos.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">{stat.name}</p>
              <p className="text-xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 overflow-hidden flex flex-col">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <span className="text-sm font-semibold text-slate-600">Mantenimientos Asignados para Hoy</span>
        </div>
        <div className="overflow-x-auto p-4 md:p-6">
          <table className="min-w-full divide-y divide-slate-100">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Hora</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Cliente / Empresa</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Servicio</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Operario</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-sm">
              {[
                { time: '08:00 AM', client: 'Acme S.A.S', service: 'Mantenimiento AC Central', op: 'Juan Pérez', status: 'En progreso', color: 'bg-blue-100 text-blue-800' },
                { time: '10:30 AM', client: 'Carlos Martínez', service: 'Reparación Nevera', op: 'Luis Gómez', status: 'Pendiente', color: 'bg-amber-100 text-amber-800' },
                { time: '02:00 PM', client: 'Universidad Nacional', service: 'Limpieza Computadores', op: 'Ana Silva', status: 'Pendiente', color: 'bg-amber-100 text-amber-800' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap font-medium text-slate-800">{row.time}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-slate-600">{row.client}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-slate-600">{row.service}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-slate-600">{row.op}</td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 inline-flex text-[11px] leading-5 font-bold uppercase tracking-wider rounded-md ${row.color}`}>
                      {row.status}
                    </span>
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
