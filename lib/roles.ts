// Role-based Access Control (RBAC) System
// Phase A: 6 Essential Roles

export interface Permission {
  resource: string;
  actions: string[];
}

export interface Role {
  id: string;
  name: string;
  displayName: string;
  description: string;
  permissions: Permission[];
  color: string;
  icon: string;
}

// Define all available permissions
export const PERMISSIONS = {
  // User Management
  USERS: {
    resource: 'users',
    actions: ['create', 'read', 'update', 'delete', 'manage_roles']
  },
  
  // Content Management
  CONTENT: {
    resource: 'content',
    actions: ['create', 'read', 'update', 'delete', 'publish']
  },
  
  // SEO Management
  SEO: {
    resource: 'seo',
    actions: ['read', 'update', 'manage_meta', 'manage_sitemap']
  },
  
  // Media Management
  MEDIA: {
    resource: 'media',
    actions: ['upload', 'read', 'update', 'delete', 'organize']
  },
  
  // Theme Management (Developer Only)
  THEME: {
    resource: 'theme',
    actions: ['read', 'update', 'customize', 'create_pages']
  },
  
  // Analytics & Monitoring
  ANALYTICS: {
    resource: 'analytics',
    actions: ['read', 'view_reports', 'export_data']
  },
  
  // Activity Monitoring
  ACTIVITY: {
    resource: 'activity',
    actions: ['read', 'monitor', 'view_logs']
  },
  
  // Admin Functions
  ADMIN: {
    resource: 'admin',
    actions: ['dashboard', 'system_settings', 'backup']
  }
} as const;

// Define the 6 core roles for Phase A
export const ROLES: Record<string, Role> = {
  SUPER_ADMIN: {
    id: 'super_admin',
    name: 'super_admin',
    displayName: 'Super Admin',
    description: 'Full system control (except theme/page creation)',
    color: 'red',
    icon: 'Crown',
    permissions: [
      PERMISSIONS.USERS,
      PERMISSIONS.CONTENT,
      PERMISSIONS.SEO,
      PERMISSIONS.MEDIA,
      PERMISSIONS.ANALYTICS,
      PERMISSIONS.ACTIVITY,
      PERMISSIONS.ADMIN
      // Note: No THEME permissions - Developer exclusive
    ]
  },
  
  ADMIN: {
    id: 'admin',
    name: 'admin',
    displayName: 'Admin',
    description: 'Operations management and user administration',
    color: 'blue',
    icon: 'Shield',
    permissions: [
      PERMISSIONS.USERS,
      PERMISSIONS.CONTENT,
      PERMISSIONS.MEDIA,
      PERMISSIONS.ANALYTICS,
      PERMISSIONS.ACTIVITY,
      PERMISSIONS.ADMIN
    ]
  },
  
  SEO_MANAGER: {
    id: 'seo_manager',
    name: 'seo_manager',
    displayName: 'SEO Manager',
    description: 'Content and SEO optimization specialist',
    color: 'green',
    icon: 'TrendingUp',
    permissions: [
      PERMISSIONS.CONTENT,
      PERMISSIONS.SEO,
      {
        resource: 'media',
        actions: ['read', 'update'] // Limited media access for SEO
      }
    ]
  },
  
  DEVELOPER: {
    id: 'developer',
    name: 'developer',
    displayName: 'Developer',
    description: 'Theme customization and page creation (exclusive)',
    color: 'purple',
    icon: 'Code',
    permissions: [
      PERMISSIONS.THEME, // Exclusive access
      {
        resource: 'content',
        actions: ['read'] // Read-only content access
      },
      {
        resource: 'analytics',
        actions: ['read'] // Basic analytics access
      }
    ]
  },
  
  CONTENT_MANAGER: {
    id: 'content_manager',
    name: 'content_manager',
    displayName: 'Content Manager',
    description: 'Text content editing and management',
    color: 'orange',
    icon: 'FileText',
    permissions: [
      {
        resource: 'content',
        actions: ['create', 'read', 'update'] // No delete or publish
      }
    ]
  },
  
  MEDIA_MANAGER: {
    id: 'media_manager',
    name: 'media_manager',
    displayName: 'Media Manager',
    description: 'Complete media and asset management',
    color: 'pink',
    icon: 'Image',
    permissions: [
      PERMISSIONS.MEDIA,
      {
        resource: 'content',
        actions: ['read', 'update'] // Limited content access for media context
      }
    ]
  }
};

