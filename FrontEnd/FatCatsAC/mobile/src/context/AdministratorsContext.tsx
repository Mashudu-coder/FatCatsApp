import { createContext, ReactNode, useContext, useState } from 'react';
import { Administrator, administrators as initial } from '../data/admin';

type Value = {
  administrators: Administrator[];
  inviteAdmin: (name: string, email: string) => void;
  setAdminStatus: (id: string, status: Administrator['status']) => void;
  removeAdmin: (id: string) => void;
};

const AdministratorsContext = createContext<Value | undefined>(undefined);

export function AdministratorsProvider({ children }: { children: ReactNode }) {
  const [administrators, setAdministrators] = useState(initial);

  const inviteAdmin = (name: string, email: string) => {
    setAdministrators((c) => [
      ...c,
      { id: `a${Date.now()}`, name, email, role: 'admin', status: 'pending', dateAdded: new Date().toISOString().split('T')[0] },
    ]);
  };

  const setAdminStatus = (id: string, status: Administrator['status']) =>
    setAdministrators((c) => c.map((a) => (a.id === id ? { ...a, status } : a)));

  const removeAdmin = (id: string) => setAdministrators((c) => c.filter((a) => a.id !== id));

  return (
    <AdministratorsContext.Provider value={{ administrators, inviteAdmin, setAdminStatus, removeAdmin }}>
      {children}
    </AdministratorsContext.Provider>
  );
}

export function useAdministrators() {
  const context = useContext(AdministratorsContext);
  if (!context) throw new Error('useAdministrators must be used inside AdministratorsProvider');
  return context;
}