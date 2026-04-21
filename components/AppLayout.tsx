import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Users, UserCircle, CalendarDays, 
  BarChart3, LifeBuoy, MessageSquare, Settings, Menu, Bell, Search, Sparkles
} from 'lucide-react';

const SidebarItem: React.FC<{ to: string, icon: any, label: string, onClick?: () => void }> = ({ to, icon: Icon, label, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-medium transition-all duration-300 mb-2 relative overflow-hidden group
        ${isActive 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
          : 'text-gray-500 hover:bg-white/60 hover:text-indigo-600'
        }`
      }
    >
      {({ isActive }) => (
        <div className="relative z-10 flex items-center gap-3">
          <Icon size={20} className={isActive ? 'text-white' : 'stroke-[1.5]'} />
          <span>{label}</span>
        </div>
      )}
    </NavLink>
  );
};

const AppLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/propiedades': return 'Propiedades';
      case '/leads': return 'Leads';
      case '/clientes': return 'Clientes';
      case '/visitas': return 'Visitas';
      case '/reportes': return 'Reportes Comerciales';
      case '/soporte': return 'Soporte';
      case '/live-chat': return 'Live Chat';
      case '/configuracion': return 'Configuración';
      default: return 'AMERICA CARDOZO CRM';
    }
  };

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/propiedades', icon: Building2, label: 'Propiedades' },
    { to: '/leads', icon: Users, label: 'Leads' },
    { to: '/clientes', icon: UserCircle, label: 'Clientes' },
    { to: '/visitas', icon: CalendarDays, label: 'Visitas' },
    { to: '/reportes', icon: BarChart3, label: 'Reportes' },
    { to: '/soporte', icon: LifeBuoy, label: 'Soporte' },
    { to: '/live-chat', icon: MessageSquare, label: 'Live Chat' },
    { to: '/configuracion', icon: Settings, label: 'Configuración' },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden text-slate-800 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/40 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-100/40 rounded-full blur-[120px] animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed inset-y-4 left-4 z-50 w-72 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl shadow-indigo-100/50 transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) lg:relative lg:translate-x-0 lg:inset-y-0 lg:left-0 lg:h-full lg:rounded-none lg:border-r lg:border-slate-200/50 lg:shadow-none lg:bg-transparent
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-[120%]'}
        `}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo */}
          <div className="h-16 flex items-center gap-3 mb-6 px-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">AMERICA<br/>CARDOZO</h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-1">Real Estate CRM</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto space-y-1 no-scrollbar">
            {navItems.map((item) => (
              <SidebarItem 
                key={item.to} 
                to={item.to} 
                icon={item.icon} 
                label={item.label} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
            ))}
          </nav>

          {/* User Profile */}
          <div className="mt-6 pt-6 border-t border-slate-200/50">
            <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/50 transition-colors cursor-pointer group">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm ring-2 ring-white">
                  AB
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">AgentBot</p>
                <p className="text-xs text-slate-500 truncate">AI Assistant</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-0">
        
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-6 lg:px-10 mt-2 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-white rounded-xl transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-semibold text-slate-800 tracking-tight lg:hidden">{getPageTitle(location.pathname)}</h2>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="hidden md:flex items-center bg-white/60 backdrop-blur-md rounded-full px-4 py-2.5 shadow-sm border border-white/50 transition-all focus-within:shadow-md focus-within:ring-2 focus-within:ring-indigo-100 w-64">
              <Search size={18} className="text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Buscar leads, propiedades..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full text-slate-700 placeholder-slate-400"
              />
            </div>
            <button className="relative p-2.5 bg-white/60 hover:bg-white shadow-sm border border-white/50 rounded-full text-slate-500 transition-all hover:text-indigo-600 hover:shadow-md">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-6 lg:px-10 pb-10 scroll-smooth no-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;