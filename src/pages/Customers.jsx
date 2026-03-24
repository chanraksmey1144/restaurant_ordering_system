import React from 'react';
import { Table } from '../components/ui/Table';
import { Mail, Phone, Star } from 'lucide-react';

const Customers = () => {
  return (
    <div className="space-y-6 ">
      <h2 className="text-2xl font-bold text-slate-800">Customer Directory</h2>
      
      <Table headers={['Customer', 'Contact', 'Orders', 'Points', 'Last Visit']}>
        {[1, 2, 3, 4, 5,6,7,8,9,10].map((i) => (
          <tr key={i} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">JD</div>
                <div>
                  <p className="font-bold text-slate-800">John Doe</p>
                  <p className="text-xs text-slate-400">ID: #C-100{i}</p>
                </div>
              </div>
            </td>
            <td className="px-6 py-4">
              <div className="text-sm text-slate-600 flex flex-col gap-1">
                <span className="flex items-center gap-1"><Mail size={12}/> john@example.com</span>
                <span className="flex items-center gap-1"><Phone size={12}/> +1 234 567 89</span>
              </div>
            </td>
            <td className="px-6 py-4 text-sm text-slate-700">24 Orders</td>
            <td className="px-6 py-4">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star size={14} fill="currentColor"/> 1,250
              </div>
            </td>
            <td className="px-6 py-4 text-sm text-slate-500">Oct 12, 2023</td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

export default Customers;