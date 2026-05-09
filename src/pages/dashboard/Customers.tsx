import { Building2, User, Search, Filter } from 'lucide-react';

export default function Customers() {
  const users = [
    { id: 1, type: 'empresa', name: 'Acme S.A.S', email: 'contacto@acme.com', phone: '320 123 4567', totalEquips: 15, status: 'Activo' },
    { id: 2, type: 'institucion', name: 'Universidad Nacional', email: 'servicios@unal.edu.co', phone: '601 444 3333', totalEquips: 120, status: 'Activo' },
    { id: 3, type: 'particular', name: 'Carlos Martínez', email: 'carlos.m@email.com', phone: '314 987 6543', totalEquips: 2, status: 'Inactivo' },
    { id: 4, type: 'empresa', name: 'Flota Transportes', email: 'flota@transporte.com', phone: '310 555 4444', totalEquips: 8, status: 'Activo' },
  ];

  return (
    <div className="animate-in fade-in duration-500 flex flex-col h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Directorio de Clientes</h1>
          <p className="text-slate-500">Administra a tus clientes particulares, empresas e instituciones.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Buscar cliente..." 
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full sm:w-64 text-sm transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition font-semibold text-sm shadow-sm">
            <Filter className="w-4 h-4" /> Filtros
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1">
        <ul className="divide-y divide-slate-100">
          {users.map((user) => (
            <li key={user.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border 
                  ${user.type === 'particular' ? 'bg-orange-50 border-orange-200 text-orange-600' : 'bg-indigo-50 border-indigo-200 text-indigo-600'}`}>
                  {user.type === 'particular' ? <User className="w-6 h-6" /> : <Building2 className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    {user.name}
                    <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-md border 
                      ${user.type === 'particular' ? 'bg-orange-100/50 border-orange-200 text-orange-700' : 'bg-indigo-100/50 border-indigo-200 text-indigo-700'}`}>
                      {user.type}
                    </span>
                  </h3>
                  <div className="text-sm text-slate-500 min-w-0 flex items-center gap-2 font-medium mt-1">
                    <span className="truncate max-w-30 sm:max-w-none">{user.email}</span>
                    <span className="text-slate-300">•</span>
                    <span className="shrink-0">{user.phone}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 sm:ml-4 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-slate-800">{user.totalEquips}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Equipos</span>
                </div>
                <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
                <div>
                  <span className={`px-3 py-1 rounded-md text-[11px] uppercase tracking-wider font-bold
                    ${user.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                    {user.status}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
