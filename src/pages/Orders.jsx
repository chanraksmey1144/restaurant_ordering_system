import React from 'react';
import { Clock, CheckCircle2, ChefHat } from 'lucide-react';

const OrderCard = ({ id, items, table, time, status }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
    <div className="flex justify-between items-center">
      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">#{id}</span>
      <div className="flex items-center gap-1 text-slate-400 text-xs">
        <Clock size={12} /> {time}
      </div>
    </div>
    
    <div>
      <h4 className="font-bold text-slate-800">Table {table}</h4>
      <ul className="mt-2 space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-slate-600 flex justify-between">
            <span>{item.qty}x {item.name}</span>
          </li>
        ))}
      </ul>
    </div>

    <button className={`w-full py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
      status === 'preparing' 
      ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' 
      : 'bg-blue-600 text-white hover:bg-blue-700'
    }`}>
      {status === 'preparing' ? <><ChefHat size={16}/> Ready to Serve</> : <><CheckCircle2 size={16}/> Complete</>}
    </button>
  </div>
);

const Orders = () => {
  return (
    <div className="h-full space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Live Orders</h2>
        <p className="text-slate-500 text-sm">Monitor kitchen and service status in real-time.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-start">
        {/* New Orders Column */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-bold text-slate-700 px-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> New Orders (3)
          </h3>
          <OrderCard id="8821" table="04" time="2m ago" items={[{qty: 2, name: 'Burger'}, {qty: 1, name: 'Coke'}]} status="new" />
        </div>

        {/* Preparing Column */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-bold text-slate-700 px-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span> Preparing (1)
          </h3>
          <OrderCard id="8819" table="12" time="15m ago" items={[{qty: 1, name: 'Steak'}, {qty: 1, name: 'Red Wine'}]} status="preparing" />
        </div>

        {/* Ready Column */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-bold text-slate-700 px-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Ready for Pickup (2)
          </h3>
          <OrderCard id="8818" table="08" time="22m ago" items={[{qty: 3, name: 'Pasta'}]} status="ready" />
        </div>
      </div>
    </div>
  );
};

export default Orders;