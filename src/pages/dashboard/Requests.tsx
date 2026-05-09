import { CheckCircle, XCircle } from 'lucide-react';

export default function Requests() {
  const requests = [
    { id: 'REQ-01', type: 'Empresa', name: 'Acme S.A.S', contact: 'contacto@acme.com', phone: '320 123 4567', date: '21 Oct, 09:30 AM', status: 'Nuevo' },
    { id: 'REQ-02', type: 'Particular', name: 'María Rodríguez', contact: 'maria@email.com', phone: '314 987 6543', date: '21 Oct, 11:15 AM', status: 'Nuevo' },
    { id: 'REQ-03', type: 'Particular', name: 'Pedro Gómez', contact: 'pedrito@email.com', phone: '300 456 7890', date: '20 Oct, 04:45 PM', status: 'Contactado' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Peticiones Entrantes</h1>
          <p className="text-slate-500">Solicitudes generadas desde la página web (Landing page).</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <span className="text-sm font-semibold text-slate-600">Bandeja de Entrada</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {requests.map((req) => (
            <li key={req.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${req.type === 'Empresa' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {req.type}
                    </span>
                    <span className="text-xs text-slate-400 font-mono font-bold">{req.id}</span>
                    <span className="text-xs text-slate-400">{req.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{req.name}</h3>
                  <div className="mt-1 flex gap-4 text-sm text-slate-500 font-medium">
                    <span>{req.contact}</span>
                    <span className="text-slate-300">•</span>
                    <span>{req.phone}</span>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none flex items-center justify-center gap-1 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
                    <XCircle className="w-4 h-4" /> Descartar
                  </button>
                  <button className="flex-1 sm:flex-none flex items-center justify-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm shadow-blue-200">
                    <CheckCircle className="w-4 h-4" /> Asignar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
