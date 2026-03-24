import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Plus, Minus, Trash2, CreditCard } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Margherita', price: 12.00, category: 'Pizza', img: '🍕' },
  { id: 2, name: 'Cheese Burger', price: 8.50, category: 'Burgers', img: '🍔' },
  { id: 3, name: 'Coke', price: 2.50, category: 'Drinks', img: '🥤' },
  { id: 4, name: 'Fries', price: 3.00, category: 'Sides', img: '🍟' },
];

const POS = () => {
  const { items, addItem, removeItem, totalPrice } = useCart();

  return (
    <div className="flex h-full gap-8">
      {/* Products Selection */}
      <div className="flex-1">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCTS.map(product => (
            <button 
              key={product.id}
              onClick={() => addItem(product)}
              className="bg-white p-6 rounded-[2rem] border border-slate-200 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-100 transition-all group text-left"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{product.img}</div>
              <h3 className="font-bold text-slate-800">{product.name}</h3>
              <p className="text-orange-500 font-bold">${product.price.toFixed(2)}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-96 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold">Current Order</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-xs text-slate-400">${item.price} x {item.quantity}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-orange-600">${(item.price * item.quantity).toFixed(2)}</span>
                <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-8 bg-slate-900 text-white space-y-4">
          <div className="flex justify-between text-lg font-medium opacity-70">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95">
            <CreditCard size={20} /> Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;