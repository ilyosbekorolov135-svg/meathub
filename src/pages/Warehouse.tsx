import React, { useState, useMemo } from 'react';
import { Scale, ArrowDownToLine, ArrowUpFromLine, Search, X, Calculator, FileSpreadsheet, Trash2, Plus } from 'lucide-react';
import * as XLSX from 'xlsx-js-style';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { useAppContext } from '../context/AppContext';

const parseDate = (dateStr: string) => {
  if (!dateStr) return new Date(0);
  
  // Try standard parsing first
  const standardDate = new Date(dateStr);
  if (!isNaN(standardDate.getTime())) return standardDate;

  // Custom parsing for formats like "14.03.2026, 09:12" or "2026-03-14 09:12"
  const parts = dateStr.split(/[\s,]+/);
  if (parts.length >= 1) {
    const datePart = parts[0];
    const timePart = parts[1] || "00:00";
    
    const dateParts = datePart.split(/[./-]/);
    const timeParts = timePart.split(':');
    
    if (dateParts.length === 3) {
      let day, month, year;
      
      // Check if first part is year (YYYY-MM-DD) or day (DD.MM.YYYY)
      if (dateParts[0].length === 4) {
        year = parseInt(dateParts[0], 10);
        month = parseInt(dateParts[1], 10) - 1;
        day = parseInt(dateParts[2], 10);
      } else {
        day = parseInt(dateParts[0], 10);
        month = parseInt(dateParts[1], 10) - 1;
        year = parseInt(dateParts[2], 10);
      }
      
      const hour = parseInt(timeParts[0] || "0", 10);
      const minute = parseInt(timeParts[1] || "0", 10);
      
      const d = new Date(year, month, day, hour, minute);
      if (!isNaN(d.getTime())) return d;
    }
  }
  
  return new Date(dateStr);
};

