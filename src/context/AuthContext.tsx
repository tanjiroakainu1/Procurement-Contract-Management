import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, UserRole } from '../types';
import {
  roleDashboardPaths,
  validateCredentials,
  registerUser,
  toPublicUser,
  addAuditLog,
  type RegisterInput,
} from '../data';

interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => AuthResult;
  register: (input: RegisterInput) => AuthResult;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('pcms_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((email: string, password: string): AuthResult => {
    const found = validateCredentials(email, password);
    if (!found) {
      return { success: false, error: 'Invalid email or password' };
    }
    const loggedInUser = toPublicUser(found);
    setUser(loggedInUser);
    localStorage.setItem('pcms_user', JSON.stringify(loggedInUser));
    addAuditLog('User Login', loggedInUser.email, `Signed in as ${loggedInUser.role}`);
    return { success: true, user: loggedInUser };
  }, []);

  const register = useCallback((input: RegisterInput): AuthResult => {
    const result = registerUser(input);
    if (!result.success || !result.user) {
      return { success: false, error: result.error };
    }
    setUser(result.user);
    localStorage.setItem('pcms_user', JSON.stringify(result.user));
    return { success: true, user: result.user };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('pcms_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function getDashboardPath(role: UserRole): string {
  return roleDashboardPaths[role];
}
