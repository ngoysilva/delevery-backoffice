import { User, RoleCard } from '@/app/types';

/**
 * Données mockées pour les paramètres utilisateurs
 */

export const ROLE_CARDS: RoleCard[] = [
  {
    title: 'Administrator',
    totalUsers: 4,
    avatars: ['👨‍💼', '👩‍💼', '👨‍💻', '👩‍💻'],
    color: 'bg-blue-50 border-blue-200',
  },
  {
    title: 'Manager',
    totalUsers: 7,
    avatars: ['👨‍💼', '👩‍💼', '👨‍💻'],
    color: 'bg-purple-50 border-purple-200',
  },
  {
    title: 'Users',
    totalUsers: 5,
    avatars: ['👨‍💼', '👩‍💼', '👨‍💻'],
    color: 'bg-green-50 border-green-200',
  },
  {
    title: 'Support',
    totalUsers: 6,
    avatars: ['👨‍💼', '👩‍💼', '👨‍💻'],
    color: 'bg-amber-50 border-amber-200',
  },
  {
    title: 'Restricted User',
    totalUsers: 10,
    avatars: ['👨‍💼', '👩‍💼', '👨‍💻'],
    color: 'bg-red-50 border-red-200',
  },
];

export const USERS_DATA: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: '👨‍💼',
    role: 'Administrator',
    plan: 'Enterprise',
    billing: 'Auto Debit',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatar: '👩‍💼',
    role: 'Manager',
    plan: 'Professional',
    billing: 'Manual Payment',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.j@example.com',
    avatar: '👨‍💻',
    role: 'Users',
    plan: 'Basic',
    billing: 'Auto Debit',
    status: 'Inactive',
  },
  {
    id: '4',
    name: 'Sarah Williams',
    email: 'sarah.w@example.com',
    avatar: '👩‍💻',
    role: 'Support',
    plan: 'Professional',
    billing: 'Auto Debit',
    status: 'Active',
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david.b@example.com',
    avatar: '👨‍💼',
    role: 'Restricted User',
    plan: 'Basic',
    billing: 'Manual Payment',
    status: 'Pending',
  },
];
