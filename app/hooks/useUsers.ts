'use client';

import { useState } from 'react';
import { User, RoleCard } from '@/app/types';
import { USERS_DATA, ROLE_CARDS } from '@/app/constants';

/**
 * Hook pour gérer les utilisateurs
 */
export function useUsers() {
  const [users, setUsers] = useState<User[]>(USERS_DATA);
  const [roleCards] = useState<RoleCard[]>(ROLE_CARDS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addUser = (user: Omit<User, 'id'>) => {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
    };
    setUsers([...users, newUser]);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, ...updates } : u
    ));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const toggleUserStatus = (id: string) => {
    setUsers(users.map(u => 
      u.id === id 
        ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } 
        : u
    ));
  };

  const filterByRole = (role: string) => {
    if (role === 'all') return users;
    return users.filter(u => u.role === role);
  };

  const filterByPlan = (plan: string) => {
    if (plan === 'all') return users;
    return users.filter(u => u.plan === plan);
  };

  return {
    users,
    roleCards,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
    toggleUserStatus,
    filterByRole,
    filterByPlan,
  };
}
