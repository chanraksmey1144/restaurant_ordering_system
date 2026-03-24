import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';


export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
 

  // 1. Logic: Hide Navbar on specific pages if needed
  // For a clean booking experience, you might want to hide the full navbar
  const isBookingPage = location.pathname === '/bookingpage';

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard'  },
    { name: 'Menu', path: '/menu'},
    { name: 'Orders', path: '/orders'},
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-100 group-hover:scale-110 transition-transform">
            SP
          </div>
          <span className="text-xl font-black tracking-tighter italic text-slate-900 uppercase">
            Swift<span className="text-orange-500">POS</span>
          </span>
        </NavLink>

        {/* CENTER: DESKTOP NAV LINKS */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-50 p-1.5 rounded-2xl">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                isActive ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {link.icon} {link.name}
            </NavLink>
          ))}
        </div>

        {/* RIGHT SECTION: AUTH & CTA */}
        <div className="flex items-center gap-3">
        

          {/* Login Button */}
          <button 
          to = "/login"
            onClick={() => navigate('/login')}
            className="hidden sm:flex items-center gap-2 px-5 py-3 text-slate-600 font-bold text-sm hover:text-slate-900 transition-colors"
          >
             Login
          </button>

          {/* Booking CTA - Links to your /bookingpage route */}
          {!isBookingPage && (
            <NavLink 
              to="/bookingpage" 
              className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-slate-200 hover:bg-orange-500 hover:shadow-orange-200 transition-all active:scale-95 flex items-center gap-2"
            >
               Book Table
            </NavLink>
          )}

          
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 p-6 space-y-4 animate-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-lg font-black text-slate-900 uppercase italic p-2"
            >
               {link.name}
            </NavLink>
          ))}
          <hr className="border-slate-100" />
          <button 
          to = "/login"
            onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}
            className="w-full flex items-center justify-center gap-2 py-4 text-slate-600 font-bold"
          >
             Login 
          </button>
        </div>
      )}
    </nav>
  );
};