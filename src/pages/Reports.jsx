import React from 'react';
import { Download, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Table } from '../components/ui/Table';

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Sales Reports</h2>
          <p className="text-slate-500">Analyze your restaurant performance.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 hover:bg-slate-50 transition-all font-medium">
          <Download size={18} /> Export PDF
        </button>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-slate-800">Revenue Over Time</h3>
            <select className="bg-slate-50 border-none text-sm rounded-lg focus:ring-0 cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          {/* Chart Placeholder */}
          <div className="h-64 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 italic">
            [ Sales Trend Chart Integration ]
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-6">Top Selling Items</h3>
          <div className="space-y-4">
            {[
              { name: 'Margherita Pizza', sales: 412, growth: '+12%', color: 'bg-emerald-500' },
              { name: 'Iced Americano', sales: 350, growth: '+8%', color: 'bg-blue-500' },
              { name: 'Truffle Fries', sales: 280, growth: '-2%', color: 'bg-amber-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-2 h-10 rounded-full ${item.color}`} />
                <div className="flex-1">
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.sales} units sold</p>
                </div>
                <span className={`text-sm font-bold ${item.growth.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                  {item.growth}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h3 className="font-bold text-slate-800 mt-8">Recent Transactions</h3>
      <Table headers={['Order ID', 'Date', 'Customer', 'Method', 'Amount', 'Status']}>
        {[1, 2, 3].map((i) => (
          <tr key={i}>
            <td className="px-6 py-4 font-medium text-blue-600">#ORD-992{i}</td>
            <td className="px-6 py-4 text-sm text-slate-500">2026-03-23</td>
            <td className="px-6 py-4 text-sm font-medium text-slate-700">Walk-in Customer</td>
            <td className="px-6 py-4 text-sm text-slate-600">Credit Card</td>
            <td className="px-6 py-4 font-bold text-slate-800">$42.50</td>
            <td className="px-6 py-4">
              <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">Paid</span>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

export default Reports;