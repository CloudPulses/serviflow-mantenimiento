import { Link } from 'react-router-dom';
import { Phone, CheckCircle, Wrench, Snowflake, Monitor, Car } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900 overflow-hidden overflow-y-auto">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-50 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">Manteni<span className="text-blue-600">Pro</span></span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <a href="#servicios" className="hover:text-blue-600 transition-colors">Servicios</a>
            <a href="#como-funciona" className="hover:text-blue-600 transition-colors">Soporte</a>
          </nav>
          <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200 bg-white shadow-sm">
              Ingresar
            </Link>
            <Link 
              to="/agendar" 
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-md shadow-blue-200"
            >
              Agendar Mantenimiento
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center lg:pt-32 lg:pb-36">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              Expertos en mantener tu vida <br className="hidden md:block"/> 
              <span className="text-blue-600">funcionando al 100%.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-500 mx-auto mb-10">
              Ofrecemos servicios especializados de reparación y mantenimiento preventivo para aires acondicionados, neveras, equipos de cómputo y climatización automotriz para empresas y hogares.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/agendar" 
                className="px-8 py-3.5 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-lg shadow-blue-200"
              >
                Agendar mi cita
              </Link>
              <a 
                href="#contacto" 
                className="px-8 py-3.5 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 shadow-sm"
              >
                Contáctanos
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicios" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Servicios Especializados</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg">Nuestros técnicos altamente calificados están listos para resolver cualquier problema con rapidez y garantía.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Snowflake, title: 'Refrigeración y AC', desc: 'Mantenimiento y reparación de aires acondicionados, neveras y cuartos fríos.' },
                { icon: Monitor, title: 'Equipos de Cómputo', desc: 'Limpieza, optimización y reparación de computadoras de escritorio y servidores.' },
                { icon: Car, title: 'Climatización Automotriz', desc: 'Servicio de aire acondicionado para vehículos particulares y flotas comerciales.' },
              ].map((svc, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                    <svc.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{svc.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Integrated Footer Info (Floating Style) */}
      <footer className="fixed bottom-6 right-6 flex items-center gap-6 bg-white/90 backdrop-blur px-6 py-3 rounded-full border border-slate-200 shadow-lg text-[13px] z-40">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="font-medium text-slate-700">Servicio Técnico Activo</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-600 font-medium hidden sm:flex">
            <Phone className="w-4 h-4 text-blue-600" />
            +57 320 123 4567
          </div>
        </div>
      </footer>
    </div>
  );
}
