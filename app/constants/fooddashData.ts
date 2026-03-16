import { FoodCategory, FoodItem, CartItem, FoodOrder, Promo, PaymentMethod } from '@/app/types';

export const CATEGORIES_DATA: FoodCategory[] = [
  { _id: '1', nom: 'Continental', image: 'https://cdn.fooddash.com/categories/continental.jpg', status: 'active', foodCount: 2, createdAt: '2026-02-01T10:00:00Z' },
  { _id: '2', nom: 'Asiatique', image: 'https://cdn.fooddash.com/categories/asian.jpg', status: 'active', foodCount: 1, createdAt: '2026-02-01T10:00:00Z' },
  { _id: '3', nom: 'Fast Food', image: 'https://cdn.fooddash.com/categories/fastfood.jpg', status: 'active', foodCount: 1, createdAt: '2026-02-01T10:00:00Z' },
  { _id: '4', nom: 'Desserts', image: 'https://cdn.fooddash.com/categories/desserts.jpg', status: 'inactive', foodCount: 0, createdAt: '2026-02-01T10:00:00Z' },
  { _id: '5', nom: 'Boissons', image: 'https://cdn.fooddash.com/categories/drinks.jpg', status: 'inactive', foodCount: 0, createdAt: '2026-02-01T10:00:00Z' },
  { _id: '6', nom: 'Africain', image: 'https://cdn.fooddash.com/categories/african.jpg', status: 'suspended', foodCount: 1, createdAt: '2026-02-01T10:00:00Z' },
];

export const FOOD_ITEMS_DATA: FoodItem[] = [
  { _id: '1', nom: 'Salad With Shirataki', description: 'The flavor of salad with shirataki noodles', images: ['https://cdn.fooddash.com/food/salad-1.jpg'], prix: 40500, ancienPrix: 80000, discount: '50% OFF', note: 4.0, categoryId: '1', restaurantId: 'r1', restaurantName: 'Handmade Restaurant', distance: '2 km', deliveryTime: '10 min', sizes: ['Normal', 'Large'], isAvailable: true, type: 'recommended', createdAt: '2026-02-10T10:00:00Z' },
  { _id: '2', nom: 'Sprouts Egg', description: 'Fresh sprouts with perfectly cooked eggs', images: ['https://cdn.fooddash.com/food/sprouts-1.jpg'], prix: 35000, ancienPrix: null, discount: null, note: 4.5, categoryId: '1', restaurantId: 'r2', restaurantName: 'Green Kitchen', distance: '1.5 km', deliveryTime: '15 min', sizes: ['Normal', 'Large'], isAvailable: true, type: 'popular', createdAt: '2026-02-10T10:00:00Z' },
  { _id: '3', nom: 'Sushi Roll Mix', description: 'Assortiment de sushi rolls frais', images: ['https://cdn.fooddash.com/food/sushi-1.jpg'], prix: 55000, ancienPrix: null, discount: null, note: 4.8, categoryId: '2', restaurantId: 'r3', restaurantName: 'Tokyo Express', distance: '3 km', deliveryTime: '20 min', sizes: ['Normal', 'Large'], isAvailable: true, type: 'recommended', createdAt: '2026-02-11T10:00:00Z' },
  { _id: '4', nom: 'Burger Classic', description: 'Un burger juteux avec frites', images: ['https://cdn.fooddash.com/food/burger-1.jpg'], prix: 25000, ancienPrix: 30000, discount: '17% OFF', note: 4.2, categoryId: '3', restaurantId: 'r4', restaurantName: 'Burger House', distance: '1 km', deliveryTime: '12 min', sizes: ['Normal', 'Large', 'XL'], isAvailable: true, type: 'popular', createdAt: '2026-02-12T10:00:00Z' },
  { _id: '5', nom: 'Tiramisu', description: 'Tiramisu italien authentique', images: ['https://cdn.fooddash.com/food/tiramisu-1.jpg'], prix: 18000, ancienPrix: null, discount: null, note: 4.7, categoryId: '4', restaurantId: 'r1', restaurantName: 'Handmade Restaurant', distance: '2 km', deliveryTime: '10 min', sizes: ['Normal'], isAvailable: true, type: 'recommended', createdAt: '2026-02-13T10:00:00Z' },
  { _id: '6', nom: 'Poulet Braisé', description: 'Poulet braisé avec banane plantain', images: ['https://cdn.fooddash.com/food/poulet-1.jpg'], prix: 30000, ancienPrix: null, discount: null, note: 4.6, categoryId: '6', restaurantId: 'r5', restaurantName: 'Chez Mama', distance: '4 km', deliveryTime: '25 min', sizes: ['Normal', 'Large'], isAvailable: false, type: 'both', createdAt: '2026-02-14T10:00:00Z' },
];

