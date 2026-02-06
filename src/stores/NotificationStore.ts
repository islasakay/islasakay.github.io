import { makeAutoObservable, runInAction } from 'mobx';
import { notificationAPI } from '@/services';
import type { Notification } from '@/types';

export class NotificationStore {
  notifications: Notification[] = [];
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get unreadNotifications(): Notification[] {
    return this.notifications.filter(n => !n.isRead);
  }

  get unreadCount(): number {
    return this.unreadNotifications.length;
  }

  get weatherAlerts(): Notification[] {
    return this.notifications.filter(n => n.type === 'weather');
  }

  get coastGuardNotifications(): Notification[] {
    return this.notifications.filter(n => n.type === 'coast_guard');
  }

  get systemUpdates(): Notification[] {
    return this.notifications.filter(n => n.type === 'system');
  }

  get criticalNotifications(): Notification[] {
    return this.notifications.filter(n => n.priority === 'critical');
  }

  async fetchNotifications(type?: string): Promise<void> {
    this.isLoading = true;
    this.error = null;

    try {
      const notifications = await notificationAPI.getNotifications(type);
      
      runInAction(() => {
        this.notifications = notifications;
        this.isLoading = false;
      });
    } catch (error: any) {
      runInAction(() => {
        this.error = error.message || 'Failed to fetch notifications';
        this.isLoading = false;
      });
    }
  }

  async markAsRead(id: string): Promise<void> {
    try {
      await notificationAPI.markAsRead(id);
      
      runInAction(() => {
        const notification = this.notifications.find(n => n.id === id);
        if (notification) {
          notification.isRead = true;
        }
      });
    } catch (error: any) {
      this.error = error.message || 'Failed to mark notification as read';
    }
  }

  async markAllAsRead(): Promise<void> {
    try {
      await notificationAPI.markAllAsRead();
      
      runInAction(() => {
        this.notifications.forEach(n => {
          n.isRead = true;
        });
      });
    } catch (error: any) {
      this.error = error.message || 'Failed to mark all notifications as read';
    }
  }

  async deleteNotification(id: string): Promise<void> {
    try {
      await notificationAPI.deleteNotification(id);
      
      runInAction(() => {
        this.notifications = this.notifications.filter(n => n.id !== id);
      });
    } catch (error: any) {
      this.error = error.message || 'Failed to delete notification';
    }
  }

  filterByType(type: string): Notification[] {
    return this.notifications.filter(n => n.type === type);
  }

  filterByPriority(priority: string): Notification[] {
    return this.notifications.filter(n => n.priority === priority);
  }

  getRecentNotifications(count: number = 5): Notification[] {
    return [...this.notifications]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, count);
  }
}
