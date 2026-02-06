import { 
  LayoutDashboard, 
  Settings,
  UserCog,
  Users,
  Ship,
  Anchor,
  Package,
  MapPin,
  DollarSign,
  FileText,
  CheckCircle,
  Bell,
  Calendar,
  Mail,
  Info,
  TrendingUp,
  Shield,
  Cloud,
  AlertTriangle
} from 'lucide-react';

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  visible: boolean;
  children?: NavItem[];
  category?: string; // Category for grouping children
  isCategory?: boolean; // Mark as category header
}

export const createNavigation = (userRole: string | undefined) => {
  const isSuperAdmin = userRole === 'super_admin';
  const isAdmin = userRole === 'admin' || isSuperAdmin;

  const navItems: NavItem[] = [
    // Dashboard
    {
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
      path: '/dashboard',
      visible: true,
    },

    // User Management
    {
      label: 'User Management',
      icon: <Users className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        {
          label: 'Boat Operator',
          icon: <UserCog className="h-4 w-4" />,
          path: '/users/operators',
          visible: isAdmin,
        },
        {
          label: 'Admin',
          icon: <Shield className="h-4 w-4" />,
          path: '/admin-management',
          visible: isSuperAdmin,
        },
      ],
    },

    // Location & Boat Management
    {
      label: 'Boats & Vessels',
      icon: <Ship className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        // Boat Registration Category
        {
          label: 'BOAT REGISTRATION',
          icon: <CheckCircle className="h-4 w-4" />,
          visible: isAdmin,
          isCategory: true,
        },
        {
          label: 'Registered Boats',
          icon: <CheckCircle className="h-4 w-4" />,
          path: '/boats/registered',
          visible: isAdmin,
          category: 'BOAT REGISTRATION',
        },
        {
          label: 'Non-Registered',
          icon: <AlertTriangle className="h-4 w-4" />,
          path: '/boats/non-registered',
          visible: isAdmin,
          category: 'BOAT REGISTRATION',
        },
        {
          label: 'Coding Boats',
          icon: <Calendar className="h-4 w-4" />,
          path: '/boats/coding',
          visible: isAdmin,
          category: 'BOAT REGISTRATION',
        },
        
        // Vessel Sections Category
        {
          label: 'VESSEL SECTIONS',
          icon: <Ship className="h-4 w-4" />,
          visible: isAdmin,
          isCategory: true,
        },
        {
          label: 'Banca Section',
          icon: <Ship className="h-4 w-4" />,
          path: '/vessels/banca',
          visible: isAdmin,
          category: 'VESSEL SECTIONS',
        },
        {
          label: 'Cargo Section',
          icon: <Package className="h-4 w-4" />,
          path: '/vessels/cargo',
          visible: isAdmin,
          category: 'VESSEL SECTIONS',
        },
        {
          label: 'Cluster Section',
          icon: <Anchor className="h-4 w-4" />,
          path: '/vessels/cluster',
          visible: isAdmin,
          category: 'VESSEL SECTIONS',
        },
        
        // Location & Pricing Category
        {
          label: 'LOCATION & PRICING',
          icon: <MapPin className="h-4 w-4" />,
          visible: isAdmin,
          isCategory: true,
        },
        {
          label: 'Barangay',
          icon: <MapPin className="h-4 w-4" />,
          path: '/location/barangay',
          visible: isAdmin,
          category: 'LOCATION & PRICING',
        },
        {
          label: 'Fare Management',
          icon: <DollarSign className="h-4 w-4" />,
          path: '/location/fare',
          visible: isAdmin,
          category: 'LOCATION & PRICING',
        },
      ],
    },

    // Booking Management
    {
      label: 'Bookings',
      icon: <FileText className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        {
          label: 'Person',
          icon: <Users className="h-4 w-4" />,
          path: '/bookings/person',
          visible: isAdmin,
        },
        {
          label: 'Cargo',
          icon: <Package className="h-4 w-4" />,
          path: '/bookings/cargo',
          visible: isAdmin,
        },
      ],
    },

    // Report Management
    {
      label: 'Reports',
      icon: <FileText className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        {
          label: 'Admin',
          icon: <Shield className="h-4 w-4" />,
          path: '/reports/admin',
          visible: isAdmin,
        },
        {
          label: 'Banca',
          icon: <Ship className="h-4 w-4" />,
          path: '/reports/banca',
          visible: isAdmin,
        },
        {
          label: 'Revenue',
          icon: <TrendingUp className="h-4 w-4" />,
          path: '/reports/revenue',
          visible: isAdmin,
        },
        {
          label: 'Notifications',
          icon: <Bell className="h-4 w-4" />,
          path: '/reports/analytics',
          visible: isAdmin,
        },
      ],
    },

    // Verification
    {
      label: 'Verification',
      icon: <CheckCircle className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        {
          label: 'Payment Verification',
          icon: <DollarSign className="h-4 w-4" />,
          path: '/payment-verification',
          visible: isAdmin,
        },
      ],
    },

    // Notification & Alerts
    {
      label: 'Notifications',
      icon: <Bell className="h-5 w-5" />,
      visible: isAdmin,
      children: [
        {
          label: 'Philippine Coast Guard Binangonan',
          icon: <Shield className="h-4 w-4" />,
          path: '/notifications/coast-guard',
          visible: isAdmin,
        },
        {
          label: 'Weather Alerts',
          icon: <Cloud className="h-4 w-4" />,
          path: '/notifications/weather',
          visible: isAdmin,
        },
        {
          label: 'System Updates',
          icon: <Bell className="h-4 w-4" />,
          path: '/notifications/system',
          visible: isAdmin,
        },
      ],
    },

    // Settings
    {
      label: 'Settings',
      icon: <Settings className="h-5 w-5" />,
      visible: true,
      children: [
        {
          label: 'Account',
          icon: <UserCog className="h-4 w-4" />,
          path: '/settings/account',
          visible: true,
        },
        {
          label: 'Schedules',
          icon: <Calendar className="h-4 w-4" />,
          path: '/settings/schedules',
          visible: isAdmin,
        },
        {
          label: 'Contact',
          icon: <Mail className="h-4 w-4" />,
          path: '/settings/contact',
          visible: true,
        },
        {
          label: 'About',
          icon: <Info className="h-4 w-4" />,
          path: '/settings/about',
          visible: true,
        },
      ],
    },
  ];

  return navItems;
};
