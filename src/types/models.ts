export type UserRole = 'super_admin' | 'admin' | 'operator' | 'user';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  firstName?: string;
  lastName?: string;
  phone?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type BookingType = 'person' | 'cargo';

export interface PersonBooking {
  id: string;
  passengerName: string;
  passengerEmail?: string;
  passengerPhone: string;
  numberOfPassengers: number;
  destination: string;
  origin: string;
  date: string;
  time: string;
  boatId?: string;
  status: BookingStatus;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: string;
  updatedAt?: string;
}

export interface CargoBooking {
  id: string;
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  cargoDescription: string;
  weight: number;
  dimensions?: string;
  destination: string;
  origin: string;
  date: string;
  boatId?: string;
  status: BookingStatus;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: string;
  updatedAt?: string;
}

export type BoatStatus = 'registered' | 'non_registered' | 'coding' | 'maintenance';
export type BoatType = 'banca' | 'cargo' | 'passenger';
export type BoatSection = 'banca' | 'cargo' | 'cluster';

export interface Boat {
  id: string;
  name: string;
  registrationNumber?: string;
  type: BoatType;
  section: BoatSection;
  capacity: number;
  status: BoatStatus;
  operatorId: string;
  operatorName: string;
  barangay?: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface BoatOperator {
  id: string;
  name: string;
  email?: string;
  phone: string;
  licenseNumber?: string;
  boats: string[]; 
  status: UserStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface Barangay {
  id: string;
  name: string;
  municipality: string;
  province: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Route {
  id: string;
  origin: string;
  destination: string;
  distance?: number;
  estimatedDuration?: number;
  baseFare: number;
}

export interface FareRate {
  id: string;
  routeId: string;
  boatType: BoatType;
  baseFare: number;
  perPersonFare: number;
  perKgFare?: number;
  effectiveDate: string;
  createdAt: string;
}

export type NotificationType = 'weather' | 'coast_guard' | 'system' | 'booking' | 'payment';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  isRead: boolean;
  userId?: string;
  createdAt: string;
  expiresAt?: string;
}

export interface WeatherAlert extends Notification {
  type: 'weather';
  weatherCondition: string;
  affectedAreas: string[];
  windSpeed?: number;
  waveHeight?: number;
}

export interface CoastGuardNotification extends Notification {
  type: 'coast_guard';
  advisoryType: 'warning' | 'info' | 'restriction';
  affectedRoutes?: string[];
}

export interface RevenueReport {
  date: string;
  totalRevenue: number;
  personBookings: number;
  cargoBookings: number;
  personRevenue: number;
  cargoRevenue: number;
}

export interface BoatReport {
  boatId: string;
  boatName: string;
  totalTrips: number;
  totalRevenue: number;
  totalPassengers: number;
  averageUtilization: number;
}

export type PaymentMethod = 'cash' | 'gcash' | 'paymaya' | 'bank_transfer';
export type PaymentStatus = 'pending' | 'verified' | 'rejected';

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  referenceNumber?: string;
  proofImageUrl?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

// Form Types
export interface CreateBookingForm {
  passengerName?: string;
  numberOfPassengers?: number;
  senderName?: string;
  receiverName?: string;
  cargoDescription?: string;
  weight?: number;
  phone: string;
  destination: string;
  origin: string;
  date: string;
  time?: string;
}

export interface CreateBoatForm {
  name: string;
  registrationNumber?: string;
  type: BoatType;
  section: BoatSection;
  capacity: number;
  operatorId: string;
  barangay?: string;
}

export interface CreateUserForm {
  username: string;
  email: string;
  password: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  phone?: string;
}
