import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, UserRole } from '../lib/auth';
import { STATIC_SUPER_ADMIN, STATIC_ADMIN_PASSWORD } from '../lib/auth';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  createAdminUser: (adminData: Omit<User, 'id' | 'createdAt' | 'role'> & { password: string }) => Promise<{ success: boolean; message: string }>;
  adminUsers: User[];
  deleteAdminUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in on initial load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedAdminUsers = localStorage.getItem('adminUsers');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedAdminUsers) {
      setAdminUsers(JSON.parse(savedAdminUsers));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      if (username === STATIC_SUPER_ADMIN.username && password === STATIC_ADMIN_PASSWORD) {
        setUser(STATIC_SUPER_ADMIN);
        localStorage.setItem('user', JSON.stringify(STATIC_SUPER_ADMIN));
        return { success: true, message: 'Login successful' };
      }

      const adminUser = adminUsers.find(
        admin => admin.username === username && admin.status === 'active'
      );
      
      if (adminUser && password === STATIC_ADMIN_PASSWORD) {
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
        return { success: true, message: 'Login successful' };
      }

      return { success: false, message: 'Invalid credentials' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const createAdminUser = async (
    adminData: Omit<User, 'id' | 'createdAt' | 'role'> & { password: string }
  ): Promise<{ success: boolean; message: string }> => {
    // Only super admin can create admin users
    if (user?.role !== 'super_admin') {
      return { success: false, message: 'Unauthorized' };
    }

    // Check if username or email already exists
    if (adminUsers.some(admin => admin.username === adminData.username)) {
      return { success: false, message: 'Username already exists' };
    }

    if (adminUsers.some(admin => admin.email === adminData.email)) {
      return { success: false, message: 'Email already exists' };
    }

    const newAdmin: User = {
      id: Date.now().toString(),
      username: adminData.username,
      email: adminData.email,
      role: 'admin',
      status: adminData.status,
      createdAt: new Date(),
    };

    const updatedAdmins = [...adminUsers, newAdmin];
    setAdminUsers(updatedAdmins);
    localStorage.setItem('adminUsers', JSON.stringify(updatedAdmins));

    return { success: true, message: 'Admin user created successfully' };
  };

  const deleteAdminUser = (userId: string) => {
    if (user?.role !== 'super_admin') return;
    
    const updatedAdmins = adminUsers.filter(admin => admin.id !== userId);
    setAdminUsers(updatedAdmins);
    localStorage.setItem('adminUsers', JSON.stringify(updatedAdmins));
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,
      isLoading,
      createAdminUser,
      adminUsers,
      deleteAdminUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
};