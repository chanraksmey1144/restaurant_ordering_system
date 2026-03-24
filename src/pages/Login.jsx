import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Utensils, ArrowLeft, Loader2 } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate Auth API Call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    navigate('/dashboard'); // Direct to Dashboard on success
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-900/5 rounded-full blur-[120px]" />

      <div className="w-full max-w-md relative z-10">
        
        {/* BACK BUTTON */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors mb-8 font-bold text-xs uppercase tracking-widest group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </button>

        {/* LOGIN CARD */}
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 p-10 md:p-14 border border-slate-100">
          
          <header className="text-center mb-10">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-orange-200 rotate-3">
              <Utensils size={32} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase">
              Welcome <span className="text-orange-500">Back</span>
            </h1>
            <p className="text-slate-400 font-medium mt-2">Access your Manhattan #104 Dashboard</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* EMAIL INPUT */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  required
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-orange-500/20 focus:bg-white rounded-2xl p-5 pl-14 outline-none transition-all font-bold text-slate-700 shadow-sm"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* PASSWORD INPUT */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Password</label>
                <Link to="/forgot" className="text-[10px] font-black text-orange-500 uppercase hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-orange-500/20 focus:bg-white rounded-2xl p-5 pl-14 pr-14 outline-none transition-all font-bold text-slate-700 shadow-sm"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <div className="flex items-center gap-3 px-1 py-2">
              <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-200 accent-orange-500 cursor-pointer" id="remember" />
              <label htmlFor="remember" className="text-sm font-bold text-slate-500 cursor-pointer select-none">Remember this device</label>
            </div>

            {/* SUBMIT BUTTON */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-black transition-all active:scale-[0.98] flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>Sign In <LogIn size={20} /></>
              )}
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-center mt-10 text-sm font-bold text-slate-400">
            Don't have an account? <Link to="/signup" className="text-orange-500 hover:underline">Request Access</Link>
          </p>
        </div>

        {/* SECURITY NOTE */}
        <p className="text-center mt-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Secured by SwiftCloud™ Encryption
        </p>
      </div>
    </div>
  );
};

export default Login;