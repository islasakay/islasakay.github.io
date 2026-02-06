import axios, { type AxiosInstance, type AxiosError } from 'axios';
import { API_CONFIG, STORAGE_KEYS } from '@/config/constants';
import type { 
  User, 
  LoginCredentials, 
  AuthResponse,
  PersonBooking,
  CargoBooking,
  Boat,
  BoatOperator,
  Notification,
  Payment,
  CreateBookingForm,
  CreateBoatForm,
  CreateUserForm,
  RevenueReport,
  BoatReport,
  FareRate,
  Route,
  Barangay
} from '@/types/models';

const { BASE_URL: API_BASE_URL, TIMEOUT: API_TIMEOUT, USE_MOCK_DATA } = API_CONFIG;

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

async function handleApiCall<T>(
  apiCall: () => Promise<any>,
  mockData?: T
): Promise<T> {
  if (USE_MOCK_DATA && mockData !== undefined) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockData;
  }
  
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return handleApiCall(
      () => apiClient.post('/auth/login', credentials),
      {
        user: {
          id: '1',
          username: credentials.username,
          email: 'admin@islasakay.com',
          role: 'super_admin',
          status: 'active',
          firstName: 'Admin',
          lastName: 'User',
          createdAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-12345',
      }
    );
  },

  logout: async (): Promise<void> => {
    return handleApiCall(
      () => apiClient.post('/auth/logout'),
      undefined
    );
  },

  refreshToken: async (): Promise<AuthResponse> => {
    return handleApiCall(
      () => apiClient.post('/auth/refresh'),
      {} as AuthResponse
    );
  },

  getCurrentUser: async (): Promise<User> => {
    return handleApiCall(
      () => apiClient.get('/auth/me'),
      {} as User
    );
  },
};

export const userAPI = {
  getUsers: async (role?: string): Promise<User[]> => {
    return handleApiCall(
      () => apiClient.get('/users', { params: { role } }),
      []
    );
  },

  getUserById: async (id: string): Promise<User> => {
    return handleApiCall(
      () => apiClient.get(`/users/${id}`),
      {} as User
    );
  },

  createUser: async (data: CreateUserForm): Promise<User> => {
    return handleApiCall(
      () => apiClient.post('/users', data),
      {} as User
    );
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    return handleApiCall(
      () => apiClient.put(`/users/${id}`, data),
      {} as User
    );
  },

  deleteUser: async (id: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.delete(`/users/${id}`),
      undefined
    );
  },

  getBoatOperators: async (): Promise<BoatOperator[]> => {
    return handleApiCall(
      () => apiClient.get('/users/operators'),
      []
    );
  },
};

export const bookingAPI = {
  getPersonBookings: async (filters?: Record<string, any>): Promise<PersonBooking[]> => {
    return handleApiCall(
      () => apiClient.get('/bookings/person', { params: filters }),
      [
        {
          id: '1',
          passengerName: 'Juan Dela Cruz',
          passengerPhone: '+63 912 345 6789',
          numberOfPassengers: 2,
          destination: 'Talim Island',
          origin: 'Binangonan Port',
          date: '2026-02-05',
          time: '09:00',
          status: 'confirmed',
          totalAmount: 500,
          paymentStatus: 'paid',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          passengerName: 'Maria Santos',
          passengerPhone: '+63 923 456 7890',
          numberOfPassengers: 4,
          destination: 'Binangonan Port',
          origin: 'Talim Island',
          date: '2026-02-06',
          time: '14:00',
          status: 'pending',
          totalAmount: 1000,
          paymentStatus: 'pending',
          createdAt: new Date().toISOString(),
        },
      ]
    );
  },

  getCargoBookings: async (filters?: Record<string, any>): Promise<CargoBooking[]> => {
    return handleApiCall(
      () => apiClient.get('/bookings/cargo', { params: filters }),
      []
    );
  },

  createPersonBooking: async (data: CreateBookingForm): Promise<PersonBooking> => {
    return handleApiCall(
      () => apiClient.post('/bookings/person', data),
      {} as PersonBooking
    );
  },

  createCargoBooking: async (data: CreateBookingForm): Promise<CargoBooking> => {
    return handleApiCall(
      () => apiClient.post('/bookings/cargo', data),
      {} as CargoBooking
    );
  },

  updateBookingStatus: async (id: string, status: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.patch(`/bookings/${id}/status`, { status }),
      undefined
    );
  },

  cancelBooking: async (id: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.post(`/bookings/${id}/cancel`),
      undefined
    );
  },
};

