import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Building2, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Booking() {
  const [type, setType] = useState<'particular' | 'empresa'>('particular');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-8 font-semibold tracking-tight transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver al inicio
        </Link>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-10 border-b border-slate-100">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Agendar Cita</h1>
            <p className="text-slate-500">Por favor, indícanos tus datos para coordinar el servicio lo más pronto posible.</p>
          </div>
          
          <div className="p-6 md:p-10">
            {submitted ? (
              <div className="bg-green-50/50 border border-green-100 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">Solicitud Enviada</h2>
                <p className="text-slate-600 text-lg">
                  {type === 'particular' 
                    ? "Pronto te llamaremos para agendar el mantenimiento en el espacio que más te quede conveniente."
                    : "Pronto te contactaremos para detallar más sobre la fecha, el día y la hora del mantenimiento en un periodo inferior a 24 horas."
                  }
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm font-bold text-blue-600 hover:text-blue-700 transition tracking-tight"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
                  <button
                    type="button"
                    onClick={() => setType('particular')}
                    className={cn(
                      "flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all",
                      type === 'particular' ? "bg-white shadow text-blue-600" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <User className="w-4 h-4" /> Particular
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('empresa')}
                    className={cn(
                      "flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all",
                      type === 'empresa' ? "bg-white shadow text-blue-600" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <Building2 className="w-4 h-4" /> Empresa
                  </button>
                </div>

                <div className="space-y-6 animate-in fade-in duration-300">
                  {type === 'particular' ? (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Nombre completo</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="Ej. Carlos Martínez" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Correo electrónico</label>
                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="carlos@ejemplo.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Número de teléfono celular</label>
                        <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="320 XXX XXXX" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Nombre de la Empresa</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="Acme S.A.S" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Correo de contacto</label>
                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="contacto@empresa.com" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Número de Celular</label>
                          <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="320 XXX XXXX" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Número Fijo</label>
                          <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="601 XXX XXXX" />
                        </div>
                      </div>
                    </>
                  )}
                  
                  <div className="pt-8 border-t border-slate-100 flex items-center justify-between mt-8">
                    <p className="text-xs text-slate-500 italic hidden sm:block">Un asesor se contactará para coordinar.</p>
                    <button type="submit" className="w-full sm:w-auto px-8 bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition">
                      Confirmar Solicitud
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
