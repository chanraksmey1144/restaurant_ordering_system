import React from 'react';
import { Package, AlertTriangle, ArrowUpRight, Plus, Filter } from 'lucide-react';

const Inventory = () => {
  const stockItems = [
    { id: 1, name: "Wagyu Ribeye", category: "Meat", current: 15, min: 20, unit: "kg", price: 120 },
    { id: 2, name: "Organic Flour", category: "Dry Goods", current: 85, min: 30, unit: "kg", price: 2.5 },
    { id: 3, name: "Black Truffle", category: "Gourmet", current: 5, min: 10, unit: "oz", price: 450 },
    { id: 4, name: "Vine Tomato", category: "Produce", current: 40, min: 25, unit: "kg", price: 4.2 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* 1. TOP STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Stock Value" value="$14,250" icon={Package} color="text-blue-600" bg="bg-blue-50" />
        <StatCard title="Low Stock Alerts" value="3 Items" icon={AlertTriangle} color="text-red-600" bg="bg-red-50" />
        <StatCard title="Monthly Spend" value="$4,100" icon={ArrowUpRight} color="text-emerald-600" bg="bg-emerald-50" />
      </div>

      {/* 2. INVENTORY TABLE */}
      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <h3 className="text-xl font-bold text-slate-800">Stock Levels</h3>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-100 px-5 py-3 rounded-2xl font-bold text-sm text-slate-600">
              <Filter size={18} /> Filter
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-2xl font-bold text-sm hover:bg-orange-600 transition-all">
              <Plus size={18} /> Add Stock
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Item Name</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Stock Level</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stockItems.map((item) => (
                <InventoryRow key={item.id} item={item} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const StatCard = ({ title, value, icon: Icon, color, bg }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex items-center gap-6">
    <div className={`w-14 h-14 ${bg} ${color} rounded-2xl flex items-center justify-center shadow-sm`}>
      <Icon size={28} />
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <p className="text-3xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

const InventoryRow = ({ item }) => {
  const isLow = item.current < item.min;
  const percentage = Math.min((item.current / (item.min * 2)) * 100, 100);

  return (
    <tr className="hover:bg-slate-50/50 transition-colors group">
      <td className="px-8 py-6 font-bold text-slate-800">{item.name}</td>
      <td className="px-8 py-6">
        <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-500">{item.category}</span>
      </td>
      <td className="px-8 py-6 w-64">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${isLow ? 'bg-red-500' : 'bg-emerald-500'}`} 
              style={{ width: `${percentage}%` }} 
            />
          </div>
          <span className="text-xs font-bold text-slate-500 w-12">{item.current}{item.unit}</span>
        </div>
      </td>
      <td className="px-8 py-6">
        {isLow ? (
          <span className="text-xs font-black text-red-500 uppercase flex items-center gap-1">
            <AlertTriangle size={14} /> Low Stock
          </span>
        ) : (
          <span className="text-xs font-black text-emerald-500 uppercase">Healthy</span>
        )}
      </td>
      <td className="px-8 py-6 text-right font-black text-slate-900">
        ${(item.current * item.price).toLocaleString()}
      </td>
    </tr>
  );
};

export default Inventory;