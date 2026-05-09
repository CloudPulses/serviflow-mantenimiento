export default function MaintenanceForm() {
  return (
    <div className="animate-in fade-in duration-500 max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Reporte de Mantenimiento</h1>
        <p className="text-slate-500 text-sm">Formulario a llenar por el operario una vez finalizado el trabajo.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <span className="text-sm font-semibold text-slate-600">Completar Servicio</span>
        </div>
        <div className="p-6 md:p-8">
          <form className="space-y-6">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-6">
              <div className="text-sm text-slate-700 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mantenimiento ID</span>
                  <span className="font-mono font-bold">#MTN-8942</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cliente</span>
                  <span className="font-medium">Acme S.A.S</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Referencia Equipo</span>
                  <span className="font-medium">AC Carrier 24000 BTU</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Estado del Equipo</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all text-sm font-medium">
                  <option>Operativo</option>
                  <option>Requiere repuestos</option>
                  <option>Fuera de servicio</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Garantía Aplica</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all text-sm font-medium">
                  <option>No</option>
                  <option>Sí</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Trabajo Realizado</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium" placeholder="Limpieza de filtros, ajuste de gas refrigerante..."></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Repuestos Utilizados</label>
              <textarea rows={2} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium" placeholder="1x Filtro estándar, 200g Gas R410A"></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Adjuntar Evidencia Fotográfica (Opcional)</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl bg-slate-50/50 transition-colors hover:bg-slate-50">
                <div className="space-y-2 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-slate-200 shadow-sm mx-auto mb-3">
                    <svg className="h-6 w-6 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex text-sm text-slate-600 justify-center font-medium">
                    <label htmlFor="file-upload" className="relative cursor-pointer text-blue-600 hover:text-blue-700 focus-within:outline-none">
                      <span>Subir archivos</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                    </label>
                    <p className="pl-1">o arrastra y suelta</p>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">PNG, JPG hasta 10MB</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3 mt-6">
              <button type="button" className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 font-bold py-3 px-6 rounded-xl hover:bg-slate-50 shadow-sm transition-colors text-sm">
                Guardar Borrador
              </button>
              <button type="button" className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 text-sm">
                Completar y Cerrar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