export const CART_ITEMS_DATA: CartItem[] = [
  { _id: 'c1', userId: '000000000000000000000001', foodId: '1', nom: 'Salad With Shirataki', image: 'https://cdn.fooddash.com/food/salad-1.jpg', prix: 40500, size: 'Normal', quantity: 2, createdAt: '2026-03-01T10:00:00Z' },
  { _id: 'c2', userId: '000000000000000000000001', foodId: '4', nom: 'Burger Classic', image: 'https://cdn.fooddash.com/food/burger-1.jpg', prix: 25000, size: 'Large', quantity: 1, createdAt: '2026-03-01T11:00:00Z' },
  { _id: 'c3', userId: '000000000000000000000001', foodId: '3', nom: 'Sushi Roll Mix', image: 'https://cdn.fooddash.com/food/sushi-1.jpg', prix: 55000, size: 'Normal', quantity: 3, createdAt: '2026-03-01T12:00:00Z' },
];

export const FOOD_ORDERS_DATA: FoodOrder[] = [
  { _id: 'o1', userId: '000000000000000000000001', items: [{ foodId: '1', nom: 'Salad With Shirataki', image: 'https://cdn.fooddash.com/food/salad-1.jpg', prix: 40500, size: 'Normal', quantity: 2 }, { foodId: '4', nom: 'Burger Classic', image: 'https://cdn.fooddash.com/food/burger-1.jpg', prix: 25000, size: 'Large', quantity: 1 }], total: 106000, paymentMethod: 'M-Pesa', phoneNumber: '0991234567', status: 'delivered', deliveryAddress: { latitude: -4.3217, longitude: 15.3125, address: '123 Avenue de la Paix, Kinshasa' }, restaurantLocation: { latitude: -4.315, longitude: 15.308 }, confirmedAt: '2026-02-28T14:30:00Z', deliveredAt: '2026-02-28T15:00:00Z', qrCode: 'QR-001', createdAt: '2026-02-28T14:00:00Z' },
  { _id: 'o2', userId: '000000000000000000000001', items: [{ foodId: '3', nom: 'Sushi Roll Mix', image: 'https://cdn.fooddash.com/food/sushi-1.jpg', prix: 55000, size: 'Normal', quantity: 1 }], total: 55000, paymentMethod: 'Airtel Money', phoneNumber: '0981234567', status: 'confirmed', deliveryAddress: { latitude: -4.330, longitude: 15.320, address: '45 Boulevard du 30 Juin, Kinshasa' }, restaurantLocation: null, confirmedAt: '2026-03-01T10:00:00Z', deliveredAt: null, qrCode: null, createdAt: '2026-03-01T09:30:00Z' },
  { _id: 'o3', userId: '000000000000000000000001', items: [{ foodId: '2', nom: 'Sprouts Egg', image: 'https://cdn.fooddash.com/food/sprouts-1.jpg', prix: 35000, size: 'Large', quantity: 2 }, { foodId: '5', nom: 'Tiramisu', image: 'https://cdn.fooddash.com/food/tiramisu-1.jpg', prix: 18000, size: 'Normal', quantity: 1 }], total: 88000, paymentMethod: 'Orange Money', phoneNumber: '0891234567', status: 'preparing', deliveryAddress: { latitude: -4.310, longitude: 15.290, address: '78 Rue Kabinda, Kinshasa' }, restaurantLocation: null, confirmedAt: '2026-03-02T12:00:00Z', deliveredAt: null, qrCode: null, createdAt: '2026-03-02T11:30:00Z' },
  { _id: 'o4', userId: '000000000000000000000001', items: [{ foodId: '6', nom: 'Poulet Braisé', image: 'https://cdn.fooddash.com/food/poulet-1.jpg', prix: 30000, size: 'Normal', quantity: 1 }], total: 30000, paymentMethod: 'M-Pesa', phoneNumber: '0991234567', status: 'pending', deliveryAddress: { latitude: -4.340, longitude: 15.310, address: '12 Avenue Kasa-Vubu, Kinshasa' }, restaurantLocation: null, confirmedAt: null, deliveredAt: null, qrCode: null, createdAt: '2026-03-03T08:00:00Z' },
];

