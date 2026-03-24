import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Utensils, 
  Star, 
  Clock, 
  MapPin, 
  ArrowRight, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag 
} from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-600">
      
      {/* --- FLOATING NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 md:px-10">
        {isMenuOpen && (
          <div className="absolute top-24 left-4 right-4 bg-white rounded-[2rem] shadow-2xl p-8 flex flex-col gap-6 border border-slate-100 md:hidden animate-in slide-in-from-top-4 duration-300">
            {['Home', 'Menu', 'Gallery', 'About'].map((item) => (
              <NavLink key={item} to={`/${item.toLowerCase()}`} className="text-2xl font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>
                {item}
              </NavLink>
            ))}
            <NavLink to="/pos" className="bg-orange-500 text-white py-4 rounded-2xl font-bold text-center">
              Order Online
            </NavLink>
          </div>
        )}
      </nav>

      {/* --- 1. HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 lg:px-20 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-100 rounded-full text-orange-600 text-xs font-black uppercase tracking-widest">
              <Star size={14} fill="currentColor" /> Michelin Star Quality
            </div>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-[1.1] text-slate-900">
              Taste the <br /> 
              <span className="text-orange-500 italic">Extraordinary.</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Experience artisanal flavors crafted with locally sourced ingredients and a pinch of culinary magic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <NavLink to="/pos" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-[2rem] font-bold flex items-center justify-center gap-3 transition-all hover:shadow-2xl hover:shadow-orange-200 group">
                Order Online <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </NavLink>
             <NavLink to="/bookingpage"  className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-10 py-5 rounded-[2rem] font-bold transition-all">
  Book a Table
</NavLink>
            </div>
          </div>

          <div className="relative">
            {/* Main Image with large radius */}
            <div className="relative h-[400px] md:h-[600px] w-full rounded-[4rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80" 
                className="w-full h-full object-cover" 
                alt="Signature Dish" 
              />
            </div>
            {/* Decorative Floating Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[2rem] shadow-xl hidden md:block animate-bounce duration-[3000ms]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  Clock 
                </div>
                <div>
                  <p className="font-bold text-slate-800">Fastest Delivery</p>
                  <p className="text-xs text-slate-400">Under 25 mins</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. CATEGORY QUICK-NAV --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">What's on your mind?</h2>
          <p className="text-slate-500">Select a category to explore our crafted menu.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8">
          {[
            { name: 'Appetizers', icon: '🥗', count: '12 Items' },
            { name: 'Main Course', icon: '🥩', count: '24 Items' },
            { name: 'Sea Food', icon: '🦞', count: '8 Items' },
            { name: 'Desserts', icon: '🍰', count: '10 Items' },
            { name: 'Cocktails', icon: '🍸', count: '15 Items' },
            { name: 'Pasta', icon: '🍝', count: '11 Items' },
          ].map((cat) => (
            <div key={cat.name} className="group bg-slate-50 p-8 rounded-[3rem] text-center hover:bg-white hover:shadow-2xl hover:shadow-orange-100 transition-all cursor-pointer border-2 border-transparent hover:border-orange-100">
              <div className="text-5xl mb-6 group-hover:scale-125 transition-transform duration-500">{cat.icon}</div>
              <h3 className="font-bold text-slate-800 mb-1">{cat.name}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- 3. FEATURED DISHES --- */}
      <section className="py-24 bg-slate-50 rounded-[5rem] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-md">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Chef's Signature Selection</h2>
              <p className="text-slate-500 text-sm">Every dish tells a story of tradition and innovation.</p>
            </div>
            <NavLink to="/menu" className="hidden md:flex items-center gap-2 text-orange-600 font-bold hover:gap-4 transition-all">
              Full Menu
            </NavLink>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <DishCard title="Truffle Tagliatelle" price="24.50" rating="4.9" img="https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&q=80" tag="Trending" />
            <DishCard title="A5 Wagyu Burger" price="32.00" rating="5.0" img="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" tag="Chef's Choice" />
            <DishCard title="Zesty Lobster" price="42.00" rating="4.8" img="https://images.unsplash.com/photo-1559742811-822873691df8?w=600&q=80" tag="New" />
            <DishCard title="Truffle Tagliatelle" price="24.50" rating="4.9" img="https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&q=80" tag="Trending" />
            <DishCard title="A5 Wagyu Burger" price="32.00" rating="5.0" img="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" tag="Chef's Choice" />
            <DishCard title="Zesty Lobster" price="42.00" rating="4.8" img="https://images.unsplash.com/photo-1559742811-822873691df8?w=600&q=80" tag="New" />
          </div>
        </div>
      </section>

      {/* Mobile Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-[90] md:hidden">
        <NavLink to="/pos" className="w-16 h-16 bg-orange-500 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce">
          ShoppingBag 
        </NavLink>
      </div>

    </div>
  );
};

const DishCard = ({ title, price, img, tag, rating }) => (
  <div className="group bg-white rounded-[4rem] overflow-hidden border border-slate-100 hover:shadow-3xl transition-all duration-700">
    <div className="h-80 overflow-hidden relative">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
      <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
           {rating}
        </div>
      </div>
      <span className="absolute top-8 left-8 bg-orange-500 px-4 py-2 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest shadow-lg">
        {tag}
      </span>
    </div>
    <div className="p-10">
      <h4 className="text-2xl font-bold text-slate-800 mb-2">{title}</h4>
      <p className="text-slate-400 text-sm mb-6 leading-relaxed">Infused with aromatic herbs and premium oils for a rich, earthy flavor.</p>
      <div className="flex justify-between items-center">
        <span className="text-3xl font-black text-slate-900">${price}</span>
        <button className="bg-slate-900 group-hover:bg-orange-500 text-white p-4 rounded-2xl transition-all duration-300">
          ArrowRight 
        </button>
      </div>
    </div>
  </div>
);

export default Home;