export const boatAPI = {
  getBoats: async (filters?: Record<string, any>): Promise<Boat[]> => {
    return handleApiCall(
      () => apiClient.get('/boats', { params: filters }),
      []
    );
  },

  getBoatById: async (id: string): Promise<Boat> => {
    return handleApiCall(
      () => apiClient.get(`/boats/${id}`),
      {} as Boat
    );
  },

  createBoat: async (data: CreateBoatForm): Promise<Boat> => {
    return handleApiCall(
      () => apiClient.post('/boats', data),
      {} as Boat
    );
  },

  updateBoat: async (id: string, data: Partial<Boat>): Promise<Boat> => {
    return handleApiCall(
      () => apiClient.put(`/boats/${id}`, data),
      {} as Boat
    );
  },

  deleteBoat: async (id: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.delete(`/boats/${id}`),
      undefined
    );
  },

  updateBoatStatus: async (id: string, status: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.patch(`/boats/${id}/status`, { status }),
      undefined
    );
  },
};

export const notificationAPI = {
  getNotifications: async (type?: string): Promise<Notification[]> => {
    return handleApiCall(
      () => apiClient.get('/notifications', { params: { type } }),
      []
    );
  },

  markAsRead: async (id: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.patch(`/notifications/${id}/read`),
      undefined
    );
  },

  markAllAsRead: async (): Promise<void> => {
    return handleApiCall(
      () => apiClient.post('/notifications/read-all'),
      undefined
    );
  },

  deleteNotification: async (id: string): Promise<void> => {
    return handleApiCall(
      () => apiClient.delete(`/notifications/${id}`),
      undefined
    );
  },
};

export const paymentAPI = {
  getPayments: async (filters?: Record<string, any>): Promise<Payment[]> => {
    return handleApiCall(
      () => apiClient.get('/payments', { params: filters }),
      []
    );
  },

  verifyPayment: async (id: string, approved: boolean): Promise<void> => {
    return handleApiCall(
      () => apiClient.post(`/payments/${id}/verify`, { approved }),
      undefined
    );
  },

  uploadProof: async (bookingId: string, file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    return handleApiCall(
      () => apiClient.post(`/payments/${bookingId}/proof`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
      'mock-image-url.jpg'
    );
  },
};

export const reportAPI = {
  getRevenueReport: async (startDate: string, endDate: string): Promise<RevenueReport[]> => {
    return handleApiCall(
      () => apiClient.get('/reports/revenue', { params: { startDate, endDate } }),
      []
    );
  },

  getBoatReports: async (startDate: string, endDate: string): Promise<BoatReport[]> => {
    return handleApiCall(
      () => apiClient.get('/reports/boats', { params: { startDate, endDate } }),
      []
    );
  },

  exportReport: async (type: string, format: 'pdf' | 'csv'): Promise<Blob> => {
    return handleApiCall(
      () => apiClient.get(`/reports/${type}/export`, {
        params: { format },
        responseType: 'blob',
      }),
      new Blob()
    );
  },
};

export const locationAPI = {
  getBarangays: async (): Promise<Barangay[]> => {
    return handleApiCall(
      () => apiClient.get('/locations/barangays'),
      []
    );
  },

  getRoutes: async (): Promise<Route[]> => {
    return handleApiCall(
      () => apiClient.get('/locations/routes'),
      []
    );
  },

  getFareRates: async (): Promise<FareRate[]> => {
    return handleApiCall(
      () => apiClient.get('/locations/fares'),
      []
    );
  },

  updateFareRate: async (id: string, data: Partial<FareRate>): Promise<FareRate> => {
    return handleApiCall(
      () => apiClient.put(`/locations/fares/${id}`, data),
      {} as FareRate
    );
  },
};

export default apiClient;
