import { Download, TrendingUp, TrendingDown } from 'lucide-react';

export default function Reports() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Informes y Resúmenes</h1>
          <p className="text-slate-500">Visualiza métricas clave y exporta registros mantenimientos.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 text-sm">
          <Download className="w-4 h-4" /> Exportar a Excel
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-2">Mantenimientos Totales (Mes)</h3>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-extrabold text-slate-800">142</span>
            <span className="flex items-center text-sm text-green-600 font-bold mb-1">
              <TrendingUp className="w-4 h-4 mr-1" /> +12%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-2">Nuevos Clientes</h3>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-extrabold text-slate-800">28</span>
            <span className="flex items-center text-sm text-green-600 font-bold mb-1">
              <TrendingUp className="w-4 h-4 mr-1" /> +5%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-2">Tiempo Promedio Res.</h3>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-extrabold text-slate-800">4.5h</span>
            <span className="flex items-center text-sm text-red-600 font-bold mb-1">
              <TrendingDown className="w-4 h-4 mr-1" /> -2%
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center flex-wrap gap-4">
          <h2 className="text-sm font-semibold text-slate-600">Últimos Registros</h2>
          <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
            <option>Últimos 7 días</option>
            <option>Este mes</option>
            <option>Mes anterior</option>
          </select>
        </div>

        <div className="overflow-x-auto p-4 md:p-6">
          <table className="min-w-full divide-y divide-slate-100">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Fecha</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Cliente</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Servicio</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Documento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-sm text-slate-600">
              {[
                { id: '#MTN-8942', date: '21 Oct 2023', client: 'Acme S.A.S', service: 'Preventivo AC Central' },
                { id: '#MTN-8941', date: '20 Oct 2023', client: 'Carlos Martínez', service: 'Reparación Nevera Mabe' },
                { id: '#MTN-8940', date: '20 Oct 2023', client: 'Universidad Nacional', service: 'Limpieza Integral Servidores' },
                { id: '#MTN-8939', date: '19 Oct 2023', client: 'Flota Transportes', service: 'Carga Gas AC Hilux' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 font-mono font-bold text-slate-700">{row.id}</td>
                  <td className="px-4 py-4 font-medium">{row.date}</td>
                  <td className="px-4 py-4 font-bold text-slate-800">{row.client}</td>
                  <td className="px-4 py-4 font-medium">{row.service}</td>
                  <td className="px-4 py-4 text-right">
                    <button className="text-blue-600 font-bold hover:text-blue-800 tracking-tight transition-colors">PDF</button>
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
