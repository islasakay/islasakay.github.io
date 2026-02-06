import { makeAutoObservable, runInAction } from 'mobx';
import { authAPI } from '@/services';
import type { User, LoginCredentials } from '@/types';

export class AuthStore {
  user: User | null = null;
  token: string | null = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const savedUser = localStorage.getItem('user');
      const savedToken = localStorage.getItem('auth_token');
      
      if (savedUser && savedToken) {
        this.user = JSON.parse(savedUser);
        this.token = savedToken;
      }
    } catch (error) {
      console.error('Failed to load auth data:', error);
      this.clearAuth();
    }
  }

  get isAuthenticated(): boolean {
    return !!this.user && !!this.token;
  }

  get isSuperAdmin(): boolean {
    return this.user?.role === 'super_admin';
  }

  get isAdmin(): boolean {
    return this.user?.role === 'admin' || this.user?.role === 'super_admin';
  }

  async login(credentials: LoginCredentials): Promise<{ success: boolean; message: string }> {
    this.isLoading = true;
    this.error = null;

    try {
      const response = await authAPI.login(credentials);
      
      runInAction(() => {
        this.user = response.user;
        this.token = response.token;
        this.isLoading = false;
      });

      localStorage.setItem('user', JSON.stringify(response.user));
      localStorage.setItem('auth_token', response.token);

      return { success: true, message: 'Login successful' };
    } catch (error: any) {
      runInAction(() => {
        this.error = error.response?.data?.message || 'Login failed';
        this.isLoading = false;
      });
      return { success: false, message: this.error || 'Login failed' };
    }
  }

  async logout(): Promise<void> {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      runInAction(() => {
        this.clearAuth();
      });
    }
  }

  clearAuth() {
    this.user = null;
    this.token = null;
    this.error = null;
    localStorage.removeItem('user');
    localStorage.removeItem('auth_token');
  }

  updateUser(updates: Partial<User>) {
    if (this.user) {
      this.user = { ...this.user, ...updates };
      localStorage.setItem('user', JSON.stringify(this.user));
    }
  }

  setError(error: string | null) {
    this.error = error;
  }
}
