export type UserRole = 'super_admin' | 'admin';
export type UserStatus = 'active' | 'inactive';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
}

// Static super admin account (for development only)
export const STATIC_SUPER_ADMIN: User = {
  id: '1',
  username: 'superadmin',
  email: 'superadmin@example.com',
  role: 'super_admin',
  status: 'active',
  createdAt: new Date('2024-01-01'),
};

export const STATIC_ADMIN_PASSWORD = 'Admin@123'; // Change this in production