import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6 lg:px-20 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
       
        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-orange-500 transition-colors">Our Menu</Link></li>
            <li><Link to="/pos" className="hover:text-orange-500 transition-colors">Online Order</Link></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Table Reservation</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Gift Cards</a></li>
          </ul>
        </div>

        {/* Column 3: Contact & Hours */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Visit Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
             
              <span>123 Gourmet Avenue, <br />Downtown Manhattan, NY</span>
            </li>
            <li className="flex items-center gap-3">
              
              <span>+1 (555) 012-3456</span>
            </li>
            <li className="flex items-start gap-3">
             
              <div>
                <p>Mon - Fri: 11am - 11pm</p>
                <p>Sat - Sun: 9am - 1am</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
          <p className="text-sm text-slate-400 mb-4">Subscribe to get secret recipes and 10% off your next meal.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-slate-800 border-none rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-xl transition-all">
              ArrowRight 
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
        <p>© {currentYear} SwiftPOS Restaurant Group. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;