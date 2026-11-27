import { createContext, ReactNode, useContext, useState } from 'react';
import { PendingResult, pendingResults as initial } from '../data/admin';

type AdminResultsContextValue = {
  pendingResults: PendingResult[];
  removeResult: (id: string) => void;
};

const AdminResultsContext = createContext<AdminResultsContextValue | undefined>(undefined);

export function AdminResultsProvider({ children }: { children: ReactNode }) {
  const [pendingResults, setPendingResults] = useState<PendingResult[]>(initial);

  const removeResult = (id: string) => {
    setPendingResults((current) => current.filter((r) => r.id !== id));
  };

  return (
    <AdminResultsContext.Provider value={{ pendingResults, removeResult }}>
      {children}
    </AdminResultsContext.Provider>
  );
}

export function useAdminResults() {
  const context = useContext(AdminResultsContext);
  if (!context) throw new Error('useAdminResults must be used inside AdminResultsProvider');
  return context;
}