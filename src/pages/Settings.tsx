import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Building2, Bell, Shield, Key, Globe, CreditCard } from 'lucide-react';
import { clsx } from 'clsx';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Shaxsiy ma\'lumotlar', icon: User },
    { id: 'company', label: 'Kompaniya', icon: Building2 },
    { id: 'notifications', label: 'Bildirishnomalar', icon: Bell },
    { id: 'security', label: 'Xavfsizlik', icon: Shield },
  ];

  return (
    <div className="pb-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Sozlamalar</h1>
        <p className="text-sm text-slate-500 mt-1">Tizim va shaxsiy ma'lumotlarni boshqarish</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm p-2 sm:p-3 overflow-x-auto">
            <nav className="flex md:flex-col gap-1 sm:space-y-1 min-w-max md:min-w-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    "w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                    activeTab === tab.id
                      ? "bg-rose-50 text-rose-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <tab.icon className={clsx("w-4 h-4 sm:w-5 sm:h-5", activeTab === tab.id ? "text-rose-500" : "text-slate-400")} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden"
          >
            {activeTab === 'profile' && (
              <div className="p-5 sm:p-8">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Shaxsiy profil</h2>
                
                <div className="flex items-center gap-4 sm:gap-6 mb-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-rose-500 to-orange-400 text-white flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg shrink-0">
                    A
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors text-sm shadow-sm">
                      Rasm yuklash
                    </button>
                    <p className="text-xs text-slate-500 mt-2">JPG, GIF yoki PNG. Maksimal hajm 2MB.</p>
                  </div>
                </div>

                <form className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Ism</label>
                      <input 
                        type="text" 
                        defaultValue="Admin"
                        className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Familiya</label>
                      <input 
                        type="text" 
                        defaultValue="Adminov"
                        className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email manzil</label>
                    <input 
                      type="email" 
                      defaultValue="admin@meathub.uz"
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon raqam</label>
                    <input 
                      type="tel" 
                      defaultValue="+998 90 123 45 67"
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button type="button" className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors text-sm shadow-sm">
                      <Save className="w-4 h-4" />
                      Saqlash
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'company' && (
              <div className="p-5 sm:p-8">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Kompaniya ma'lumotlari</h2>
                <form className="space-y-4 sm:space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Kompaniya nomi</label>
                    <input 
                      type="text" 
                      defaultValue="MeatHub MChJ"
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">STIR (INN)</label>
                    <input 
                      type="text" 
                      defaultValue="123456789"
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Yuridik manzil</label>
                    <textarea 
                      rows={3}
                      defaultValue="Toshkent shahri, Yunusobod tumani, A.Temur ko'chasi 1-uy"
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm resize-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button type="button" className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors text-sm shadow-sm">
                      <Save className="w-4 h-4" />
                      Saqlash
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="p-5 sm:p-8">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Bildirishnomalar</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="pr-4">
                      <h3 className="text-sm font-semibold text-slate-900">Email xabarnomalar</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Kunlik hisobotlar va muhim ogohlantirishlar</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div className="pr-4">
                      <h3 className="text-sm font-semibold text-slate-900">SMS xabarnomalar</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Tizimga kirish va to'lovlar haqida</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div className="pr-4">
                      <h3 className="text-sm font-semibold text-slate-900">Ombor qoldiqlari</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Go'sht zaxirasi kamayganda ogohlantirish</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="p-5 sm:p-8">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Xavfsizlik</h2>
                <form className="space-y-4 sm:space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Joriy parol</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Yangi parol</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Yangi parolni tasdiqlang</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-2.5 sm:py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button type="button" className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors text-sm shadow-sm">
                      <Key className="w-4 h-4" />
                      Parolni yangilash
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
