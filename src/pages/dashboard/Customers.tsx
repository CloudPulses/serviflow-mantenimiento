import { useState, useEffect } from 'react';
import { Building2, User, Search, Filter } from 'lucide-react';
import { api } from '../../services/api';
import type { Client } from '../../types/api';

export default function Customers() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await api.clients.getAll();
        setClients(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar clientes');
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  if (loading) {
    return (
      <div className="animate-in fade-in duration-500 flex flex-col h-full">
        <div className="flex justify-center items-center h-full">
          <div className="text-slate-500">Cargando clientes...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="animate-in fade-in duration-500 flex flex-col h-full">
        <div className="flex justify-center items-center h-full">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </div>
    );
  }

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
          {clients.map((client) => (
            <li key={client.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-indigo-50 border-indigo-200 text-indigo-600">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    {client.displayName}
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-md border bg-indigo-100/50 border-indigo-200 text-indigo-700">
                      Empresa
                    </span>
                  </h3>
                  <div className="text-sm text-slate-500 min-w-0 flex items-center gap-2 font-medium mt-1">
                    <span className="truncate max-w-[120px] sm:max-w-none">ID: {client.id}</span>
                    <span className="text-slate-300">•</span>
                    <span className="shrink-0">Creado: {new Date(client.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 sm:ml-4 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100">
                <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
                <div>
                  <span className={`px-3 py-1 rounded-md text-[11px] uppercase tracking-wider font-bold
                    ${client.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                    {client.active ? 'Activo' : 'Inactivo'}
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
