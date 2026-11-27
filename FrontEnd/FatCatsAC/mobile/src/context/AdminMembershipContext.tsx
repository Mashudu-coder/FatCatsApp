import { createContext, ReactNode, useContext, useState } from 'react';
import {
  MembershipApplication,
  PendingPop,
  membershipApplications as initialApps,
  pendingPops as initialPops,
} from '../data/admin';

type Value = {
  applications: MembershipApplication[];
  setAppStatus: (id: string, status: MembershipApplication['status']) => void;
  pops: PendingPop[];
  setPopStatus: (id: string, status: PendingPop['status']) => void;
  applicationsOpen: boolean;
  setApplicationsOpen: (open: boolean) => void;
};

const AdminMembershipContext = createContext<Value | undefined>(undefined);

export function AdminMembershipProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState(initialApps);
  const [pops, setPops] = useState(initialPops);
  const [applicationsOpen, setApplicationsOpen] = useState(true);

  const setAppStatus = (id: string, status: MembershipApplication['status']) =>
    setApplications((c) => c.map((a) => (a.id === id ? { ...a, status } : a)));

  const setPopStatus = (id: string, status: PendingPop['status']) =>
    setPops((c) => c.map((p) => (p.id === id ? { ...p, status } : p)));

  return (
    <AdminMembershipContext.Provider
      value={{ applications, setAppStatus, pops, setPopStatus, applicationsOpen, setApplicationsOpen }}
    >
      {children}
    </AdminMembershipContext.Provider>
  );
}

export function useAdminMembership() {
  const context = useContext(AdminMembershipContext);
  if (!context) throw new Error('useAdminMembership must be used inside AdminMembershipProvider');
  return context;
}