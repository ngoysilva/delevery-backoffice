'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { CartItem } from '@/app/types';
import { cartApi } from '@/app/lib/api/endpoints';
import { CART_ITEMS_DATA } from '@/app/constants';

export function useCartItems() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await cartApi.getAll();
      const data = res.data as any;
      setCartItems(data.items || []);
    } catch {
      setError('Impossible de charger le panier');
      setCartItems(CART_ITEMS_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const updateQuantity = async (id: string, quantity: number) => {
    try {
      await cartApi.updateQuantity(id, { quantity });
      await fetchCart();
      toast.success('Quantité mise à jour');
    } catch {
      toast.error('Erreur lors de la mise à jour de la quantité');
      setCartItems(prev => prev.map(item => item._id === id ? { ...item, quantity } : item));
    }
  };

  const removeItem = async (id: string) => {
    try {
      await cartApi.removeItem(id);
      await fetchCart();
      toast.success('Article retiré du panier');
    } catch {
      toast.error('Erreur lors de la suppression de l\'article');
      setCartItems(prev => prev.filter(item => item._id !== id));
    }
  };

  const clearCart = async () => {
    try {
      await cartApi.clear();
      setCartItems([]);
      toast.success('Panier vidé');
    } catch {
      toast.error('Erreur lors du vidage du panier');
      setCartItems([]);
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.prix * item.quantity, 0);

  return { cartItems, loading, error, updateQuantity, removeItem, clearCart, cartTotal, refetch: fetchCart };
}
