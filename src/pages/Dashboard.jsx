import React from 'react';
import { DollarSign, ShoppingBag, Users, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {trendValue}
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Good Morning, Sarah</h2>
        <p className="text-slate-500">Here's what is happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="$4,285.00" 
          icon={DollarSign} 
          trend="up" 
          trendValue="12%" 
          color="bg-blue-600" 
        />
        <StatCard 
          title="Active Orders" 
          value="12" 
          icon={ShoppingBag} 
          trend="up" 
          trendValue="5%" 
          color="bg-orange-500" 
        />
        <StatCard 
          title="Total Customers" 
          value="184" 
          icon={Users} 
          trend="down" 
          trendValue="2%" 
          color="bg-purple-600" 
        />
        <StatCard 
          title="Avg. Bill" 
          value="$32.50" 
          icon={DollarSign} 
          trend="up" 
          trendValue="8%" 
          color="bg-emerald-600" 
        />
      </div>

      {/* Main Content Area (Charts and Recent Activity) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 min-h-[350px]">
          <h3 className="font-bold text-slate-800 mb-4">Sales Analytics</h3>
          {/* Chart placeholder */}
          <div className="w-full h-64 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400">
            Chart View
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4">Popular Items</h3>
          <div className="space-y-4">
             {/* Simple Item Card within the Dashboard */}
             <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">#1</div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">Margherita Pizza</p>
                  <p className="text-xs text-slate-500">84 orders today</p>
                </div>
                <p className="font-bold text-slate-700">$1,512</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;