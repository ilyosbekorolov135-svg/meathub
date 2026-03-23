import React, { useState } from 'react';
import { Plus, Search, MoreVertical, X, Phone, Briefcase, Building2, Download, Trash2, Edit2, CheckSquare, Wallet } from 'lucide-react';
import * as XLSX from 'xlsx-js-style';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { useAppContext, Employee } from '../context/AppContext';

export default function Employees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('Barcha bo\'limlar');
  
  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Savdo');
  const [role, setRole] = useState('Menejer');
  const [status, setStatus] = useState('Faol');
  const [salary, setSalary] = useState<number | ''>('');

  const handleOpenModal = (emp?: Employee) => {
    if (emp) {
      setEditingEmployee(emp);
      setName(emp.name);
      setPhone(emp.phone);
      setDepartment(emp.department);
      setRole(emp.role);
      setStatus(emp.status);
      setSalary(emp.salary || '');
    } else {
      setEditingEmployee(null);
      setName('');
      setPhone('');
      setDepartment('Savdo');
      setRole('Menejer');
      setStatus('Faol');
      setSalary('');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    
    const numSalary = Number(salary) || 0;

    if (editingEmployee) {
      await updateEmployee(editingEmployee.id, {
        name,
        phone,
        department,
        role,
        status,
        salary: numSalary
      });
    } else {
      await addEmployee({
        name,
        phone,
        department,
        role,
        status: 'Faol',
        salary: numSalary
      });
    }
    
    setIsModalOpen(false);
    setEditingEmployee(null);
    setName('');
    setPhone('');
    setDepartment('Savdo');
    setRole('Menejer');
    setSalary('');
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emp.phone.includes(searchQuery);
    const matchesDept = selectedDepartment === 'Barcha bo\'limlar' || emp.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  // Statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Faol').length;
  const departmentsCount = new Set(employees.map(e => e.department)).size;

  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    const wsData = [
      ['ID', 'F.I.Sh', 'Telefon', 'Bo\'lim', 'Lavozim', 'Maosh (UZS)', 'Holat']
    ];

    filteredEmployees.forEach((emp) => {
      wsData.push([
        emp.id,
        emp.name,
        emp.phone,
        emp.department,
        emp.role,
        emp.salary || 0,
        emp.status
      ]);
    });

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    ws['!cols'] = [{ wch: 15 }, { wch: 30 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 15 }, { wch: 15 }];
    
    // Style all cells (Borders, Number Formats, Header)
    const range = XLSX.utils.decode_range(ws['!ref'] || "A1:G1");
    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const address = XLSX.utils.encode_cell({ r: R, c: C });
        if (!ws[address]) continue;
        
        ws[address].s = ws[address].s || {};
        ws[address].s.border = {
          top: { style: 'thin', color: { rgb: "CBD5E1" } },
          bottom: { style: 'thin', color: { rgb: "CBD5E1" } },
          left: { style: 'thin', color: { rgb: "CBD5E1" } },
          right: { style: 'thin', color: { rgb: "CBD5E1" } }
        };

        if (R === 0) {
          ws[address].s.font = { bold: true, color: { rgb: "FFFFFF" } };
          ws[address].s.fill = { fgColor: { rgb: "9F1239" } };
          ws[address].s.alignment = { horizontal: "center", vertical: "center" };
        } else {
          ws[address].s.alignment = { vertical: "center" };
          if (C === 5) ws[address].z = '#,##0'; // Maosh
        }
      }
    }
    // Freeze top row and add autofilter
    ws['!views'] = [{ state: 'frozen', ySplit: 1 }];
    ws['!autofilter'] = { ref: ws['!ref'] };

    XLSX.utils.book_append_sheet(wb, ws, 'Xodimlar');
    
    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `MeatHub_Xodimlar_${dateStr}.xlsx`);
  };

  return (
    <div className="pb-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Xodimlar</h1>
          <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
            <Briefcase className="w-4 h-4 text-slate-400" /> Jami {totalEmployees} ta xodim
          </p>
        </div>
        
        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button 
            onClick={handleExportExcel}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm shrink-0"
          >
            <Download className="w-4 h-4" /> Eksport
          </button>
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-rose-600 border border-transparent text-white rounded-xl hover:bg-rose-700 transition-colors text-sm font-medium shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" /> Yangi xodim
          </button>
        </div>
        
        {/* Mobile Header Buttons */}
        <div className="sm:hidden flex gap-3 self-end w-full">
          <button 
            onClick={handleExportExcel}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm"
          >
            <Download className="w-4 h-4" />
          </button>
          <button 
            onClick={() => handleOpenModal()}
            className="flex-[3] flex items-center justify-center gap-2 px-3 py-2.5 bg-rose-600 border border-transparent text-white rounded-xl hover:bg-rose-700 transition-colors text-sm font-medium shadow-sm"
          >
            <Plus className="w-4 h-4" /> Yangi xodim
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-2 sm:col-span-1 bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Briefcase className="w-5 h-5 text-slate-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jami</span>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{totalEmployees}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">Barcha xodimlar</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Faol</span>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{activeEmployees}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">Faol xodimlar</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bo'limlar</span>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{departmentsCount}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">Jami bo'limlar</p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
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
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="w-full md:w-48 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-4 py-2.5 sm:py-2 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all"
          >
            <option>Barcha bo'limlar</option>
            <option>Savdo</option>
            <option>Moliya</option>
            <option>Ishlab chiqarish</option>
            <option>Ombor</option>
            <option>Kadrlar</option>
          </select>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden flex flex-col gap-3 p-3">
          {filteredEmployees.map((emp) => (
            <div key={emp.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{emp.name}</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">{emp.role} • {emp.department}</div>
                </div>
                <span className={clsx(
                  "inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider",
                  emp.status === 'Faol' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                )}>
                  {emp.status}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="font-medium">{emp.phone}</span>
                </div>
                {emp.salary && (
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">{emp.salary.toLocaleString()} UZS</span>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button 
                  onClick={() => handleOpenModal(emp)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-100 transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Tahrirlash
                </button>
                <button 
                  onClick={async () => {
                    if (window.confirm('Haqiqatan ham ushbu xodimni o\'chirmoqchimisiz?')) {
                      await deleteEmployee(emp.id);
                    }
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-rose-50 text-rose-600 rounded-lg text-xs font-medium hover:bg-rose-100 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> O'chirish
                </button>
              </div>
            </div>
          ))}
          {filteredEmployees.length === 0 && (
            <div className="p-8 text-center bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Briefcase className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-1">Xodimlar topilmadi</h3>
              <p className="text-sm font-medium text-slate-500">Boshqa bo'limni tanlang yoki qidiruvni o'zgartiring</p>
            </div>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">F.I.Sh</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Lavozim</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Bo'lim</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Maosh</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Holat</th>
                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 text-sm">{emp.name}</div>
                    <div className="text-slate-500 text-xs mt-0.5 flex items-center gap-1.5">
                      <Phone className="w-3 h-3" /> {emp.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    <div className="flex items-center gap-2 font-medium text-sm">
                      <Briefcase className="w-4 h-4 text-slate-400" />
                      {emp.role}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    <div className="flex items-center gap-2 font-medium text-sm">
                      <Building2 className="w-4 h-4 text-slate-400" />
                      {emp.department}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-900 font-semibold text-sm">
                    {emp.salary ? `${emp.salary.toLocaleString()} UZS` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider",
                      emp.status === 'Faol' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                    )}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(emp)}
                        className="text-slate-400 hover:text-blue-600 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={async () => {
                          if (window.confirm('Haqiqatan ham ushbu xodimni o\'chirmoqchimisiz?')) {
                            await deleteEmployee(emp.id);
                          }
                        }}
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
        
        {/* Pagination */}
        <div className="p-4 md:p-6 border-t border-slate-100 flex items-center justify-between text-xs md:text-sm text-slate-500 font-medium bg-slate-50/50">
          <div>Jami: <span className="font-bold text-slate-900">{filteredEmployees.length}</span> ta xodim</div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 font-medium transition-colors shadow-sm" disabled>Oldingi</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 font-medium transition-colors shadow-sm" disabled>Keyingi</button>
          </div>
        </div>
      </motion.div>

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm sm:p-4 transition-opacity">
          <div 
            className="bg-white w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 sm:p-6 border-b border-slate-100 shrink-0 bg-white">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {editingEmployee ? 'Xodimni tahrirlash' : 'Yangi xodim'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-6 flex-1 bg-slate-50/50">
              <form id="employee-form" className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">F.I.Sh</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    placeholder="Masalan: Aliyev Vali"
                  />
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Bo'lim</label>
                    <select 
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all shadow-sm"
                    >
                      <option>Savdo</option>
                      <option>Moliya</option>
                      <option>Ishlab chiqarish</option>
                      <option>Ombor</option>
                      <option>Kadrlar</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Lavozim</label>
                    <select 
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all shadow-sm"
                    >
                      <option>Menejer</option>
                      <option>Qassob</option>
                      <option>Omborchi</option>
                      <option>Haydovchi</option>
                      <option>Buxgalter</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Oylik maosh (UZS)</label>
                  <input 
                    type="number" 
                    value={salary}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-900 transition-all shadow-sm"
                    placeholder="Masalan: 5000000"
                  />
                </div>

                {editingEmployee && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Holat</label>
                    <select 
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-slate-700 transition-all shadow-sm"
                    >
                      <option>Faol</option>
                      <option>Ta'tilda</option>
                      <option>Ishdan bo'shatilgan</option>
                    </select>
                  </div>
                )}
              </form>
            </div>
            
            {/* Modal Footer */}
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
                form="employee-form"
                className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors text-sm shadow-sm"
              >
                {editingEmployee ? 'Saqlash' : 'Qo\'shish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