export const PROMOS_DATA: Promo[] = [
  { _id: 'p1', badge: 'New User', title: 'First time User', subtitle: 'Enjoy 15% Off', note: '* Order on above $150', colors: ['#E8453C', '#F5A623'], image: 'https://cdn.fooddash.com/promos/new-user.jpg', isActive: true, startDate: '2026-03-01T00:00:00Z', endDate: '2026-03-31T23:59:59Z', createdAt: '2026-02-25T10:00:00Z' },
  { _id: 'p2', badge: 'Weekend', title: 'Weekend Special', subtitle: 'Get 20% Off on All Items', note: '* Valid Saturday & Sunday only', colors: ['#4CAF50', '#8BC34A'], image: null, isActive: true, startDate: '2026-03-01T00:00:00Z', endDate: '2026-06-30T23:59:59Z', createdAt: '2026-02-25T10:00:00Z' },
  { _id: 'p3', badge: 'Flash Sale', title: 'Flash Deal', subtitle: 'Buy 2 Get 1 Free', note: null, colors: ['#9C27B0', '#E040FB'], image: 'https://cdn.fooddash.com/promos/flash-sale.jpg', isActive: false, startDate: '2026-01-01T00:00:00Z', endDate: '2026-02-28T23:59:59Z', createdAt: '2025-12-20T10:00:00Z' },
  { _id: 'p4', badge: 'Loyal', title: 'Loyalty Reward', subtitle: 'Free Delivery on 5+ Orders', note: '* For verified users only', colors: ['#FF5722', '#FF9800'], image: null, isActive: true, startDate: '2026-02-15T00:00:00Z', endDate: '2026-12-31T23:59:59Z', createdAt: '2026-02-10T10:00:00Z' },
];

export const PAYMENT_METHODS_DATA: PaymentMethod[] = [
  { _id: 'pm1', name: 'M-Pesa', logo: '', type: 'mobile_money', country: 'Congo', countryCode: '+243', isActive: true, createdAt: '2026-01-01T10:00:00Z' },
  { _id: 'pm2', name: 'Airtel Money', logo: '', type: 'mobile_money', country: 'Congo', countryCode: '+243', isActive: true, createdAt: '2026-01-01T10:00:00Z' },
  { _id: 'pm3', name: 'Orange Money', logo: '', type: 'mobile_money', country: 'Congo', countryCode: '+243', isActive: true, createdAt: '2026-01-01T10:00:00Z' },
  { _id: 'pm4', name: 'Visa', logo: '', type: 'card', country: '', countryCode: '', isActive: false, createdAt: '2026-01-01T10:00:00Z' },
  { _id: 'pm5', name: 'Cash', logo: '', type: 'cash', country: '', countryCode: '', isActive: true, createdAt: '2026-01-01T10:00:00Z' },
];
