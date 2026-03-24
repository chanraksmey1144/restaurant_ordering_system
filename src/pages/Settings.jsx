import React, { useState } from 'react';
import { 
  Store, 
  Bell, 
  ShieldCheck, 
  Printer, 
  CreditCard, 
  Globe, 
  Save,
  User
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Store },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'payments', label: 'Payments & Tax', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'hardware', label: 'Printers & KDS', icon: Printer },
    { id: 'security', label: 'Security', icon: ShieldCheck },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">System Settings</h2>
        <p className="text-slate-500 mt-1">Configure your store preferences and hardware connections.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. LEFT: SETTINGS NAVIGATION */}
        <aside className="w-full lg:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-medium text-sm
                ${activeTab === tab.id 
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-100' 
                  : 'text-slate-500 hover:bg-white hover:text-slate-900'}
              `}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* 2. RIGHT: SETTINGS FORM PANEL */}
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
          
          {/* General Settings Panel */}
          {activeTab === 'general' && (
            <div className="p-8 lg:p-12 animate-in fade-in duration-500">
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100">
                <h3 className="text-xl font-bold text-slate-800">General Information</h3>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-black transition-all">
                  <Save size={16} /> Save Changes
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Store Name</label>
                  <input type="text" defaultValue="SwiftPOS Manhattan" className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-orange-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact Email</label>
                  <input type="email" defaultValue="hq@swiftpos.com" className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-orange-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Store Currency</label>
                  <select className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-orange-500/20">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Default Language</label>
                  <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-5 py-3.5">
                    <Globe size={18} className="text-slate-400" />
                    <span className="text-sm">English (United States)</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-orange-50 rounded-3xl border border-orange-100">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-200">
                    <Store size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900">Branch Management</h4>
                    <p className="text-sm text-orange-700/70 mt-1">You are currently managing the Manhattan HQ. To switch branches, visit the Multi-Store Manager.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hardware/Printers Panel (Example of another tab) */}
          {activeTab === 'hardware' && (
            <div className="p-8 lg:p-12">
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100">
                <h3 className="text-xl font-bold text-slate-800">Hardware Connections</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <Printer className="text-slate-400" />
                    <div>
                      <p className="font-bold text-slate-800">Kitchen Receipt Printer</p>
                      <p className="text-xs text-emerald-500 font-bold uppercase">Connected • IP 192.168.1.45</p>
                    </div>
                  </div>
                  <button className="text-sm font-bold text-orange-500 hover:underline">Test Print</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;