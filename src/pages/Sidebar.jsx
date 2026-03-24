import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  UtensilsCrossed, 
  Package, 
  ClipboardList, 
  Users, 
  BarChart3, 
  Settings,
  HelpCircle
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/pos', icon: ShoppingCart, label: 'Point of Sale' },
  { path: '/orders', icon: ClipboardList, label: 'Live Orders' },
  { path: '/menu', icon: UtensilsCrossed, label: 'Menu Editor' },
  { path: '/inventory', icon: Package, label: 'Inventory' },
  { path: '/customers', icon: Users, label: 'Customers' },
  { path: '/reports', icon: BarChart3, label: 'Analytics' },
];

export const Sidebar = () => {
  return (
    <aside className="w-72 h-screen bg-slate-900 flex flex-col border-r border-slate-800 sticky top-0 left-0 z-50">
      
      {/* 1. BRAND LOGO */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-900/20">
            S
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">SwiftPOS</h1>
        </div>
      </div>

      {/* 2. NAVIGATION LINKS */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Main Menu</p>
        
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group
              ${isActive 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/40' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
            `}
          >
            <item.icon size={22} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* 3. BOTTOM SECTION: SETTINGS & HELP */}
      <div className="p-6 border-t border-slate-800 space-y-2">
        <NavLink
          to="/settings"
          className={({ isActive }) => `
            flex items-center gap-4 px-4 py-3 rounded-xl transition-all
            ${isActive ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}
          `}
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </NavLink>
        
        {/* Support Card */}
        <div className="mt-4 p-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle size={16} className="text-orange-400" />
            <span className="text-xs font-bold text-white">Need help?</span>
          </div>
          <p className="text-[10px] text-slate-500 mb-3">Check our documentation for POS setup.</p>
          <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-lg transition-colors">
            Contact Support
          </button>
        </div>
      </div>

    </aside>
  );
};