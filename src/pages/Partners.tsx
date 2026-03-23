import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit2, Trash2, Handshake, Phone, MapPin, Building2, Briefcase, X, ArrowRight, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';

// Mock data
const initialPartners = [
  { id: 1, name: "Qashqadaryo fermer xo'jaligi", type: "supplier", phone: "+998 90 123 45 67", address: "Qashqadaryo viloyati", balance: 15000000, status: "Faol" },
  { id: 2, name: "Osh Markazi", type: "client", phone: "+998 93 987 65 43", address: "Toshkent shahri", balance: -5000000, status: "Faol" },
  { id: 3, name: "Korzinka Supermarket", type: "client", phone: "+998 71 200 00 00", address: "Toshkent shahri", balance: 0, status: "Faol" },
  { id: 4, name: "Jizzax chorva", type: "supplier", phone: "+998 99 111 22 33", address: "Jizzax viloyati", balance: 45000000, status: "Faol" },
];

export default function Partners() {
  const [partners, setPartners] = useState(initialPartners);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<any>(null);

  // Form states
  const [name, setName] = useState('');
  const [type, setType] = useState('client');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState('Faol');

  const filteredPartners = partners.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.phone.includes(searchQuery);
    const matchesType = filterType === 'all' || p.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleOpenModal = (partner: any = null) => {
    if (partner) {
      setEditingPartner(partner);
      setName(partner.name);
      setType(partner.type);
      setPhone(partner.phone);
      setAddress(partner.address);
      setStatus(partner.status);
    } else {
      setEditingPartner(null);
      setName('');
      setType('client');
      setPhone('');
      setAddress('');
      setStatus('Faol');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPartner) {
      setPartners(partners.map(p => p.id === editingPartner.id ? { ...p, name, type, phone, address, status } : p));
    } else {
      setPartners([...partners, { id: Date.now(), name, type, phone, address, status, balance: 0 }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Haqiqatan ham ushbu hamkorni o'chirmoqchimisiz?")) {
      setPartners(partners.filter(p => p.id !== id));
    }
  };

  return (
    <div className="pb-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Hamkorlar</h1>
          <p className="text-sm text-slate-500 mt-1">Mijozlar va ta'minotchilar bilan hisob-kitoblar</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors text-sm font-medium shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Yangi hamkor
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5" />
            </div>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Bizning qarzdorlik</h3>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tight">
            60.0 <span className="text-sm font-bold text-slate-400">mln UZS</span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Mijozlar qarzdorligi</h3>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tight">
            5.0 <span className="text-sm font-bold text-slate-400">mln UZS</span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] text-white shadow-xl shadow-slate-900/20 relative overflow-hidden"
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-rose-500/20 rounded-full blur-2xl opacity-50" />
          <div className="relative z-10 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10">
              <Handshake className="w-5 h-5 text-rose-300" />
            </div>
            <h3 className="text-slate-300 text-xs font-bold uppercase tracking-widest">Jami hamkorlar</h3>
          </div>
          <p className="relative z-10 text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            {partners.length} <span className="text-sm font-bold text-slate-500">ta</span>
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden"
      >
        {/* Toolbar */}
        <div className="p-3 sm:p-4 md:p-6 border-b border-slate-100 flex flex-col md:flex-row gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Ism yoki raqam..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 sm:py-2 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-all"
            />
          </div>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full md:w-48 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-4 py-2.5 sm:py-2 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all"
          >
            <option value="all">Barchasi</option>
            <option value="client">Mijozlar</option>
            <option value="supplier">Ta'minotchilar</option>
          </select>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden flex flex-col gap-3 p-3">
          {filteredPartners.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{p.name}</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">
                    {p.type === 'client' ? 'Mijoz' : "Ta'minotchi"}
                  </div>
                </div>
                <span className={clsx(
                  "inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider",
                  p.status === 'Faol' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                )}>
                  {p.status}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="font-medium">{p.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="font-medium">{p.address}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end pt-3 border-t border-slate-100 mb-3">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Balans</span>
                <span className={clsx(
                  "font-bold text-base",
                  p.balance > 0 ? "text-emerald-600" : p.balance < 0 ? "text-rose-600" : "text-slate-900"
                )}>
                  {p.balance > 0 ? '+' : ''}{p.balance.toLocaleString()} <span className="text-xs font-medium opacity-70">UZS</span>
                </span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => handleOpenModal(p)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-100 transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Tahrirlash
                </button>
                <button 
                  onClick={() => handleDelete(p.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-rose-50 text-rose-600 rounded-lg text-xs font-medium hover:bg-rose-100 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> O'chirish
                </button>
              </div>
            </div>
          ))}
          {filteredPartners.length === 0 && (
            <div className="p-8 text-center bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Handshake className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-1">Hamkorlar topilmadi</h3>
              <p className="text-sm font-medium text-slate-500">Qidiruv so'rovini o'zgartirib ko'ring</p>
            </div>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Hamkor</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Turi</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Manzil</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Joriy Balans</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Holat</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredPartners.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 text-sm">{p.name}</div>
                    <div className="text-slate-500 text-xs mt-0.5 flex items-center gap-1.5">
                      <Phone className="w-3 h-3" /> {p.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border",
                      p.type === 'client' ? "bg-blue-50 text-blue-700 border-blue-200/50" : "bg-purple-50 text-purple-700 border-purple-200/50"
                    )}>
                      {p.type === 'client' ? 'Mijoz' : "Ta'minotchi"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    <div className="flex items-center gap-2 font-medium text-sm">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {p.address}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={clsx(
                      "font-bold text-sm",
                      p.balance > 0 ? "text-emerald-600" : p.balance < 0 ? "text-rose-600" : "text-slate-900"
                    )}>
                      {p.balance > 0 ? '+' : ''}{p.balance.toLocaleString()} <span className="text-xs font-medium opacity-70">UZS</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider",
                      p.status === 'Faol' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                    )}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(p)}
                        className="text-slate-400 hover:text-blue-600 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm sm:p-4 transition-opacity">
          <div 
            className="bg-white w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 sm:p-6 border-b border-slate-100 shrink-0 bg-white">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {editingPartner ? 'Hamkorni tahrirlash' : 'Yangi hamkor'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="overflow-y-auto p-5 sm:p-6 flex-1 bg-slate-50/50">
              <form id="partner-form" className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Kompaniya yoki F.I.Sh</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    placeholder="Masalan: Osh Markazi"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Hamkor turi</label>
                    <select 
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all shadow-sm"
                    >
                      <option value="client">Mijoz</option>
                      <option value="supplier">Ta'minotchi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Holat</label>
                    <select 
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all shadow-sm"
                    >
                      <option value="Faol">Faol</option>
                      <option value="Nofaol">Nofaol</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon raqam</label>
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    placeholder="+998 90 123 45 67"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Manzil</label>
                  <input 
                    type="text" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    placeholder="Masalan: Toshkent shahri, Yunusobod tumani"
                  />
                </div>
              </form>
            </div>
            
            <div className="p-5 sm:p-6 border-t border-slate-100 bg-white flex gap-3 shrink-0 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] sm:pb-6">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors text-sm shadow-sm"
              >
                Bekor qilish
              </button>
              <button 
                type="submit"
                form="partner-form"
                className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors text-sm shadow-sm"
              >
                {editingPartner ? 'Saqlash' : 'Qo\'shish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
