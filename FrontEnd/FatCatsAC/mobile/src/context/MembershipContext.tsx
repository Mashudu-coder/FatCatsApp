import { createContext, ReactNode, useContext, useState } from 'react';
import {
  MembershipStatus,
  memberMembership as initialMembership,
} from '../data/member';

type MembershipContextValue = {
  status: MembershipStatus;
  setStatus: (status: MembershipStatus) => void;
};

const MembershipContext = createContext<MembershipContextValue | undefined>(
  undefined
);

// Holds the membership status, so Submit POP can move it to "pop-pending"
// and every screen (Home, Membership, Profile) sees the same value
export function MembershipProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<MembershipStatus>(
    initialMembership.status
  );

  return (
    <MembershipContext.Provider value={{ status, setStatus }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);

  if (!context) {
    throw new Error('useMembership must be used inside a MembershipProvider');
  }

  return context;
}