// Helper functions for role checking
export function hasPermission(
  userRole: string, 
  resource: string, 
  action: string
): boolean {
  const role = ROLES[userRole.toUpperCase()];
  if (!role) return false;
  
  const permission = role.permissions.find(p => p.resource === resource);
  if (!permission) return false;
  
  return permission.actions.includes(action);
}

export function getUserRole(roleName: string): Role | null {
  return ROLES[roleName.toUpperCase()] || null;
}

export function getAllRoles(): Role[] {
  return Object.values(ROLES);
}

export function getRolesByPermission(resource: string, action: string): Role[] {
  return Object.values(ROLES).filter(role => 
    hasPermission(role.name, resource, action)
  );
}

// Navigation items based on roles
export function getNavigationForRole(userRole: string) {
  const role = getUserRole(userRole);
  if (!role) return [];
  
  const navigation = [];
  
  // Dashboard - available to all admin roles
  navigation.push({
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    permission: 'admin.dashboard'
  });
  
  // SEO Management
  if (hasPermission(userRole, 'seo', 'read')) {
    navigation.push({
      href: '/admin/seo',
      label: 'SEO Dashboard',
      icon: 'TrendingUp',
      permission: 'seo.read'
    });
  }
  
  // Content Management
  if (hasPermission(userRole, 'content', 'read')) {
    navigation.push({
      href: '/admin/content',
      label: 'Content Manager',
      icon: 'FileText',
      permission: 'content.read'
    });
  }
  
  // Media Management
  if (hasPermission(userRole, 'media', 'read')) {
    navigation.push({
      href: '/admin/media',
      label: 'Media Library',
      icon: 'Image',
      permission: 'media.read'
    });
  }
  
  // Developer Tools
  if (hasPermission(userRole, 'theme', 'read')) {
    navigation.push({
      href: '/admin/developer',
      label: 'Developer Tools',
      icon: 'Code',
      permission: 'theme.read'
    });
  }
  
  // User Management
  if (hasPermission(userRole, 'users', 'read')) {
    navigation.push({
      href: '/admin/users',
      label: 'User Management',
      icon: 'Users',
      permission: 'users.read'
    });
  }
  
  // Existing admin features (for Super Admin and Admin only)
  if (['super_admin', 'admin'].includes(userRole)) {
    navigation.push(
      { href: '/admin/donations', label: 'Donations', icon: 'Heart' },
      { href: '/admin/volunteers', label: 'Volunteers', icon: 'Users' },
      { href: '/admin/body-reports', label: 'Body Reports', icon: 'AlertTriangle' },
      { href: '/admin/contacts', label: 'Contacts', icon: 'Mail' },
      { href: '/admin/feedback', label: 'Feedback', icon: 'Bell' },
      { href: '/admin/scheme-requests', label: 'Scheme Requests', icon: 'FileText' },
      { href: '/admin/board-applications', label: 'Board Applications', icon: 'Users' },
      { href: '/admin/legacy-requests', label: 'Legacy Requests', icon: 'Heart' }
    );
  }
  
  // Activity Monitoring
  if (hasPermission(userRole, 'activity', 'read')) {
    navigation.push({
      href: '/admin/activity',
      label: 'Activity Monitor',
      icon: 'Activity',
      permission: 'activity.read'
    });
  }
  
  return navigation;
}