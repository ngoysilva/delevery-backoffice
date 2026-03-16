'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { User, RoleCard } from '@/app/types';
import { USERS_DATA, ROLE_CARDS } from '@/app/constants';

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
    toast.success('Utilisateur ajouté avec succès');
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, ...updates } : u
    ));
    toast.success('Utilisateur modifié avec succès');
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    toast.success('Utilisateur supprimé avec succès');
  };

  const toggleUserStatus = (id: string) => {
    const user = users.find(u => u.id === id);
    setUsers(users.map(u =>
      u.id === id
        ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
        : u
    ));
    toast.success(user?.status === 'Active' ? 'Utilisateur désactivé' : 'Utilisateur activé');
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
