import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

// Types
export type Transaction = {
  id: string;
  date: string;
  type: 'kirim' | 'chiqim';
  partner: string;
  category: string;
  count: number;
  weight: number;
  price: number;
  costPrice?: number;
  total: number;
  status: string;
};

export type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: string;
  phone: string;
  salary?: number;
};

export type Partner = {
  id: string;
  name: string;
  type: 'supplier' | 'client';
  phone: string;
  address: string;
  category: string; // e.g., 'Fermer', 'Restoran', 'Do\'kon'
};

interface AppContextType {
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id'>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  employees: Employee[];
  addEmployee: (e: Omit<Employee, 'id'>) => Promise<void>;
  updateEmployee: (id: string, e: Partial<Employee>) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  partners: Partner[];
  addPartner: (p: Omit<Partner, 'id'>) => Promise<void>;
  updatePartner: (id: string, p: Partial<Partner>) => Promise<void>;
  deletePartner: (id: string) => Promise<void>;
}

const API_URL = import.meta.env.VITE_API_URL || '';

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tRes, eRes, pRes] = await Promise.all([
          fetch(`${API_URL}/api/transactions`),
          fetch(`${API_URL}/api/employees`),
          fetch(`${API_URL}/api/partners`)
        ]);
        
        if (tRes.ok) setTransactions(await tRes.json());
        if (eRes.ok) setEmployees(await eRes.json());
        if (pRes.ok) setPartners(await pRes.json());
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

const addTransaction = async (t: Omit<Transaction, 'id'>) => {
    try {
      const res = await fetch(`${API_URL}/api/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t)
      });
      if (res.ok) {
        const newT = await res.json();
        setTransactions(prev => [newT, ...prev]);
      }
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/transactions/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTransactions(prev => prev.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const addEmployee = async (e: Omit<Employee, 'id'>) => {
    try {
      const res = await fetch(`${API_URL}/api/employees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(e)
      });
      if (res.ok) {
        const newE = await res.json();
        setEmployees(prev => [newE, ...prev]);
      }
    } catch (error) {
      console.error('Error adding employee:', error);
    }
  };

  const updateEmployee = async (id: string, e: Partial<Employee>) => {
    try {
      const res = await fetch(`${API_URL}/api/employees/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(e)
      });
      if (res.ok) {
        const updatedE = await res.json();
        setEmployees(prev => prev.map(emp => emp.id === id ? updatedE : emp));
      }
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  const deleteEmployee = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/employees/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setEmployees(prev => prev.filter(emp => emp.id !== id));
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  const addPartner = async (p: Omit<Partner, 'id'>) => {
    try {
      const res = await fetch(`${API_URL}/api/partners`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      });
      if (res.ok) {
        const newP = await res.json();
        setPartners(prev => [newP, ...prev]);
      }
    } catch (error) {
      console.error('Error adding partner:', error);
    }
  };

  const updatePartner = async (id: string, p: Partial<Partner>) => {
    try {
      const res = await fetch(`${API_URL}/api/partners/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      });
      if (res.ok) {
        const updatedP = await res.json();
        setPartners(prev => prev.map(part => part.id === id ? updatedP : part));
      }
    } catch (error) {
      console.error('Error updating partner:', error);
    }
  };

  const deletePartner = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/partners/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPartners(prev => prev.filter(part => part.id !== id));
      }
    } catch (error) {
      console.error('Error deleting partner:', error);
    }
  };

  return (
    <AppContext.Provider value={{ 
      transactions, addTransaction, deleteTransaction,
      employees, addEmployee, updateEmployee, deleteEmployee,
      partners, addPartner, updatePartner, deletePartner
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
