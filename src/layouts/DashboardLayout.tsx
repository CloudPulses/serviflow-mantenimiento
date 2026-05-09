import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  CalendarPlus,
  ClipboardCheck,
  Monitor,
  Users,
  BarChart3,
  LogOut,
  Wrench,
  Menu,
  X,
  LucideIcon
} from 'lucide-react';
import { cn } from '../lib/utils';
import { getAuthToken, clearAuthToken } from '../services/api';

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
}

const navGroup1: NavItem[] = [
  { name: 'Calendario de Citas', href: '/dashboard', icon: LayoutDashboard, exact: true },
  { name: 'Peticiones', href: '/dashboard/peticiones', icon: Inbox },
  { name: 'Asignar Mantenimiento', href: '/dashboard/asignar', icon: CalendarPlus },
  { name: 'Formulario de Cierre', href: '/dashboard/mantenimiento', icon: ClipboardCheck },
  { name: 'Reportes e Informes', href: '/dashboard/informes', icon: BarChart3 },
];

const navGroup2: NavItem[] = [
  { name: 'Clientes', href: '/dashboard/clientes', icon: Users },
  { name: 'Productos / Activos', href: '/dashboard/equipos', icon: Monitor },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    clearAuthToken();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 font-sans">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-300 shadow-xl transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto flex flex-col shrink-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Manteni<span className="text-blue-500">Pro</span></span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-2 space-y-8">
          <div className="px-2">
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-4">Gestión Operativa</p>
            <nav className="space-y-1">
              {navGroup1.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.exact}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                    isActive 
                      ? "bg-blue-600 text-white" 
                      : "hover:bg-slate-800 text-slate-300"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="px-2">
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-4">Activos & CRM</p>
            <nav className="space-y-1">
              {navGroup2.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.exact}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                    isActive 
                      ? "bg-blue-600 text-white" 
                      : "hover:bg-slate-800 text-slate-300"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="p-4 mt-auto">
          <div className="p-3 bg-slate-800/50 rounded-xl flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-bold text-white">AU</div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">Admin User</p>
                <p className="text-[10px] text-slate-400">admin@mantenipro</p>
              </div>
            </div>
            <button onClick={handleLogout} className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center px-6 justify-between shrink-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-md transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-slate-800 hidden md:block">Panel de Control</h1>
          </div>
          
          <div className="flex bg-white px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold shadow-sm items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
             Sistema Activo
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto relative">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
