import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Download, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Calendar,
  Wallet,
  Package
} from 'lucide-react';
import * as XLSX from 'xlsx-js-style';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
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

type Period = 'daily' | 'weekly' | 'monthly';
type StatType = null;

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

export default function Dashboard() {
  const { transactions, employees, partners } = useAppContext();
  const [period, setPeriod] = useState<Period>('daily');
  const [activeModal, setActiveModal] = useState<StatType>(null);

  const currentData = useMemo(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate() - startOfToday.getDay() + (startOfToday.getDay() === 0 ? -6 : 1));
    
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    let startDate: Date;
    if (period === 'daily') startDate = startOfToday;
    else if (period === 'weekly') startDate = startOfWeek;
    else startDate = startOfMonth;

    // Global calculations for stock and average prices
    const globalCategoryStats: Record<string, { inWeight: number, inTotal: number, outWeight: number }> = {};
    
    transactions.forEach(t => {
      const category = t.category || 'Boshqa';
      if (!globalCategoryStats[category]) {
        globalCategoryStats[category] = { inWeight: 0, inTotal: 0, outWeight: 0 };
      }
      const weight = Number(t.weight) || 0;
      const total = Number(t.total) || 0;
      
      if (t.type === 'kirim') {
        globalCategoryStats[category].inWeight += weight;
        globalCategoryStats[category].inTotal += total;
      } else {
        globalCategoryStats[category].outWeight += weight;
      }
    });

    const globalMeatIn = Object.values(globalCategoryStats).reduce((acc, curr) => acc + curr.inWeight, 0);
    const globalMeatOut = Object.values(globalCategoryStats).reduce((acc, curr) => acc + curr.outWeight, 0);
    const globalMeatBalance = globalMeatIn - globalMeatOut;
    
    // Period-specific filtered transactions
    const filteredTransactions = transactions.filter(t => parseDate(t.date) >= startDate);

    let meatIn = 0;
    let meatOut = 0;
    let income = 0;
    let totalCogs = 0; // Cost of Goods Sold

    filteredTransactions.forEach(t => {
      const weight = Number(t.weight) || 0;
      const total = Number(t.total) || 0;
      const category = t.category || 'Boshqa';

      if (t.type === 'chiqim') {
        meatOut += weight;
        income += total;
        
        // Calculate COGS for this sale based on global average price for the category
        const stats = globalCategoryStats[category];
        const avgPurchasePrice = stats && stats.inWeight > 0 ? stats.inTotal / stats.inWeight : 0;
        totalCogs += weight * avgPurchasePrice;
      } else {
        meatIn += weight;
      }
    });

    // Salaries for the period (simplified: total paid in this period)
    const salariesExpense = employees.reduce((acc, emp) => {
      const paidInPeriod = (emp.payments || [])
        .filter(p => parseDate(p.date) >= startDate)
        .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
      return acc + paidInPeriod;
    }, 0);

    const profit = Math.round(income - totalCogs - salariesExpense);

    // Trend data simulation
    const trendData = [
      { name: 'Dush', kirim: Math.floor(meatIn * 0.15), chiqim: Math.floor(meatOut * 0.12) },
      { name: 'Sesh', kirim: Math.floor(meatIn * 0.12), chiqim: Math.floor(meatOut * 0.18) },
      { name: 'Chor', kirim: Math.floor(meatIn * 0.20), chiqim: Math.floor(meatOut * 0.10) },
      { name: 'Pay', kirim: Math.floor(meatIn * 0.08), chiqim: Math.floor(meatOut * 0.15) },
      { name: 'Jum', kirim: Math.floor(meatIn * 0.25), chiqim: Math.floor(meatOut * 0.22) },
      { name: 'Shan', kirim: Math.floor(meatIn * 0.10), chiqim: Math.floor(meatOut * 0.23) },
    ];

    return {
      stats: {
        meatIn,
        meatOut,
        meatBalance: globalMeatBalance,
        profit
      },
      transactions: filteredTransactions,
      trendData
    };
  }, [transactions, period, employees, partners]);

  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    // 1. Xulosa (Summary) Sheet
    const summaryData = [
      ['Hisobot davri:', period === 'daily' ? 'Bugun' : period === 'weekly' ? 'Shu hafta' : 'Shu oy'],
      ['Sana:', new Date().toLocaleString('uz-UZ')],
      [],
      ['Ko\'rsatkich', 'Qiymat'],
      ['Kirim qilingan go\'sht (kg)', currentData.stats.meatIn],
      ['Sotilgan go\'sht (kg)', currentData.stats.meatOut],
      ['Jami Ombor Qoldig\'i (kg)', currentData.stats.meatBalance],
    ];
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    wsSummary['!cols'] = [{ wch: 35 }, { wch: 20 }];
    
    // Style Xulosa headers and borders
    const sumRange = XLSX.utils.decode_range(wsSummary['!ref'] || "A1:B7");
    for (let R = sumRange.s.r; R <= sumRange.e.r; ++R) {
      for (let C = sumRange.s.c; C <= sumRange.e.c; ++C) {
        const address = XLSX.utils.encode_cell({ r: R, c: C });
        if (!wsSummary[address]) continue;
        wsSummary[address].s = wsSummary[address].s || {};
        
        if (R >= 3) { // Data part
          wsSummary[address].s.border = {
            top: { style: 'thin', color: { rgb: "CBD5E1" } },
            bottom: { style: 'thin', color: { rgb: "CBD5E1" } },
            left: { style: 'thin', color: { rgb: "CBD5E1" } },
            right: { style: 'thin', color: { rgb: "CBD5E1" } }
          };
          wsSummary[address].s.alignment = { vertical: "center" };
          if (C === 1 && R > 3) {
            wsSummary[address].z = '#,##0.00'; // Format numbers
          }
        }
        
        if (R === 3) { // Header row
          wsSummary[address].s.font = { bold: true, color: { rgb: "FFFFFF" } };
          wsSummary[address].s.fill = { fgColor: { rgb: "9F1239" } };
          wsSummary[address].s.alignment = { horizontal: "center", vertical: "center" };
        }
      }
    }

    XLSX.utils.book_append_sheet(wb, wsSummary, 'Xulosa');

    // 2. Tranzaksiyalar (Transactions) Sheet - Flat table for Pivot/Analysis
    const txData = [
      ['Sana', 'Turi', 'Hamkor', 'Kategoriya', 'Vazn (kg)', 'Narxi (UZS)', 'Jami Summa (UZS)']
    ];
    currentData.transactions.forEach((t) => {
      txData.push([
        t.date,
        t.type === 'kirim' ? 'Kirim' : 'Chiqim',
        t.partner,
        t.category,
        t.weight || 0,
        t.price || 0,
        t.total || 0
      ]);
    });
    const wsTx = XLSX.utils.aoa_to_sheet(txData);
    wsTx['!cols'] = [{ wch: 20 }, { wch: 10 }, { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 20 }];
    
    // Style all cells (Borders, Number Formats, Header)
    const range = XLSX.utils.decode_range(wsTx['!ref'] || "A1:G1");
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
          if (C === 4) wsTx[address].z = '#,##0.00'; // Vazn
          if (C === 5 || C === 6) wsTx[address].z = '#,##0'; // Narxi, Summa
        }
      }
    }
    // Freeze top row and add autofilter
    wsTx['!views'] = [{ state: 'frozen', ySplit: 1 }];
    wsTx['!autofilter'] = { ref: wsTx['!ref'] };

    XLSX.utils.book_append_sheet(wb, wsTx, 'Tranzaksiyalar');

    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `MeatHub_Hisobot_${period}_${dateStr}.xlsx`);
  };

  const renderModal = () => null;

  const COLORS = ['#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

  return (
    <div className="pb-8 max-w-7xl mx-auto space-y-6">
      {/* Header & Period Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Xulosa</h1>
          <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
            <Calendar className="w-4 h-4 text-slate-400" /> 
            {new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Period Switcher */}
          <div className="flex bg-slate-100/80 p-1 rounded-lg border border-slate-200/60 w-full sm:w-auto">
            {(['daily', 'weekly', 'monthly'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={clsx(
                  "flex-1 sm:w-24 py-1.5 text-xs font-medium rounded-md transition-all duration-200 relative",
                  period === p 
                    ? "text-slate-900 shadow-sm bg-white border border-slate-200/50" 
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                <span className="relative z-10">
                  {p === 'daily' ? 'Bugun' : p === 'weekly' ? 'Hafta' : 'Oy'}
                </span>
              </button>
            ))}
          </div>

          <button 
            onClick={handleExportExcel}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Eksport</span>
          </button>
        </div>
      </div>

      {/* Hero Stat - Sof Foyda */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-white rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 border border-slate-100 shadow-sm"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center border border-rose-100">
                <Wallet className="w-5 h-5 text-rose-600" />
              </div>
              <span className="text-sm font-bold tracking-wider text-slate-500 uppercase">Sof Foyda</span>
            </div>
            <div className="flex items-baseline gap-3">
              <h2 className="text-4xl sm:text-7xl font-black tracking-tighter text-slate-900">
                {currentData.stats.profit.toLocaleString()}
              </h2>
              <span className="text-lg sm:text-2xl font-bold text-slate-400">UZS</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <div className={clsx(
              "inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm self-start sm:self-end border",
              currentData.stats.profit >= 0 
                ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                : "bg-rose-50 text-rose-700 border-rose-100"
            )}>
              {currentData.stats.profit >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {currentData.stats.profit >= 0 ? '+12.5%' : '-5.2%'}
            </div>
            <p className="text-slate-400 text-xs font-medium text-left sm:text-right uppercase tracking-wider">O'tgan davrga nisbatan</p>
          </div>
        </div>
      </motion.div>

      {/* Warehouse Statistics Section - Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowDownRight className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Kirim</span>
          </div>
          <div>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">{currentData.stats.meatIn.toFixed(1)}</h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Jami kirim (kg)</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowUpRight className="w-5 h-5 text-rose-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chiqim</span>
          </div>
          <div>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">{currentData.stats.meatOut.toFixed(1)}</h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Jami chiqim (kg)</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group col-span-2 lg:col-span-1 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-indigo-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center justify-between mb-4 sm:mb-6 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qoldiq</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{currentData.stats.meatBalance.toFixed(1)}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">Ombor qoldig'i (kg)</p>
          </div>
        </motion.div>
      </div>

      {/* Trend Chart */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm p-4 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Haftalik dinamika</h3>
            <p className="text-sm text-slate-500 mt-1">Kirim va chiqim hajmi (kg)</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-slate-600">Kirim</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="text-xs font-medium text-slate-600">Chiqim</span>
            </div>
          </div>
        </div>
        <div className="h-[250px] sm:h-[300px] w-full -ml-4 sm:ml-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentData.trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorKirim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorChiqim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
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
                dataKey="kirim" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorKirim)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#10b981' }}
              />
              <Area 
                type="monotone" 
                dataKey="chiqim" 
                stroke="#f43f5e" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorChiqim)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#f43f5e' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden"
      >
        <div className="p-4 sm:p-5 md:p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400" /> So'nggi amaliyotlar
          </h3>
          <Link to="/dashboard/warehouse" className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors px-3 py-1.5 hover:bg-rose-50 rounded-lg">
            Barchasi
          </Link>
        </div>

        {/* Mobile List */}
        <div className="md:hidden flex flex-col gap-3 p-3 sm:p-4">
          {currentData.transactions.slice(0, 10).map((t) => (
            <div key={t.id} className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={clsx(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    t.type === 'kirim' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  )}>
                    {t.type === 'kirim' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t.partner}</div>
                    <div className="text-xs font-medium text-slate-500 mt-0.5">{t.date}</div>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end">
                  <div className={`text-sm font-bold ${t.type === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {t.type === 'kirim' ? '+' : '-'}{t.weight} <span className="text-xs font-medium opacity-70">kg</span>
                  </div>
                  <div className="inline-flex items-center px-2 py-0.5 mt-1 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase tracking-wider">
                    {t.category}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {currentData.transactions.length === 0 && (
            <div className="p-8 text-center bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-1">Amaliyotlar yo'q</h3>
              <p className="text-sm font-medium text-slate-500">Bu davrda hech qanday amaliyot bajarilmagan</p>
            </div>
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead>
              <tr className="text-xs font-semibold text-slate-500 border-b border-slate-100 bg-slate-50/50 uppercase tracking-wider">
                <th className="px-6 py-4">Sana</th>
                <th className="px-6 py-4">Hamkor</th>
                <th className="px-6 py-4">Kategoriya</th>
                <th className="px-6 py-4 text-right">Vazn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentData.transactions.slice(0, 10).map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={clsx(
                        "w-1.5 h-1.5 rounded-full",
                        t.type === 'kirim' ? 'bg-emerald-500' : 'bg-rose-500'
                      )} />
                      <span className="text-sm font-medium text-slate-900">{t.date.split(',')[0]}</span>
                      <span className="text-xs text-slate-500">{t.date.split(',')[1]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{t.partner}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium border border-slate-200/50">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-sm font-semibold ${t.type === 'kirim' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {t.type === 'kirim' ? '+' : '-'}{t.weight} <span className="text-xs font-medium opacity-70">kg</span>
                    </span>
                  </td>
                </tr>
              ))}
              {currentData.transactions.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500 text-sm">
                    Bu davrda amaliyotlar yo'q
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Breakdown Modal */}
      {renderModal()}
    </div>
  );
}
