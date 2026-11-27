import { createContext, ReactNode, useContext, useState } from 'react';

// The three roles in the app (prototype: chosen by the demo login buttons)
export type Role = 'member' | 'admin' | 'super-admin';

type AuthContextValue = {
  role: Role | null; // null means nobody is logged in
  login: (role: Role) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(null);

  const login = (newRole: Role) => setRole(newRole);
  const logout = () => setRole(null);

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Any screen can call useAuth() to read or change the role
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
}