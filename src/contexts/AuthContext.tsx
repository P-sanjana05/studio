'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';
import { User, Society } from '@/lib/types';
import { findUserByEmail, users, updateUser, createSociety as createNewSociety } from '@/lib/data';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<User | null>;
  logout: () => void;
  signup: (email: string) => Promise<User | null>;
  updateUserProfile: (userId: string, profileData: Partial<User>) => Promise<User | null>;
  createSociety: (name: string) => Promise<Society | null>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = () => {
      try {
        const storedUser = localStorage.getItem('neighbourly-user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('neighbourly-user');
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (email: string) => {
    setLoading(true);
    const foundUser = findUserByEmail(email);
    if (foundUser) {
      localStorage.setItem('neighbourly-user', JSON.stringify(foundUser));
      setUser(foundUser);
      setLoading(false);
      return foundUser;
    }
    setLoading(false);
    return null;
  };

  const logout = () => {
    localStorage.removeItem('neighbourly-user');
    setUser(null);
    router.push('/login');
  };

  const signup = async (email: string): Promise<User | null> => {
    setLoading(true);
    if (findUserByEmail(email)) {
      setLoading(false);
      return null; // User already exists
    }
    const newUser: User = {
      id: `U${users.length + 1}`,
      name: '',
      email: email,
      flatNumber: '',
      avatarUrl: `https://picsum.photos/seed/user${users.length + 1}/200/200`,
      societyId: '',
      points: 0,
      language: 'en',
    };
    users.push(newUser);
    // Don't log in yet, just create. Login happens after profile setup.
    setLoading(false);
    return newUser;
  };

  const updateUserProfile = async (userId: string, profileData: Partial<User>) => {
    setLoading(true);
    const updatedUser = updateUser(userId, profileData);
     if (updatedUser) {
      localStorage.setItem('neighbourly-user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setLoading(false);
      return updatedUser;
    }
    setLoading(false);
    return null;
  }
  
  const createSociety = async (name: string) => {
    const newSociety = createNewSociety(name);
    return newSociety;
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, updateUserProfile, createSociety }}>
      {children}
    </AuthContext.Provider>
  );
};