export default function Warehouse() {
  const { transactions, addTransaction, deleteTransaction, partners } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'kirim' | 'chiqim'>('kirim');

  // Form states
  const [partnerId, setPartnerId] = useState<string>('');
  const [supplier, setSupplier] = useState(''); // Fallback for manual entry if needed
  const [animalType, setAnimalType] = useState('Mol (Tirik vazn)');
  const [count, setCount] = useState<number | ''>('');
  const [weight, setWeight] = useState<number | ''>('');
  const [price, setPrice] = useState<number | ''>('');

  // Auto calculations
  const numCount = Number(count) || 0;
  const numWeight = Number(weight) || 0;
  const numPrice = Number(price) || 0;
  
  const avgWeight = numCount > 0 ? (numWeight / numCount).toFixed(1) : 0;
  const totalSum = numWeight * numPrice;

  const handleReceive = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let partnerName = supplier;
    if (partnerId) {
      const selectedPartner = partners.find(p => p.id === partnerId);
      if (selectedPartner) partnerName = selectedPartner.name;
    }

    if (!partnerName || !weight) {
      return;
    }

    await addTransaction({
      date: new Date().toLocaleString('uz-UZ', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      partner: partnerName,
      category: animalType,
      type: modalType,
      count: numCount,
      weight: numWeight,
      price: numPrice,
      total: totalSum,
      status: modalType === 'kirim' ? 'Qabul qilindi' : 'Sotildi'
    });

    setIsModalOpen(false);
    
    // Reset form
    setPartnerId('');
    setSupplier('');
    setCount('');
    setWeight('');
    setPrice('');
  };

  const openModal = (type: 'kirim' | 'chiqim') => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Haqiqatan ham ushbu amalni o\'chirib tashlamoqchimisiz?')) {
      await deleteTransaction(id);
    }
  };

  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // 1. Ombor Qoldig'i (Stock)
    const stockData = [
      ['Kategoriya', 'Vazn (kg)'],
      ['Jami qoldiq', totalWeight],
      ['Mol go\'shti', molWeight],
      ['Qo\'y go\'shti', qoyWeight]
    ];
    const wsStock = XLSX.utils.aoa_to_sheet(stockData);
    wsStock['!cols'] = [{ wch: 20 }, { wch: 15 }];
    
    // Style Ombor Qoldigi cells
    const stockRange = XLSX.utils.decode_range(wsStock['!ref'] || "A1:B4");
    for (let R = stockRange.s.r; R <= stockRange.e.r; ++R) {
      for (let C = stockRange.s.c; C <= stockRange.e.c; ++C) {
        const address = XLSX.utils.encode_cell({ r: R, c: C });
        if (!wsStock[address]) continue;
        
        wsStock[address].s = wsStock[address].s || {};
        wsStock[address].s.border = {
          top: { style: 'thin', color: { rgb: "CBD5E1" } },
          bottom: { style: 'thin', color: { rgb: "CBD5E1" } },
          left: { style: 'thin', color: { rgb: "CBD5E1" } },
          right: { style: 'thin', color: { rgb: "CBD5E1" } }
        };

        if (R === 0) {
          wsStock[address].s.font = { bold: true, color: { rgb: "FFFFFF" } };
          wsStock[address].s.fill = { fgColor: { rgb: "9F1239" } };
          wsStock[address].s.alignment = { horizontal: "center", vertical: "center" };
        } else {
          wsStock[address].s.alignment = { vertical: "center" };
          if (C === 1) wsStock[address].z = '#,##0.00'; // Vazn
        }
      }
    }

    XLSX.utils.book_append_sheet(wb, wsStock, 'Ombor_Qoldigi');

    // 2. Operatsiyalar (Transactions) - Flat table
    const txData = [
      ['ID', 'Sana', 'Turi', 'Hamkor', 'Kategoriya', 'Vazni (kg)', 'Narxi (UZS)', 'Jami summa (UZS)', 'Holati']
    ];
    transactions.forEach((item) => {
      txData.push([
        item.id,
        item.date,
        item.type === 'kirim' ? 'Kirim' : 'Chiqim',
        item.partner,
        item.category,
        item.weight || 0,
        item.price || 0,
        item.total || 0,
        item.status
      ]);
    });
    const wsTx = XLSX.utils.aoa_to_sheet(txData);
    wsTx['!cols'] = [{ wch: 15 }, { wch: 20 }, { wch: 10 }, { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 20 }, { wch: 15 }];
    
    // Style all cells (Borders, Number Formats, Header)
    const range = XLSX.utils.decode_range(wsTx['!ref'] || "A1:I1");
    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const address = XLSX.utils.encode_cell({ r: R, c: C });
        if (!wsTx[address]) continue;
        
        wsTx[address].s = wsTx[address].s || {};
        wsTx[address].s.border = {
          top: { style: 'thin', color: { rgb: "CBD5E1" } },
          bottom: { style: 'thin', color: { rgb: "CBD5E1" } },
          left: { style: 'thin', color: { rgb: "CBD5E1" } },
          right: { style: 'thin', color: { rgb: "CBD5E1" } }
        };

        if (R === 0) {
          wsTx[address].s.font = { bold: true, color: { rgb: "FFFFFF" } };
          wsTx[address].s.fill = { fgColor: { rgb: "9F1239" } };
          wsTx[address].s.alignment = { horizontal: "center", vertical: "center" };
        } else {
          wsTx[address].s.alignment = { vertical: "center" };
          if (C === 5) wsTx[address].z = '#,##0.00'; // Vazn
          if (C === 6 || C === 7) wsTx[address].z = '#,##0'; // Narxi, Summa
        }
      }
    }
    // Freeze top row and add autofilter
    wsTx['!views'] = [{ state: 'frozen', ySplit: 1 }];
    wsTx['!autofilter'] = { ref: wsTx['!ref'] };

    XLSX.utils.book_append_sheet(wb, wsTx, 'Operatsiyalar');

    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `MeatHub_Ombor_${dateStr}.xlsx`);
  };

  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => 
      t.partner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.date.includes(searchQuery)
    );
  }, [transactions, searchQuery]);

  // Calculate stats
  const totalWeight = transactions.reduce((acc, item) => {
    const w = Number(item.weight) || 0;
    return item.type === 'kirim' ? acc + w : acc - w;
  }, 0);
  const totalValue = transactions.reduce((acc, item) => {
    const t = Number(item.total) || 0;
    return item.type === 'kirim' ? acc + t : acc - t;
  }, 0);
  const totalIncomingValue = transactions.reduce((acc, item) => {
    const t = Number(item.total) || 0;
    return item.type === 'kirim' ? acc + t : acc;
  }, 0);
  const totalOutgoingValue = transactions.reduce((acc, item) => {
    const t = Number(item.total) || 0;
    return item.type === 'chiqim' ? acc + t : acc;
  }, 0);
  const totalIncomingCount = transactions.reduce((acc, item) => {
    const c = Number(item.count) || 0;
    return item.type === 'kirim' ? acc + c : acc;
  }, 0);
  
  const categoryBreakdown = useMemo(() => {
    const stats: Record<string, number> = {};
    transactions.forEach(t => {
      const category = t.category || 'Boshqa';
      if (!stats[category]) stats[category] = 0;
      const weight = Number(t.weight) || 0;
      stats[category] += (t.type === 'kirim' ? weight : -weight);
    });
    return Object.entries(stats).map(([name, weight]) => ({ name, weight }));
  }, [transactions]);

  const molWeight = categoryBreakdown.filter(i => i.name.includes('Mol')).reduce((acc, item) => acc + item.weight, 0);
  const qoyWeight = categoryBreakdown.filter(i => i.name.includes('Qo\'y')).reduce((acc, item) => acc + item.weight, 0);
  const otherWeight = totalWeight - molWeight - qoyWeight;

  const stockTrendData = useMemo(() => {
    // Sort transactions by date ascending
    const sortedTx = [...transactions].sort((a, b) => {
      return parseDate(a.date).getTime() - parseDate(b.date).getTime();
    });

    let currentMol = 0;
    let currentQoy = 0;
    
    // Group by day
    const dailyData: Record<string, { name: string, mol: number, qoy: number }> = {};

    sortedTx.forEach(t => {
      const dateObj = parseDate(t.date);
      const dayStr = dateObj.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' });
      
      const weight = Number(t.weight) || 0;
      const isKirim = t.type === 'kirim';
      const isMol = t.category.includes('Mol');
      const isQoy = t.category.includes('Qo\'y');

      if (isMol) {
        currentMol += isKirim ? weight : -weight;
      } else if (isQoy) {
        currentQoy += isKirim ? weight : -weight;
      }

      dailyData[dayStr] = {
        name: dayStr,
        mol: Number(currentMol.toFixed(1)),
        qoy: Number(currentQoy.toFixed(1))
      };
    });

    // Convert to array and take last 14 days
    return Object.values(dailyData).slice(-14);
  }, [transactions]);

  return (
    <div className="pb-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Ombor va Tarozi</h1>
          <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
            <Scale className="w-4 h-4 text-slate-400" /> Go'sht kirim-chiqimi va vazn nazorati
          </p>
        </div>
        
        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button onClick={exportToExcel} className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm shrink-0">
            <FileSpreadsheet className="w-4 h-4" /> Eksport
          </button>
          <button onClick={() => openModal('kirim')} className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 border border-transparent text-white rounded-xl hover:bg-emerald-700 transition-colors text-sm font-medium shadow-sm shrink-0">
            <Plus className="w-4 h-4" /> Yangi operatsiya
          </button>
        </div>
        
        {/* Mobile Header Buttons */}
        <div className="sm:hidden flex gap-2 w-full">
          <button onClick={exportToExcel} className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm">
            <FileSpreadsheet className="w-4 h-4" />
          </button>
          <button onClick={() => openModal('kirim')} className="flex-[3] flex items-center justify-center gap-2 px-3 py-2.5 bg-emerald-600 border border-transparent text-white rounded-xl hover:bg-emerald-700 transition-colors text-sm font-medium shadow-sm">
            <Plus className="w-4 h-4" /> Yangi operatsiya
          </button>
        </div>
      </div>

      {/* Stats - Compact Grid for Mobile */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-2 sm:col-span-1 lg:col-span-1 bg-slate-900 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] text-white shadow-2xl shadow-slate-900/20 cursor-pointer hover:bg-slate-800 transition-all transform hover:-translate-y-1 relative overflow-hidden group" 
          onClick={() => openModal('kirim')}
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-xl backdrop-blur-md border border-white/10 shadow-inner group-hover:scale-110 transition-transform">
              <Scale className="w-5 h-5 text-emerald-300" />
            </div>
            <h3 className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Kirim narxi</h3>
          </div>
          <p className="relative z-10 text-3xl sm:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            {totalIncomingValue > 1000000 ? `${(totalIncomingValue / 1000000).toFixed(1)}M` : totalIncomingValue.toLocaleString()} <span className="text-sm font-bold text-slate-500">UZS</span>
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 sm:col-span-1 lg:col-span-1 bg-rose-600 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] text-white shadow-2xl shadow-rose-600/20 cursor-pointer hover:bg-rose-700 transition-all transform hover:-translate-y-1 relative overflow-hidden group" 
          onClick={() => openModal('chiqim')}
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-xl backdrop-blur-md border border-white/10 shadow-inner group-hover:scale-110 transition-transform">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-rose-200 text-[10px] font-bold uppercase tracking-widest">Chiqim narxi</h3>
          </div>
          <p className="relative z-10 text-3xl sm:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-rose-200">
            {totalOutgoingValue > 1000000 ? `${(totalOutgoingValue / 1000000).toFixed(1)}M` : totalOutgoingValue.toLocaleString()} <span className="text-sm font-bold text-rose-300">UZS</span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-center"
        >
          <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">Mol go'shti</h3>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {molWeight.toFixed(1)} <span className="text-sm font-bold text-slate-400">kg</span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-center"
        >
          <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">Qo'y go'shti</h3>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {qoyWeight.toFixed(1)} <span className="text-sm font-bold text-slate-400">kg</span>
          </p>
        </motion.div>
      </div>

      {/* Stock Trend Chart */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm p-4 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Ombor qoldig'i dinamikasi</h3>
            <p className="text-sm text-slate-500 mt-1">Mol va qo'y go'shti qoldig'i (kg)</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-xs font-medium text-slate-600">Mol go'shti</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs font-medium text-slate-600">Qo'y go'shti</span>
            </div>
          </div>
        </div>
        <div className="h-[250px] sm:h-[300px] w-full -ml-4 sm:ml-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorQoy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#64748b' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#64748b' }}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area 
                type="monotone" 
                dataKey="mol" 
                name="Mol go'shti"
                stroke="#6366f1" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorMol)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#6366f1' }}
              />
              <Area 
                type="monotone" 
                dataKey="qoy" 
                name="Qo'y go'shti"
                stroke="#f59e0b" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorQoy)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#f59e0b' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Search Bar */}
      <div className="sm:hidden relative mt-2">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Qidirish..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 text-sm font-medium border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white shadow-sm" 
        />
      </div>

      {/* Mobile List View (Cards) */}
      <div className="sm:hidden flex flex-col gap-3 mt-4">
        {filteredTransactions.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-slate-900 text-sm">{item.partner}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{item.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-2.5 py-1 rounded-md font-semibold uppercase tracking-wider ${item.type === 'kirim' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                  {item.type === 'kirim' ? 'Kirim' : 'Chiqim'}
                </span>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors bg-slate-50 hover:bg-rose-50 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex justify-between items-end pt-3 border-t border-slate-100">
              <div>
                <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mb-1">{item.category}</p>
                <p className={`font-bold text-base ${item.type === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {item.type === 'kirim' ? '+' : '-'}{item.weight.toFixed(1)} <span className="text-xs font-medium opacity-70">kg</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mb-1">Vazn</p>
                <p className="font-bold text-slate-900 text-base">{item.weight.toFixed(1)} <span className="text-xs font-medium text-slate-500">kg</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden sm:block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-6">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-900 text-lg">So'nggi operatsiyalar</h2>
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Qidirish..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm font-medium border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 bg-white shadow-sm transition-all" 
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Sana</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Turi</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Hamkor</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Kategoriya</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Vazni (kg)</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Holat</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-center">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredTransactions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-900">{item.date.split(',')[0]}</span>
                      <span className="text-xs text-slate-500 mt-0.5">{item.date.split(',')[1]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${item.type === 'kirim' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' : 'bg-rose-50 text-rose-700 border border-rose-200/50'}`}>
                      {item.type === 'kirim' ? 'Kirim' : 'Chiqim'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 text-sm">{item.partner}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium border border-slate-200/50">
                      {item.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-semibold text-sm ${item.type === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {item.type === 'kirim' ? '+' : '-'}{item.weight.toFixed(1)} <span className="text-xs font-medium opacity-70">kg</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${item.status === 'Qabul qilindi' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' : 'bg-rose-50 text-rose-700 border border-rose-200/50'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleDelete(item.id)} className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors rounded-lg hover:bg-rose-50 opacity-0 group-hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Full screen on mobile, Centered on Desktop */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 sm:px-8 sm:py-6 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-3">
                <div className={`p-2 rounded-lg ${modalType === 'kirim' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  <Scale className="w-5 h-5" />
                </div>
                Yangi operatsiya
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 flex-1 bg-slate-50/50">
              <form id="receive-form" onSubmit={handleReceive}>
                {/* Transaction Type Toggle */}
                <div className="flex bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 w-full mb-6">
                  <button
                    type="button"
                    onClick={() => setModalType('kirim')}
                    className={clsx(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2",
                      modalType === 'kirim' 
                        ? "text-emerald-700 shadow-sm bg-white border border-slate-200/50" 
                        : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <ArrowDownToLine className="w-4 h-4" /> Kirim
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalType('chiqim')}
                    className={clsx(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2",
                      modalType === 'chiqim' 
                        ? "text-rose-700 shadow-sm bg-white border border-slate-200/50" 
                        : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <ArrowUpFromLine className="w-4 h-4" /> Chiqim
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      {modalType === 'kirim' ? "Ta'minotchi (Fermer/Qassob)" : "Mijoz (Restoran/Do'kon)"}
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={partnerId}
                        onChange={(e) => setPartnerId(e.target.value)}
                        className="flex-1 px-4 py-3 text-sm font-medium border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none bg-white hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        <option value="">Hamkorni tanlang...</option>
                        {partners
                          .filter(p => p.type === (modalType === 'kirim' ? 'supplier' : 'client'))
                          .map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                          ))
                        }
                        <option value="manual">+ Yangi kiritish</option>
                      </select>
                    </div>
                    {partnerId === 'manual' && (
                      <input 
                        type="text" required value={supplier} onChange={(e) => setSupplier(e.target.value)}
                        className="w-full mt-3 px-4 py-3 text-sm font-medium border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none bg-white shadow-sm"
                        placeholder={modalType === 'kirim' ? "Masalan: Qashqadaryo fermer xo'jaligi" : "Masalan: Osh Markazi"}
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Go'sht turi</label>
                    <select 
                      value={animalType} onChange={(e) => setAnimalType(e.target.value)}
                      className="w-full px-4 py-3 text-sm font-medium border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none bg-white hover:bg-slate-50 transition-colors shadow-sm"
                    >
                      <optgroup label="Mol go'shti">
                        <option value="Mol (Tirik vazn)">Mol (Tirik vazn)</option>
                        <option value="Mol (Lahm)">Mol (Lahm)</option>
                        <option value="Mol (Suyakli)">Mol (Suyakli)</option>
                      </optgroup>
                      <optgroup label="Qo'y go'shti">
                        <option value="Qo'y (Tirik vazn)">Qo'y (Tirik vazn)</option>
                        <option value="Qo'y (So'yilgan)">Qo'y (So'yilgan)</option>
                      </optgroup>
                      <optgroup label="Boshqa">
                        <option value="Kalla-pocha">Kalla-pocha</option>
                        <option value="Jigar/Ichak">Jigar/Ichak</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Bosh soni <span className="text-slate-400 font-normal">(Ixtiyoriy)</span></label>
                    <div className="relative">
                      <input 
                        type="number" min="1" value={count} onChange={(e) => setCount(Number(e.target.value))}
                        className="w-full pl-4 pr-12 py-3 text-sm font-semibold border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none bg-white shadow-sm"
                        placeholder="0"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">bosh</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Tarozidagi vazn</label>
                    <div className="relative">
                      <input 
                        type="number" required step="0.1" value={weight} onChange={(e) => setWeight(Number(e.target.value))}
                        className={`w-full pl-4 pr-10 py-3 text-sm font-semibold border rounded-xl focus:ring-2 outline-none shadow-sm transition-colors ${modalType === 'kirim' ? 'border-emerald-200 bg-emerald-50/30 text-emerald-900 focus:ring-emerald-500/20 focus:border-emerald-500' : 'border-rose-200 bg-rose-50/30 text-rose-900 focus:ring-rose-500/20 focus:border-rose-500'}`}
                        placeholder="0.0"
                      />
                      <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium ${modalType === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>kg</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">1 kg narxi</label>
                    <div className="relative">
                      <input 
                        type="number" required value={price} onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full pl-4 pr-12 py-3 text-sm font-semibold border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none bg-white shadow-sm"
                        placeholder="0"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">UZS</span>
                    </div>
                  </div>
                </div>

                {/* Auto Calculations Box */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-slate-500" /> Avtomatik hisob-kitob
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-slate-500 font-medium mb-1">O'rtacha vazn</p>
                      <p className="text-lg font-bold text-slate-900">{avgWeight} <span className="text-sm font-medium text-slate-500">kg</span></p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium mb-1">Jami summa</p>
                      <p className={`text-lg font-bold ${modalType === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>{totalSum.toLocaleString()} <span className="text-sm font-medium text-slate-500">UZS</span></p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            
            {/* Modal Footer */}
            <div className="px-6 py-4 sm:px-8 sm:py-5 border-t border-slate-100 bg-white flex gap-3 justify-end shrink-0 pb-[calc(env(safe-area-inset-bottom)+1rem)] sm:pb-5">
              <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-sm shadow-sm">
                Bekor qilish
              </button>
              <button type="submit" form="receive-form" className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl font-medium text-white transition-all shadow-sm text-sm ${modalType === 'kirim' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'}`}>
                {modalType === 'kirim' ? 'Qabul qilish' : 'Chiqim qilish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
