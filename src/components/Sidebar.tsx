import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from './ui/button';
import { LogOut, ChevronDown, ChevronRight, Menu, X, UserCircle, Search, Clock, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createNavigation, type NavItem } from '@/config/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Input } from './ui/input';
import '@/styles/components/Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentPages, setRecentPages] = useState<string[]>([]);

  const navItems = createNavigation(user?.role);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/' && location.pathname !== '/login') {
      setRecentPages(prev => {
        const updated = [location.pathname, ...prev.filter(p => p !== location.pathname)];
        return updated.slice(0, 5);
      });
    }
    setIsMobileOpen(false);
  }, [location.pathname]);

  // Filter navigation items by search query
  const filteredNavItems = navItems.map(item => {
    if (!searchQuery) return item;
    
    const matchesSearch = (text: string) => 
      text.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (item.children) {
      const filteredChildren = item.children.filter(child => 
        matchesSearch(child.label)
      );
      
      if (filteredChildren.length > 0 || matchesSearch(item.label)) {
        return { ...item, children: filteredChildren };
      }
      return null;
    }
    
    return matchesSearch(item.label) ? item : null;
  }).filter(Boolean) as NavItem[];

  // Get label for recent page path
  const getPageLabel = (path: string): string => {
    for (const item of navItems) {
      if (item.path === path) return item.label;
      if (item.children) {
        const child = item.children.find(c => c.path === path);
        if (child) return child.label;
      }
    }
    return path.split('/').pop()?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || path;
  };

  const toggleExpand = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const isExpanded = (label: string) => expandedItems.includes(label);

  const isActivePath = (path: string) => location.pathname === path;
  const isActiveParent = (children?: NavItem[]) =>
    children?.some(child => child.path && isActivePath(child.path));

  const renderNavItem = (item: NavItem, isChild = false) => {
    if (!item.visible) return null;

    // Category header (non-clickable separator)
    if (item.isCategory) {
      return (
        <div key={item.label} className={cn(
          "px-3 py-2 mt-3 first:mt-0",
          isChild && "ml-0"
        )}>
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {item.label}
          </div>
        </div>
      );
    }

    const hasChildren = item.children && item.children.length > 0;
    const expanded = isExpanded(item.label);
    const isActive = item.path ? isActivePath(item.path) : isActiveParent(item.children);

    if (hasChildren) {
      return (
        <div key={item.label} className="space-y-1">
          <button
            onClick={() => toggleExpand(item.label)}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200",
              isActive
                ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white",
              isCollapsed && "justify-center"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <div className="flex items-center space-x-3">
              {item.icon}
              {!isCollapsed && <span className="font-medium text-sm">{item.label}</span>}
            </div>
            {!isCollapsed && (expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            ))}
          </button>

          {expanded && !isCollapsed && (
            <div className="ml-4 pl-4 border-l border-gray-700 space-y-1 submenu-enter">
              {item.children?.map(child => renderNavItem(child, true))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.label}
        to={item.path || '#'}
        className={cn(
          "flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 nav-item-enter",
          isChild ? "text-sm ml-0" : "",
          isActive
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
            : "text-gray-300 hover:bg-gray-700 hover:text-white",
          isCollapsed && "justify-center"
        )}
        title={isCollapsed ? item.label : undefined}
      >
        {item.icon}
        {!isCollapsed && <span className={cn("font-medium", isChild ? "text-sm" : "")}>{item.label}</span>}
      </Link>
    );
  };

  return (
    <>
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-lg border"
        title="Toggle menu"
      >
        {isMobileOpen ? <X className="h-6 w-6 text-gray-900" /> : <Menu className="h-6 w-6 text-gray-900" />}
      </button>

      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div className={cn(
        "flex flex-col h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300",
        isCollapsed ? "w-20" : "w-64",
        "fixed lg:relative z-40",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Header Section with Logo */}
        <div className="p-6 border-b border-gray-700 relative">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block absolute -right-3 top-6 bg-gray-700 hover:bg-gray-600 rounded-full p-1.5 transition-colors z-10"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </button>
          
          {/* Logo and App Name */}
          <div className={cn("flex items-center space-x-3", isCollapsed && "justify-center")}>
            <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-xl">IS</span>
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="font-bold text-lg">Isla Sakay</h1>
                <p className="text-xs text-gray-400">Admin Portal</p>
              </div>
            )}
          </div>
        </div>

        {/* Search Bar */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* Recent Pages */}
        {!isCollapsed && recentPages.length > 0 && !searchQuery && (
          <div className="px-4 pt-4 pb-2">
            <div className="text-xs text-gray-400 mb-2 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Recent Pages
            </div>
            <div className="space-y-1">
              {recentPages.slice(0, 3).map(path => (
                <Link
                  key={path}
                  to={path}
                  className="block px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg transition-colors truncate"
                >
                  {getPageLabel(path)}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-scroll sidebar-nav" style={{ scrollbarGutter: 'stable' }}>
          {filteredNavItems.length > 0 ? (
            filteredNavItems.map(item => renderNavItem(item))
          ) : (
            !isCollapsed && (
              <div className="text-center text-gray-400 text-sm py-4">
                No results found
              </div>
            )
          )}
        </nav>

        {/* User Profile & Logout */}
        <div className="border-t border-gray-700">
          {/* User Dropdown */}
          {!isCollapsed && (
            <div className="p-4 border-b border-gray-700">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-full flex items-center space-x-3 hover:bg-gray-700 p-2 rounded-lg transition-colors">
                    <UserCircle className="h-10 w-10 flex-shrink-0" />
                    <div className="flex-1 text-left min-w-0">
                      <p className="font-medium text-sm truncate">{user?.username}</p>
                      <p className="text-xs text-gray-400">
                        {user?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                      </p>
                    </div>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/settings/account" className="cursor-pointer">
                      <UserCircle className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings/account" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          {isCollapsed && (
            <div className="p-4 flex justify-center border-b border-gray-700" title={user?.username}>
              <UserCircle className="h-8 w-8" />
            </div>
          )}

          {/* Logout Button */}
          <div className="p-4">
            <Button
              onClick={logout}
              variant="ghost"
              className={cn(
                "w-full justify-start text-gray-300 hover:text-white hover:bg-red-600/20",
                isCollapsed && "justify-center"
              )}
              title={isCollapsed ? "Logout" : undefined}
            >
              <LogOut className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
              {!isCollapsed && <span>Logout</span>}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;