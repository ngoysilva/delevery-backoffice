import { api } from './client';
import { Country, Package, ExchangeRate, Tax, FoodCategory, FoodItem, CartItem, FoodOrder, Promo, PaymentMethod, CategoryStats, Livreur } from '@/app/types';

/**
 * Services API pour les pays
 */
export const countriesApi = {
  getAll: () => api.get<Country[]>('/countries'),
  
  getById: (id: string) => api.get<Country>(`/countries/${id}`),
  
  create: (country: Omit<Country, 'id'>) => 
    api.post<Country>('/countries', country),
  
  update: (id: string, updates: Partial<Country>) => 
    api.patch<Country>(`/countries/${id}`, updates),
  
  delete: (id: string) => api.delete(`/countries/${id}`),
  
  toggleStatus: (id: string) => 
    api.patch<Country>(`/countries/${id}/toggle-status`, {}),
};

/**
 * Services API pour les forfaits
 */
export const packagesApi = {
  getAll: () => api.get<Package[]>('/packages'),
  
  getById: (id: string) => api.get<Package>(`/packages/${id}`),
  
  getByCountry: (countryId: string) => 
    api.get<Package[]>(`/packages?countryId=${countryId}`),
  
  create: (packageData: Omit<Package, 'id'>) => 
    api.post<Package>('/packages', packageData),
  
  update: (id: string, updates: Partial<Package>) => 
    api.patch<Package>(`/packages/${id}`, updates),
  
  delete: (id: string) => api.delete(`/packages/${id}`),
};

/**
 * Services API pour les taux de change
 */
export const exchangeRatesApi = {
  getAll: () => api.get<ExchangeRate[]>('/exchange-rates'),
  
  create: (rate: Omit<ExchangeRate, 'id'>) => 
    api.post<ExchangeRate>('/exchange-rates', rate),
  
  update: (id: string, updates: Partial<ExchangeRate>) => 
    api.patch<ExchangeRate>(`/exchange-rates/${id}`, updates),
  
  delete: (id: string) => api.delete(`/exchange-rates/${id}`),
  
  convert: (amount: number, from: string, to: string) => 
    api.get<{ result: number }>(`/exchange-rates/convert?amount=${amount}&from=${from}&to=${to}`),
};

/**
 * Services API pour les taxes
 */
export const taxesApi = {
  getAll: () => api.get<Tax[]>('/taxes'),
  
  create: (tax: Omit<Tax, 'id'>) => 
    api.post<Tax>('/taxes', tax),
  
  update: (id: string, updates: Partial<Tax>) => 
    api.patch<Tax>(`/taxes/${id}`, updates),
  
  delete: (id: string) => api.delete(`/taxes/${id}`),
  
  calculate: (amount: number, country: string) => 
    api.get<{ tax: number; total: number }>(`/taxes/calculate?amount=${amount}&country=${country}`),
};

export const categoriesApi = {
  getAll: (page = 1, limit = 50) => api.get<FoodCategory[]>(`/categories?page=${page}&limit=${limit}`),
  getById: (id: string) => api.get<FoodCategory>(`/categories/${id}`),
  create: (data: { nom: string; image: string }) => api.post<FoodCategory>('/categories', data),
  update: (id: string, data: Partial<{ nom: string; image: string }>) => api.put<FoodCategory>(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
  getStats: () => api.get<CategoryStats>('/categories/stats'),
  toggleStatus: (id: string, status: 'active' | 'suspended') =>
    api.patch<FoodCategory>(`/categories/${id}/status`, { status }),
  syncFoodCounts: () => api.post<null>('/categories/sync-food-counts'),
};

export const foodsApi = {
  getAll: (page = 1, limit = 50, categoryId?: string, type?: string) => {
    let url = `/foods?page=${page}&limit=${limit}`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    if (type) url += `&type=${type}`;
    return api.get<FoodItem[]>(url);
  },
  getById: (id: string) => api.get<FoodItem>(`/foods/${id}`),
  create: (data: Omit<FoodItem, '_id' | 'createdAt' | 'updatedAt'>) => api.post<FoodItem>('/foods', data),
  update: (id: string, data: Partial<FoodItem>) => api.put<FoodItem>(`/foods/${id}`, data),
  delete: (id: string) => api.delete(`/foods/${id}`),
};

export const cartApi = {
  getAll: () => api.get<CartItem[]>('/cart'),
  add: (data: { foodId: string; size: string; quantity: number }) => api.post<CartItem>('/cart/add', data),
  updateQuantity: (itemId: string, data: { quantity: number }) => api.put<CartItem>(`/cart/${itemId}`, data),
  removeItem: (itemId: string) => api.delete(`/cart/${itemId}`),
  clear: () => api.delete('/cart'),
};

export const ordersApi = {
  getAll: (page = 1, limit = 50) => api.get<FoodOrder[]>(`/orders?page=${page}&limit=${limit}`),
  getById: (id: string) => api.get<FoodOrder>(`/orders/${id}`),
  create: (data: any) => api.post<FoodOrder>('/orders', data),
  updateStatus: (id: string, status?: string) => api.put<FoodOrder>(`/orders/${id}/status`, { status }),
  assignDelivery: (id: string, deliveryPersonId: string) => api.put<FoodOrder>(`/orders/${id}/assign`, { deliveryPersonId }),
};

export const promosApi = {
  getAll: () => api.get<Promo[]>('/promos/list'),
  getById: (id: string) => api.get<Promo>(`/promos/${id}`),
  create: (data: Omit<Promo, '_id' | 'createdAt' | 'updatedAt'>) => api.post<Promo>('/promos', data),
  update: (id: string, data: Partial<Promo>) => api.put<Promo>(`/promos/${id}`, data),
  delete: (id: string) => api.delete(`/promos/${id}`),
};

export type LivreurCreatePayload = Pick<Livreur, 'name' | 'phone'> & Partial<Pick<Livreur, 'avatar' | 'address' | 'vehicleType' | 'cin' | 'notes' | 'isActive'>>;

export const livreursApi = {
  getAll: (page = 1, limit = 50) => api.get<Livreur[]>(`/livreurs?page=${page}&limit=${limit}`),
  getById: (id: string) => api.get<Livreur>(`/livreurs/${id}`),
  create: (data: LivreurCreatePayload) => api.post<Livreur>('/livreurs', data),
  update: (id: string, data: Partial<LivreurCreatePayload>) => api.put<Livreur>(`/livreurs/${id}`, data),
  delete: (id: string) => api.delete(`/livreurs/${id}`),
};

export const paymentMethodsApi = {
  getAll: () => api.get<PaymentMethod[]>('/payment-methods'),
  getById: (id: string) => api.get<PaymentMethod>(`/payment-methods/${id}`),
  create: (data: Omit<PaymentMethod, '_id' | 'createdAt' | 'updatedAt'>) => api.post<PaymentMethod>('/payment-methods', data),
  update: (id: string, data: Partial<PaymentMethod>) => api.put<PaymentMethod>(`/payment-methods/${id}`, data),
  delete: (id: string) => api.delete(`/payment-methods/${id}`),
};
