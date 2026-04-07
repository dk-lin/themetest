import { createContext, useContext, useState, type ReactNode } from 'react';

type AuthCtx = { isAuthenticated: boolean; user: string | null; login: (u: string) => void; logout: () => void };
const Ctx = createContext<AuthCtx>({ isAuthenticated: false, user: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(() => sessionStorage.getItem('pi_user'));
  const login = (u: string) => { sessionStorage.setItem('pi_user', u); setUser(u); };
  const logout = () => { sessionStorage.removeItem('pi_user'); setUser(null); };
  return <Ctx.Provider value={{ isAuthenticated: !!user, user, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
