import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Beef, Mail, Lock, ArrowRight, CheckCircle2, TrendingUp, Scale } from 'lucide-react';

export default function SignIn() {
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Pane - Branding & Visuals (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Abstract Background Elements - Meat Theme (Deep Reds/Darks) */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-rose-600/20 blur-[120px]" />
          <div className="absolute bottom-[10%] -right-[20%] w-[60%] h-[60%] rounded-full bg-red-800/20 blur-[100px]" />
          <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-orange-600/10 blur-[80px]" />
        </div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 text-white font-bold text-3xl tracking-tight">
            <div className="p-2 bg-rose-500/20 rounded-xl backdrop-blur-sm border border-rose-500/30">
              <Beef className="w-8 h-8 text-rose-400" />
            </div>
            MeatHub ERP
          </Link>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            Go'sht biznesi uchun maxsus
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl sm:text-5xl font-bold mb-8 leading-[1.15] tracking-tight">
            Go'sht biznesingizni <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">to'liq nazorat</span> qiling.
          </h1>
          <div className="space-y-6">
            <div className="flex items-start gap-4 text-slate-300">
              <div className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 shrink-0">
                <Scale className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Tirik vazn va toza go'sht hisobi</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Mollar soni, tirik vazni va so'yilgandan keyingi toza go'sht miqdorini aniq kuzatib boring.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 text-slate-300">
              <div className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 shrink-0">
                <TrendingUp className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Moliya va omborxona avtomatizatsiyasi</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Kirim-chiqim operatsiyalari, xarajatlar va sof foydani real vaqt rejimida hisoblang.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-slate-300">
              <div className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 shrink-0">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Mijozlar va ta'minotchilar nazorati</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Qarzdorliklar, to'lovlar va hamkorlar bilan hisob-kitoblarni bitta joyda boshqaring.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <p className="text-slate-400 text-sm font-medium">
            © 2026 MeatHub ERP. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>

      {/* Right Pane - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-16 lg:px-24 relative bg-white border-l border-slate-200 shadow-2xl z-10">
        <div className="w-full max-w-sm mx-auto">
          {/* Mobile Logo */}
          <div className="lg:hidden flex flex-col gap-2 mb-10">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-3xl tracking-tight">
              <div className="p-2 bg-rose-100 rounded-xl">
                <Beef className="w-8 h-8 text-rose-600" />
              </div>
              MeatHub
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold uppercase tracking-wider w-fit">
              Go'sht biznesi uchun
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Xush kelibsiz!</h2>
            <p className="text-slate-500 text-base">Tizimga kirish uchun ma'lumotlaringizni kiriting.</p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email manzil</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-rose-500 transition-colors" />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all bg-slate-50 focus:bg-white font-medium"
                  placeholder="admin@meathub.uz"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-700">Parol</label>
                <a href="#" className="text-sm font-semibold text-rose-600 hover:text-rose-500 transition-colors">
                  Unutdingizmi?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-rose-500 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all bg-slate-50 focus:bg-white font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-rose-600 hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-600 transition-all mt-2 active:scale-[0.98]"
            >
              Tizimga kirish
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100">
            <p className="text-center text-sm text-slate-600 font-medium">
              Hali hisobingiz yo'qmi?{' '}
              <a href="#" className="font-bold text-rose-600 hover:text-rose-500 transition-colors">
                Yangi kompaniya ochish
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
