export const APP_CONFIG = {
  NAME: 'Isla Sakay',
  VERSION: '1.0.0',
  DESCRIPTION: 'Boat Management System',
} as const;

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
  USE_MOCK_DATA: import.meta.env.VITE_ENABLE_MOCK_DATA === 'true',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  BOOKINGS: {
    PERSON: '/bookings/person',
    CARGO: '/bookings/cargo',
  },
  USERS: {
    ADMINS: '/users/admins',
    OPERATORS: '/users/operators',
  },
  BOATS: {
    REGISTERED: '/boats/registered',
    NON_REGISTERED: '/boats/non-registered',
    CODING: '/boats/coding',
  },
  SETTINGS: '/settings',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  THEME: 'theme',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const;

export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  API: 'yyyy-MM-dd',
  DATETIME: 'MMM dd, yyyy HH:mm',
} as const;
