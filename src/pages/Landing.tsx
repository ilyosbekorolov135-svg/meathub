import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Beef, Users, DollarSign, Scale, ShieldCheck, TrendingUp, PackageOpen, Menu, X, ChevronRight, CheckCircle2, Sparkles, Activity, BarChart3, Layers } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-zinc-300 font-sans selection:bg-rose-500/30 selection:text-rose-200 overflow-x-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Premium Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/50 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Sophisticated Logo */}
            <div className="flex items-center gap-2.5 z-50">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-b from-zinc-800 to-black border border-zinc-700/50 shadow-[0_0_15px_rgba(244,63,94,0.15)] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Layers className="w-4 h-4 text-rose-500 relative z-10" strokeWidth={2} />
              </div>
              <span className="text-white font-medium tracking-tight text-lg">MeatHub</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.05] p-1 rounded-full backdrop-blur-md">
              <button onClick={() => scrollTo('features')} className="text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-1.5 rounded-full transition-all">Platforma</button>
              <button onClick={() => scrollTo('modules')} className="text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-1.5 rounded-full transition-all">Modullar</button>
              <button onClick={() => scrollTo('contact')} className="text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-1.5 rounded-full transition-all">Bog'lanish</button>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link to="/sign-in" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3">
                Kirish
              </Link>
              <Link to="/sign-in" className="group relative inline-flex items-center justify-center gap-2 bg-white text-black px-5 py-2 rounded-full text-sm font-medium transition-all hover:scale-105">
                <span>Boshlash</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden z-50">
              <Link to="/sign-in" className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-medium">
                Kirish
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-zinc-400 hover:text-white p-1.5 bg-white/5 rounded-full border border-white/10"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-white/10 p-4 flex flex-col gap-2 shadow-2xl backdrop-blur-2xl"
          >
            <button onClick={() => scrollTo('features')} className="text-left text-base font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-colors">Platforma</button>
            <button onClick={() => scrollTo('modules')} className="text-left text-base font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-colors">Modullar</button>
            <button onClick={() => scrollTo('contact')} className="text-left text-base font-medium text-zinc-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-colors">Bog'lanish</button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10">
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] pointer-events-none opacity-40 mix-blend-screen">
          <div className="absolute inset-0 bg-rose-500/20 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/20 blur-[80px] rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 text-[11px] sm:text-xs font-medium tracking-wide uppercase mb-6 sm:mb-8 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-rose-400" />
              <span>Yangi avlod boshqaruv tizimi</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight mb-6 sm:mb-8 leading-[1.1]">
              Go'sht biznesingizni <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-zinc-600">mukammal</span> boshqaring.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-base sm:text-lg md:text-xl text-zinc-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed font-light px-4 sm:px-0">
              Fermadan tortib to xaridorgacha bo'lgan barcha jarayonlarni raqamlashtiring. Tirik vazn, toza go'sht chiqimi va moliyaviy nazorat yagona platformada.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
              <Link to="/sign-in" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-medium transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Tizimga kirish <ArrowRight className="w-4 h-4" />
              </Link>
              <button onClick={() => scrollTo('features')} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/[0.08] px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-medium transition-all">
                Imkoniyatlar
              </button>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Premium Dashboard Preview */}
      <section className="relative z-20 -mt-8 sm:-mt-12 mb-24 sm:mb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-xl sm:rounded-2xl border border-white/10 bg-black/40 backdrop-blur-2xl p-1.5 sm:p-2 shadow-2xl overflow-hidden relative ring-1 ring-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent opacity-50 pointer-events-none"></div>
            <div className="rounded-lg sm:rounded-xl border border-white/5 bg-[#0a0a0a] overflow-hidden relative z-10 shadow-inner">
              {/* Mock Header */}
              <div className="h-10 sm:h-12 border-b border-white/5 flex items-center px-3 sm:px-4 gap-3 sm:gap-4 bg-[#050505]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                </div>
                <div className="h-5 w-32 sm:w-48 bg-white/5 rounded flex items-center px-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/50 mr-2"></div>
                  <div className="h-2 w-16 bg-white/10 rounded"></div>
                </div>
              </div>
              {/* Mock Content */}
              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="col-span-1 md:col-span-2 space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="h-20 sm:h-24 bg-white/[0.02] rounded-lg border border-white/5 p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/10 blur-xl rounded-full"></div>
                      <div className="w-16 sm:w-20 h-2 sm:h-2.5 bg-white/10 rounded-full"></div>
                      <div className="w-24 sm:w-32 h-5 sm:h-6 bg-white/20 rounded-md"></div>
                    </div>
                    <div className="h-20 sm:h-24 bg-white/[0.02] rounded-lg border border-white/5 p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 blur-xl rounded-full"></div>
                      <div className="w-16 sm:w-20 h-2 sm:h-2.5 bg-white/10 rounded-full"></div>
                      <div className="w-24 sm:w-32 h-5 sm:h-6 bg-white/20 rounded-md"></div>
                    </div>
                  </div>
                  <div className="h-32 sm:h-48 bg-white/[0.02] rounded-lg border border-white/5 p-3 sm:p-4 flex items-end gap-1.5 sm:gap-2">
                    {[40, 70, 45, 90, 65, 100, 85, 60, 80].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-rose-500/40 to-rose-500/10 rounded-t-sm" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3 sm:space-y-4 hidden sm:block">
                  <div className="h-12 sm:h-14 bg-white/[0.02] rounded-lg border border-white/5 flex items-center px-4 gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10"></div>
                    <div className="space-y-1.5 flex-1">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-2/3 bg-white/5 rounded"></div>
                    </div>
                  </div>
                  <div className="h-12 sm:h-14 bg-white/[0.02] rounded-lg border border-white/5 flex items-center px-4 gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10"></div>
                    <div className="space-y-1.5 flex-1">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-1/2 bg-white/5 rounded"></div>
                    </div>
                  </div>
                  <div className="h-12 sm:h-14 bg-white/[0.02] rounded-lg border border-white/5 flex items-center px-4 gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10"></div>
                    <div className="space-y-1.5 flex-1">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-3/4 bg-white/5 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Refined Features Section */}
      <section id="features" className="py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 sm:mb-20 text-center sm:text-left">
            <h2 className="text-xs sm:text-sm font-medium text-rose-500 tracking-widest uppercase mb-2 sm:mb-3">Imkoniyatlar</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight leading-tight max-w-2xl mx-auto sm:mx-0">
              Murakkab jarayonlar uchun <br className="hidden sm:block" /><span className="text-zinc-500">oddiy yechimlar.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: Scale, title: "Aniq vazn hisobi", desc: "Mollarning tirik vazni va so'yilgandan keyingi toza go'sht miqdorini aniq hisoblang. Yo'qotish foizini avtomatik ko'ring." },
              { icon: DollarSign, title: "Moliya nazorati", desc: "Kirim-chiqim operatsiyalari, xarajatlar va sof foydani real vaqt rejimida, xatosiz hisoblang." },
              { icon: Users, title: "Xodimlar boshqaruvi", desc: "Qassoblar va xodimlar bazasi, ish haqi va davomatni bitta joyda, oson boshqaring." },
              { icon: PackageOpen, title: "Omborxona", desc: "Go'sht mahsulotlari qoldig'i, kirim va chiqim operatsiyalarini to'liq nazoratga oling." },
              { icon: BarChart3, title: "Analitika", desc: "Biznesingiz holati haqida aniq raqamlar va Excel formatidagi to'liq hisobotlarni oling." },
              { icon: ShieldCheck, title: "Xavfsizlik", desc: "Ma'lumotlaringiz xavfsiz serverlarda saqlanadi. Tizim barcha qurilmalarda tez ishlaydi." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center mb-5 sm:mb-6 text-zinc-400 group-hover:text-rose-400 group-hover:border-rose-500/30 transition-all duration-300 shadow-inner">
                  <feature.icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
                </div>
                <h4 className="text-lg sm:text-xl font-medium text-white mb-2 sm:mb-3">{feature.title}</h4>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Module */}
      <section id="modules" className="py-20 sm:py-32 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-950/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-medium text-white mb-4 sm:mb-6 tracking-tight">Har bir qadam nazoratda</h2>
              <p className="text-base sm:text-lg text-zinc-400 mb-8 sm:mb-10 font-light leading-relaxed">
                Fermadan tortib to xaridorgacha bo'lgan barcha jarayonlarni raqamlashtiring. Qog'ozbozlikdan voz keching va biznesingizni o'stiring.
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                {[
                  "Tirik vazn va toza go'sht farqini avtomatik hisoblash",
                  "Kunlik, haftalik va oylik daromadlar analitikasi",
                  "Xodimlarning ish vaqti va maoshlarini boshqarish",
                  "Barcha ma'lumotlarni Excel formatida yuklab olish"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-4">
                    <div className="mt-0.5 sm:mt-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-rose-500/10 flex items-center justify-center shrink-0 border border-rose-500/20">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-500" />
                    </div>
                    <p className="text-sm sm:text-base text-zinc-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-transparent blur-3xl rounded-full opacity-50"></div>
              <div className="relative bg-black/40 border border-white/10 rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-white/[0.03] border border-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs sm:text-sm text-zinc-500">Joriy oylik tushum</p>
                      <Activity className="w-4 h-4 text-rose-500" />
                    </div>
                    <p className="text-3xl sm:text-4xl font-light text-white tracking-tight">45,500,000 <span className="text-lg sm:text-xl text-zinc-500">UZS</span></p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <div className="bg-white/[0.03] border border-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6">
                      <p className="text-xs sm:text-sm text-zinc-500 mb-2">Sof Foyda</p>
                      <p className="text-xl sm:text-2xl font-medium text-emerald-400">+13.4M</p>
                    </div>
                    <div className="bg-white/[0.03] border border-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6">
                      <p className="text-xs sm:text-sm text-zinc-500 mb-2">Ombor</p>
                      <p className="text-xl sm:text-2xl font-medium text-white">450 kg</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 relative z-10 overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[300px] bg-rose-600/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-4 sm:mb-6 tracking-tight">Boshlashga tayyormisiz?</h2>
          <p className="text-base sm:text-lg text-zinc-400 mb-8 sm:mb-10 font-light max-w-xl mx-auto">
            MeatHub ERP bilan biznesingizni yangi bosqichga olib chiqing. Tizimdan foydalanishni hoziroq boshlang.
          </p>
          <Link to="/sign-in" className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm font-medium transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
            Tizimga kirish <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer id="contact" className="border-t border-white/5 bg-[#000000] pt-16 sm:pt-20 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-2 text-white font-medium text-lg tracking-tight mb-4 sm:mb-6">
                <Layers className="w-4 h-4 text-rose-500" />
                MeatHub
              </div>
              <p className="text-zinc-500 text-sm max-w-sm leading-relaxed font-light">
                Go'sht biznesi uchun maxsus ishlab chiqilgan yagona ERP tizimi. Barcha jarayonlarni avtomatlashtiring va nazorat qiling.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4 sm:mb-6 text-sm">Bog'lanish</h4>
              <ul className="space-y-3 text-zinc-500 text-sm font-light">
                <li>Toshkent shahri, Chilonzor tumani</li>
                <li>+998 71 200 00 00</li>
                <li>info@meathub.uz</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4 sm:mb-6 text-sm">Ijtimoiy tarmoqlar</h4>
              <div className="flex gap-4">
                <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">Telegram</a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">Instagram</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-light">
            <p>© 2026 MeatHub ERP. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-4 sm:gap-6">
              <a href="#" className="hover:text-zinc-400 transition-colors">Maxfiylik siyosati</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Foydalanish shartlari</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

