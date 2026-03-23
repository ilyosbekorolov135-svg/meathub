import { useState } from 'react';
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';
import { Users, CheckSquare, LogOut, Beef, Package, Menu, X, Layers, Settings, Handshake, Bell } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: "/dashboard", icon: CheckSquare, label: "Asosiy" },
    { to: "/dashboard/warehouse", icon: Package, label: "Ombor" },
    { to: "/dashboard/partners", icon: Handshake, label: "Hamkorlar" },
    { to: "/dashboard/employees", icon: Users, label: "Xodimlar" },
    { to: "/dashboard/settings", icon: Settings, label: "Sozlamalar" },
  ];

  const closeSidebar = () => setIsSidebarOpen(false);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Asosiy panel';
    if (path === '/dashboard/warehouse') return 'Omborxona boshqaruvi';
    if (path === '/dashboard/partners') return 'Hamkorlar va Mijozlar';
    if (path === '/dashboard/employees') return 'Xodimlar boshqaruvi';
    if (path === '/dashboard/settings') return 'Tizim sozlamalari';
    return 'Boshqaruv paneli';
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col lg:flex-row font-sans selection:bg-rose-500/30 selection:text-rose-900">
      {/* Mobile Top Bar - Premium iOS style */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-b from-zinc-800 to-black flex items-center justify-center shadow-sm">
            <Layers className="w-4 h-4 text-rose-500" />
          </div>
          <span className="font-semibold text-slate-900 tracking-tight">MeatHub</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 -mr-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-slate-200/60 flex flex-col h-full transition-transform duration-300 ease-[0.22,1,0.36,1] lg:static lg:translate-x-0 shadow-2xl lg:shadow-none",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 hidden lg:flex items-center gap-2.5 px-6 border-b border-slate-100">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-b from-zinc-800 to-black flex items-center justify-center shadow-sm">
            <Layers className="w-4 h-4 text-rose-500" />
          </div>
          <span className="font-semibold text-slate-900 tracking-tight text-lg">MeatHub</span>
        </div>
        
        <div className="flex-1 px-4 py-6 overflow-y-auto mt-14 lg:mt-0">
          <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-4 px-2">Menyu</div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/dashboard"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium relative group",
                    isActive
                      ? "text-rose-600 bg-rose-50"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-rose-500" : "text-slate-400 group-hover:text-slate-600")} strokeWidth={isActive ? 2.5 : 2} />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-100">
          <Link
            to="/"
            className="flex items-center gap-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <LogOut className="w-5 h-5 text-slate-400" />
            Chiqish
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 min-h-screen pt-14 lg:pt-0 pb-[80px] lg:pb-0">
        {/* Top Header (Desktop only) */}
        <header className="hidden lg:flex bg-white/80 backdrop-blur-xl border-b border-slate-200/60 h-16 px-8 justify-between items-center sticky top-0 z-30">
          <div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">{getPageTitle()}</h1>
          </div>
          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors">Admin</p>
                <p className="text-xs font-medium text-slate-500">Kompaniya egasi</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-tr from-rose-500 to-orange-400 text-white rounded-xl flex items-center justify-center font-bold shadow-sm group-hover:shadow-md transition-all">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-x-hidden max-w-7xl mx-auto w-full">
          <Outlet />
        </div>

        {/* Mobile Bottom Navigation - iOS Style */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200/60 px-1 py-2 flex justify-around items-center z-50 pb-[calc(env(safe-area-inset-bottom)+8px)]">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-1 p-1.5 min-w-[56px] transition-colors rounded-xl",
                  isActive ? "text-rose-600" : "text-slate-400 hover:text-slate-600"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("w-5 h-5 mb-0.5", isActive && "fill-rose-50/50")} strokeWidth={isActive ? 2.5 : 2} />
                  <span className={cn("text-[9px] tracking-wide text-center leading-tight", isActive ? "font-semibold" : "font-medium")}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </main>
    </div>
  );
}
