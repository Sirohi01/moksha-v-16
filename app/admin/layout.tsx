'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Heart, 
  Users, 
  AlertTriangle, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  Mail,
  FileText,
  TrendingUp,
  Image,
  Code,
  Activity,
  Crown,
  Shield
} from 'lucide-react';
import Link from 'next/link';
import NotificationSystem from '@/components/admin/NotificationSystem';
import { getStoredAuth, canAccessRoute, logActivity } from '@/lib/auth-middleware';
import { getNavigationForRole, getUserRole } from '@/lib/roles';
import type { AuthUser } from '@/lib/auth-middleware';

// Icon mapping for dynamic navigation
const iconMap = {
  LayoutDashboard,
  Heart,
  Users,
  AlertTriangle,
  Mail,
  Bell,
  FileText,
  TrendingUp,
  Image,
  Code,
  Activity,
  Crown,
  Shield
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [admin, setAdmin] = useState<AuthUser | null>(null);
  const [navigation, setNavigation] = useState<any[]>([]);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('adminToken');
    
    if (!token && pathname !== '/admin/login') {
      router.push('/admin/login');
      return;
    }
    
    if (token && pathname !== '/admin/login') {
      const adminData = getStoredAuth();
      if (adminData) {
        setAdmin(adminData);
        
        // Check if user can access current route
        if (!canAccessRoute(pathname, adminData.role)) {
          console.warn(`Access denied to ${pathname} for role ${adminData.role}`);
          router.push('/admin/dashboard');
          return;
        }
        
        // Generate navigation based on role
        const roleNavigation = getNavigationForRole(adminData.role);
        setNavigation(roleNavigation);
        
        // Log page access
        logActivity(adminData, 'page_access', 'admin_panel', { path: pathname });
      } else {
        router.push('/admin/login');
      }
    }
  }, [pathname, router]);

  const handleLogout = async () => {
    if (admin) {
      await logActivity(admin, 'logout', 'admin_panel');
    }
    
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    router.push('/admin/login');
  };

  // Don't show layout on login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Get role info for display
  const roleInfo = admin ? getUserRole(admin.role) : null;

  return (
    <div className="h-screen bg-stone-50 flex overflow-hidden">
      {/* Sidebar - Fixed position with proper height */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-stone-900 to-stone-800 text-white transition-all duration-300 flex flex-col flex-shrink-0 h-full`}>
        {/* Logo - Fixed at top */}
        <div className="p-6 border-b border-stone-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-saffron-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">MS</span>
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="font-bold text-lg leading-tight">Moksha Seva</h1>
                <p className="text-xs text-stone-400">Admin Portal v2.0</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation - Scrollable middle section */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto min-h-0">
          {navigation.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || LayoutDashboard;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-saffron-600 text-white'
                    : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                }`}
              >
                <IconComponent className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User Info & Logout - Fixed at bottom */}
        <div className="p-4 border-t border-stone-700 flex-shrink-0">
          {admin && sidebarOpen && (
            <div className="mb-3 px-4 py-3 bg-stone-700 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${
                  roleInfo?.color === 'red' ? 'bg-red-500' :
                  roleInfo?.color === 'blue' ? 'bg-blue-500' :
                  roleInfo?.color === 'green' ? 'bg-green-500' :
                  roleInfo?.color === 'purple' ? 'bg-purple-500' :
                  roleInfo?.color === 'orange' ? 'bg-orange-500' :
                  roleInfo?.color === 'pink' ? 'bg-pink-500' :
                  'bg-gray-500'
                }`} />
                <p className="text-sm font-semibold text-white">{admin.name}</p>
              </div>
              <p className="text-xs text-stone-400 mb-2">{admin.email}</p>
              <div className="flex items-center justify-between">
                <span className={`inline-block px-2 py-1 text-xs rounded font-medium ${
                  roleInfo?.color === 'red' ? 'bg-red-600 text-white' :
                  roleInfo?.color === 'blue' ? 'bg-blue-600 text-white' :
                  roleInfo?.color === 'green' ? 'bg-green-600 text-white' :
                  roleInfo?.color === 'purple' ? 'bg-purple-600 text-white' :
                  roleInfo?.color === 'orange' ? 'bg-orange-600 text-white' :
                  roleInfo?.color === 'pink' ? 'bg-pink-600 text-white' :
                  'bg-gray-600 text-white'
                }`}>
                  {roleInfo?.displayName || admin.role}
                </span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" title="Online" />
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-all w-full"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area - Fixed height with internal scrolling */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Header - Fixed at top */}
        <header className="bg-white border-b border-stone-200 px-6 py-4 flex-shrink-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              {/* Role Badge in Header */}
              {admin && roleInfo && (
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-stone-100 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    roleInfo.color === 'red' ? 'bg-red-500' :
                    roleInfo.color === 'blue' ? 'bg-blue-500' :
                    roleInfo.color === 'green' ? 'bg-green-500' :
                    roleInfo.color === 'purple' ? 'bg-purple-500' :
                    roleInfo.color === 'orange' ? 'bg-orange-500' :
                    roleInfo.color === 'pink' ? 'bg-pink-500' :
                    'bg-gray-500'
                  }`} />
                  <span className="text-sm font-medium text-stone-700">{roleInfo.displayName}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <NotificationSystem />
            </div>
          </div>
        </header>

        {/* Page Content - Scrollable content area */}
        <main className="flex-1 overflow-y-auto min-h-0">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
