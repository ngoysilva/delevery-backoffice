/**
 * Types et interfaces pour les modèles de données de l'application
 */

// ==================== USER & AUTH ====================
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  plan: string;
  billing: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

export interface RoleCard {
  title: string;
  totalUsers: number;
  avatars: string[];
  color: string;
}

// ==================== COUNTRIES ====================
export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  isActive: boolean;
  coverage: string;
  coverageImage?: string;
}

// ==================== PACKAGES (FORFAITS) ====================
export type SimType = 'eSIM' | 'Physical' | 'Both';

export interface Package {
  id: string;
  name: string;
  data: string;
  validityDays: number;
  maxSpeed: string;
  benefits: string[];
  basePrice: number;
  tax: number;
  total: number;
  isMostPopular: boolean;
  countryId: string;
  simTypes: SimType[];
}

// ==================== FINANCIAL ====================
export interface ExchangeRate {
  id: string;
  from: string;
  to: string;
  rate: number;
  lastUpdated: string;
}

export interface Tax {
  id: string;
  country: string;
  name: string;
  rate: number;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  paymentName: string;
  icon: string;
  iconBg: string;
  method: string;
  category: string;
  status: 'Successful' | 'Pending' | 'Failed';
  isSelected?: boolean;
}

// ==================== DASHBOARD ====================
export interface StatCard {
  id: string;
  value: string | number;
  label: string;
  icon: string;
  iconColor: string;
  iconBg: string;
}

export interface CryptoTicker {
  id: string;
  name: string;
  symbol: string;
  change: number;
  badgeColor: string;
  textColor: string;
}

export interface WeatherData {
  location: string;
  time: string;
  temperature: number;
  condition: string;
  icon: string;
}

// ==================== SUPPORT ====================
export interface Ticket {
  id: string;
  subject: string;
  user: string;
  email: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  createdAt: string;
  updatedAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface SupportStats {
  totalTickets: number;
  openTickets: number;
  resolvedTickets: number;
  avgResponseTime: number;
}

// ==================== ESIM ====================
export interface ESim {
  id: string;
  iccid: string;
  qrCode: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  packageId: string;
  userId: string;
  activatedAt?: string;
  expiresAt?: string;
}

// ==================== ORDERS ====================
export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  packageId: string;
  amount: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  paymentMethod: string;
  createdAt: string;
}

// ==================== KYC ====================
export interface KYCDocument {
  id: string;
  userId: string;
  documentType: 'ID' | 'Passport' | 'DriverLicense';
  documentNumber: string;
  frontImage: string;
  backImage?: string;
  status: 'Pending' | 'Verified' | 'Rejected';
  submittedAt: string;
  verifiedAt?: string;
  rejectionReason?: string;
}

// ==================== FOODDASH - CATEGORIES ====================
export type CategoryStatus = 'active' | 'inactive' | 'suspended';

export interface FoodCategory {
  _id: string;
  nom: string;
  image: string;
  status: CategoryStatus;
  foodCount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryStats {
  total: number;
  active: number;
  inactive: number;
  suspended: number;
  totalFoods: number;
}

// ==================== FOODDASH - FOOD ITEMS ====================
export interface FoodItem {
  _id: string;
  nom: string;
  description: string;
  images: string[];
  prix: number;
  ancienPrix: number | null;
  discount: string | null;
  note: number;
  categoryId: string;
  restaurantId: string;
  restaurantName: string;
  distance: string;
  deliveryTime: string;
  sizes: string[];
  isAvailable: boolean;
  type: 'recommended' | 'popular' | 'both';
  createdAt?: string;
  updatedAt?: string;
}

// ==================== FOODDASH - CART ====================
export interface CartItem {
  _id: string;
  userId: string;
  foodId: string;
  nom: string;
  image: string;
  prix: number;
  size: string;
  quantity: number;
  createdAt?: string;
  updatedAt?: string;
}

// ==================== FOODDASH - ORDERS ====================
export interface FoodOrderItem {
  foodId: string;
  nom: string;
  image: string;
  prix: number;
  size: string;
  quantity: number;
}

export interface DeliveryAddress {
  latitude: number;
  longitude: number;
  address: string;
}

export interface FoodOrder {
  _id: string;
  userId: string;
  items: FoodOrderItem[];
  total: number;
  paymentMethod: string;
  phoneNumber: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'en_route' | 'delivered';
  deliveryAddress: DeliveryAddress;
  restaurantLocation?: { latitude: number; longitude: number } | null;
  deliveryPersonId?: string | { _id: string; name: string; phone: string; avatar?: string } | null;
  confirmedAt: string | null;
  deliveredAt: string | null;
  qrCode: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// ==================== FOODDASH - PROMOS ====================
export interface Promo {
  _id: string;
  badge: string;
  title: string;
  subtitle: string;
  note: string | null;
  colors: string[];
  image: string | null;
  isActive: boolean;
  startDate: string;
  endDate: string;
  createdAt?: string;
  updatedAt?: string;
}

// ==================== FOODDASH - LIVREURS ====================
export type VehicleType = 'moto' | 'velo' | 'voiture';

export interface Livreur {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  avatar: string | null;
  role: 'delivery';
  address?: string | null;
  vehicleType?: VehicleType | null;
  cin?: string | null;
  notes?: string | null;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// ==================== FOODDASH - PAYMENT METHODS ====================
export interface PaymentMethod {
  _id: string;
  name: string;
  logo: string;
  type: string;
  country: string;
  countryCode: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
