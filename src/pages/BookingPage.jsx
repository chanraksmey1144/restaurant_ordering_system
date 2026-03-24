import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Calendar, Clock, ChevronRight, CheckCircle, 
  Loader2, ArrowLeft, MapPin, Armchair, Sparkles, Utensils
} from 'lucide-react';

const BookingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    guests: 2,
    tableType: 'standard',
    name: '',
    email: '',
    phone: '',
    requests: ''
  });

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(res => setTimeout(res, 2000));
    setLoading(false);
    setStep(3);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      
      {/* --- LEFT SIDEBAR: Brand & Info (Desktop Only) --- */}
      <div className="lg:w-1/3 bg-slate-900 p-8 lg:p-16 flex flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
          >
            <ArrowLeft size={18} /> Back to Home
          </button>
          
          <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-orange-500/20">
            <Utensils size={32} />
          </div>
          
          <h1 className="text-5xl font-black italic mb-6 leading-tight">Secure Your <span className="text-orange-500 underline decoration-4 underline-offset-8">Table</span></h1>
          <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
            Experience the finest culinary journey in Manhattan. We hold tables for 15 minutes past reservation time.
          </p>
        </div>

        {/* Decorative background element */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-4 text-sm font-bold bg-white/5 p-4 rounded-2xl border border-white/10">
            <MapPin size={20} className="text-orange-500" />
            <span>104 Manhattan St, NY</span>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: The Form --- */}
      <div className="flex-1 p-6 md:p-12 lg:p-20 flex flex-col items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 p-8 md:p-16 border border-slate-100">
          
          {/* Form Progress */}
          {step < 3 && (
            <div className="flex gap-3 mb-12">
              {[1, 2].map((i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-orange-500' : 'bg-slate-100'}`} />
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Arrival Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="date" min={today} value={bookingData.date}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-orange-500/20 focus:bg-white rounded-[1.5rem] p-5 pl-14 outline-none transition-all font-bold text-slate-700 shadow-sm"
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Party Size</label>
                  <div className="relative">
                    <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <select 
                      value={bookingData.guests}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-orange-500/20 focus:bg-white rounded-[1.5rem] p-5 pl-14 outline-none transition-all font-bold text-slate-700 appearance-none shadow-sm cursor-pointer"
                      onChange={(e) => setBookingData({...bookingData, guests: e.target.value})}
                    >
                      {[2, 4, 6, 8, 10].map(n => <option key={n} value={n}>{n} People</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Seating Preference</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'standard', label: 'Standard', icon: <Armchair size={18} /> },
                    { id: 'booth', label: 'Booth', icon: <Sparkles size={18} /> },
                    { id: 'window', label: 'Window', icon: <MapPin size={18} /> }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setBookingData({...bookingData, tableType: type.id})}
                      className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all ${
                        bookingData.tableType === type.id 
                        ? 'border-orange-500 bg-orange-50 text-orange-600 scale-[1.02] shadow-lg shadow-orange-100' 
                        : 'border-slate-50 bg-slate-50 text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {type.icon}
                      <span className="text-xs font-black uppercase tracking-tighter">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                disabled={!bookingData.date}
                onClick={() => setStep(2)}
                className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-black transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                Continue to Contact <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleBooking} className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="space-y-4">
                <input required type="text" placeholder="Full Name" className="w-full bg-slate-50 rounded-2xl p-5 outline-none font-bold focus:ring-4 focus:ring-orange-500/10 border-none shadow-sm" onChange={(e) => setBookingData({...bookingData, name: e.target.value})} />
                <input required type="email" placeholder="Email Address" className="w-full bg-slate-50 rounded-2xl p-5 outline-none font-bold focus:ring-4 focus:ring-orange-500/10 border-none shadow-sm" onChange={(e) => setBookingData({...bookingData, email: e.target.value})} />
                <input required type="tel" placeholder="Phone Number" className="w-full bg-slate-50 rounded-2xl p-5 outline-none font-bold focus:ring-4 focus:ring-orange-500/10 border-none shadow-sm" onChange={(e) => setBookingData({...bookingData, phone: e.target.value})} />
                <textarea placeholder="Special requests..." className="w-full bg-slate-50 rounded-2xl p-5 outline-none font-bold focus:ring-4 focus:ring-orange-500/10 border-none shadow-sm h-32 resize-none" onChange={(e) => setBookingData({...bookingData, requests: e.target.value})} />
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full bg-orange-500 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Finalize Reservation'}
              </button>
              
              <button type="button" onClick={() => setStep(1)} className="w-full text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">
                Back to date selection
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-10 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-200">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 italic">Confirmed!</h2>
              <div className="bg-slate-50 p-8 rounded-[2.5rem] text-left mb-10 border border-slate-100">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Date</p>
                    <p className="font-bold text-slate-800">{bookingData.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Guests</p>
                    <p className="font-bold text-slate-800">{bookingData.guests} People</p>
                  </div>
                </div>
              </div>
              <button onClick={() => navigate('/')} className="bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-black transition-all">
                Return Home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;