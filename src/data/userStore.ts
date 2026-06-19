import type { User, UserRole } from '../types';
import { roleAccounts } from './roleAccounts';

export interface StoredUser extends User {
  password: string;
}

const REGISTERED_KEY = 'pcms_registered_users';

function buildDefaultUsers(): StoredUser[] {
  return roleAccounts.map((account, index) => ({
    id: String(index + 1),
    name: account.name,
    email: account.email,
    password: account.password,
    role: account.role,
  }));
}

function loadRegisteredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(REGISTERED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users: StoredUser[]) {
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(users));
}

export function getAllStoredUsers(): StoredUser[] {
  const defaults = buildDefaultUsers();
  const registered = loadRegisteredUsers();

  const merged = [...defaults];
  registered.forEach((user) => {
    const index = merged.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (index >= 0) {
      merged[index] = user;
    } else {
      merged.push(user);
    }
  });

  return merged;
}

export function getPublicUsers(): User[] {
  return getAllStoredUsers().map(({ password: _, ...user }) => user);
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return getAllStoredUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function validateCredentials(email: string, password: string): StoredUser | null {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) return null;
  return user;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export function registerUser(input: RegisterInput): { success: boolean; error?: string; user?: User } {
  const email = input.email.trim().toLowerCase();

  if (!input.name.trim() || !email || !input.password) {
    return { success: false, error: 'All fields are required' };
  }

  if (input.password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' };
  }

  if (findUserByEmail(email)) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const newUser: StoredUser = {
    id: `U-${Date.now()}`,
    name: input.name.trim(),
    email,
    password: input.password,
    role: input.role,
  };

  const registered = loadRegisteredUsers();
  registered.push(newUser);
  saveRegisteredUsers(registered);

  const { password: _, ...publicUser } = newUser;
  return { success: true, user: publicUser };
}

export function addUserByAdmin(input: Omit<RegisterInput, 'password'> & { password?: string }): User {
  const newUser: StoredUser = {
    id: `U-${Date.now()}`,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password ?? 'password123',
    role: input.role,
  };

  const registered = loadRegisteredUsers();
  registered.push(newUser);
  saveRegisteredUsers(registered);

  const { password: _, ...publicUser } = newUser;
  return publicUser;
}

export function updateUserByAdmin(id: string, updates: Partial<Pick<User, 'name' | 'email' | 'role'>>): User | null {
  const all = getAllStoredUsers();
  const target = all.find((u) => u.id === id);
  if (!target) return null;

  const updated: StoredUser = {
    ...target,
    ...updates,
    email: updates.email ? updates.email.trim().toLowerCase() : target.email,
  };

  const registered = loadRegisteredUsers();
  const defaultIds = buildDefaultUsers().map((u) => u.id);
  const regIndex = registered.findIndex((u) => u.id === id);

  if (defaultIds.includes(id) && regIndex < 0) {
    registered.push(updated);
  } else if (regIndex >= 0) {
    registered[regIndex] = updated;
  } else {
    registered.push(updated);
  }

  saveRegisteredUsers(registered);
  const { password: _, ...publicUser } = updated;
  return publicUser;
}

export function deleteUserByAdmin(id: string): boolean {
  const defaults = buildDefaultUsers();
  if (defaults.some((u) => u.id === id)) {
    return false;
  }

  const registered = loadRegisteredUsers().filter((u) => u.id !== id);
  saveRegisteredUsers(registered);
  return true;
}

export function toPublicUser(user: StoredUser): User {
  const { password: _, ...publicUser } = user;
  return publicUser;
}
