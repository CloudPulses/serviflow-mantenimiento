export default function Assign() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Asignar Mantenimiento</h1>
        <p className="text-slate-500">Asigna peticiones o crea nuevos mantenimientos para operarios.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-600">Formulario de Asignación</span>
            </div>
            <div className="p-6 md:p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cliente / Empresa</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all text-sm font-medium">
                      <option>Acme S.A.S</option>
                      <option>Universidad Nacional</option>
                      <option>María Rodríguez</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Equipo / Dirección</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all text-sm font-medium">
                      <option>Edificio Principal - AC Central</option>
                      <option>Sucursal Norte - 15 Computadores</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fecha Programada</label>
                    <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Hora</label>
                    <input type="time" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Operario Asignado</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all text-sm font-medium">
                    <option>Juan Pérez (Técnico HVAC)</option>
                    <option>Luis Gómez (Refrigeración)</option>
                    <option>Ana Silva (Sistemas)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Notas del Servicio</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium" placeholder="Detalles sobre lo que se debe revisar..."></textarea>
                </div>

                <div className="pt-4 flex justify-end">
                  <button type="button" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition w-full sm:w-auto">
                    Confirmar Asignación
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-800 overflow-hidden flex flex-col">
            <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-800/80">
              <h3 className="font-bold text-white text-sm">Disponibilidad de hoy</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                <li className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                  <span className="font-medium text-slate-200 text-sm">Juan Pérez</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-400 px-2.5 py-1 rounded-md">Ocupado</span>
                </li>
                <li className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                  <span className="font-medium text-slate-200 text-sm">Luis Gómez</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-md">Libre (10-14h)</span>
                </li>
                <li className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                  <span className="font-medium text-slate-200 text-sm">Ana Silva</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-md">Libre (Tarde)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
