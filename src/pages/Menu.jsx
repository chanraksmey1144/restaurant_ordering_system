import React, { useState } from 'react';
import { Plus, Edit2, Trash2,  } from 'lucide-react';

const CATEGORIES = ['All', 'Starters', 'Main Course', 'Beverages', 'Dessert'];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="space-y-6 top-100">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Menu Management</h2>
          <p className="text-slate-500">Update prices, availability, and item details.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all">
          <Plus size={20} /> Add New Item
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === cat ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6,7,8].map((item) => (
          <div key={item} className="bg-white rounded-3xl border border-slate-200 overflow-hidden group hover:shadow-xl transition-all">
            <div className="h-40 bg-slate-100 relative">
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-emerald-600 border border-emerald-100">
                Available
              </span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg">Truffle Pasta</h3>
                <span className="text-blue-600 font-bold">$18.50</span>
              </div>
              <p className="text-slate-500 text-sm line-clamp-2 mb-4">Creamy tagliatelle with fresh black truffle and parmesan.</p>
              
              <div className="flex gap-2 border-t border-slate-50 pt-4">
                <button className="flex-1 flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 py-2 rounded-xl text-sm font-medium transition-all">
                  <Edit2 size={14} /> Edit
                </button>
                <button className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;