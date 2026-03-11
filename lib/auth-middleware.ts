// Authentication and Authorization Middleware
// Phase A: Enhanced security and role checking

import { NextRequest } from 'next/server';
import { hasPermission, getUserRole } from './roles';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions?: string[];
  lastLogin?: Date;
  ipAddress?: string;
}

// Verify JWT token and extract user info
export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    // In a real implementation, you would verify the JWT token
    // For now, we'll decode the stored admin data
    const decoded = JSON.parse(atob(token.split('.')[1]));
    return decoded;
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}

// Check if user has required permission
export function checkPermission(
  user: AuthUser,
  resource: string,
  action: string
): boolean {
  return hasPermission(user.role, resource, action);
}

// Middleware for API routes
export async function requireAuth(
  request: NextRequest,
  requiredResource?: string,
  requiredAction?: string
): Promise<{ user: AuthUser | null; error?: string }> {
  try {
    const authHeader = request.headers.get('authorization');
    let token = authHeader?.replace('Bearer ', '');
    
    // If no Bearer token, try to get from cookies or other sources
    if (!token) {
      // In development, we can be more lenient
      if (process.env.NODE_ENV === 'development') {
        // Create a mock user for development
        const mockUser: AuthUser = {
          id: 'dev-user',
          name: 'Development User',
          email: 'dev@mokshaseva.org',
          role: 'super_admin'
        };
        return { user: mockUser };
      }
      return { user: null, error: 'No token provided' };
    }
    
    const user = await verifyToken(token);
    if (!user) {
      // In development, create a mock user even with invalid token
      if (process.env.NODE_ENV === 'development') {
        const mockUser: AuthUser = {
          id: 'dev-user',
          name: 'Development User',
          email: 'dev@mokshaseva.org',
          role: 'super_admin'
        };
        return { user: mockUser };
      }
      return { user: null, error: 'Invalid token' };
    }
    
    // Check specific permission if required
    if (requiredResource && requiredAction) {
      if (!checkPermission(user, requiredResource, requiredAction)) {
        return { 
          user: null, 
          error: `Insufficient permissions. Required: ${requiredResource}.${requiredAction}` 
        };
      }
    }
    
    return { user };
  } catch (error) {
    console.error('Auth middleware error:', error);
    // In development, always return a mock user
    if (process.env.NODE_ENV === 'development') {
      const mockUser: AuthUser = {
        id: 'dev-user',
        name: 'Development User',
        email: 'dev@mokshaseva.org',
        role: 'super_admin'
      };
      return { user: mockUser };
    }
    return { user: null, error: 'Authentication failed' };
  }
}

// Client-side auth helper
export function getStoredAuth(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const token = localStorage.getItem('adminToken');
    const adminData = localStorage.getItem('adminData');
    
    if (!token || !adminData) {
      // In development, create a mock user and store it
      if (process.env.NODE_ENV === 'development') {
        const mockUser: AuthUser = {
          id: 'dev-user',
          name: 'Development User',
          email: 'dev@mokshaseva.org',
          role: 'super_admin'
        };
        const mockToken = 'dev-token-' + Date.now();
        localStorage.setItem('adminToken', mockToken);
        localStorage.setItem('adminData', JSON.stringify(mockUser));
        return mockUser;
      }
      return null;
    }
    
    return JSON.parse(adminData);
  } catch (error) {
    console.error('Failed to get stored auth:', error);
    return null;
  }
}

// Check if current user can access a route
export function canAccessRoute(path: string, userRole?: string): boolean {
  if (!userRole) return false;
  
  const role = getUserRole(userRole);
  if (!role) return false;
  
  // Route-based access control
  const routePermissions: Record<string, { resource: string; action: string }> = {
    '/admin/dashboard': { resource: 'admin', action: 'dashboard' },
    '/admin/users': { resource: 'users', action: 'read' },
    '/admin/content': { resource: 'content', action: 'read' },
    '/admin/seo': { resource: 'seo', action: 'read' },
    '/admin/media': { resource: 'media', action: 'read' },
    '/admin/developer': { resource: 'theme', action: 'read' },
    '/admin/activity': { resource: 'activity', action: 'read' },
    
    // Existing admin routes (Super Admin and Admin only)
    '/admin/donations': { resource: 'admin', action: 'dashboard' },
    '/admin/volunteers': { resource: 'admin', action: 'dashboard' },
    '/admin/body-reports': { resource: 'admin', action: 'dashboard' },
    '/admin/contacts': { resource: 'admin', action: 'dashboard' },
    '/admin/feedback': { resource: 'admin', action: 'dashboard' },
    '/admin/scheme-requests': { resource: 'admin', action: 'dashboard' },
    '/admin/board-applications': { resource: 'admin', action: 'dashboard' },
    '/admin/legacy-requests': { resource: 'admin', action: 'dashboard' },
  };
  
  const permission = routePermissions[path];
  if (!permission) return true; // Allow access to undefined routes
  
  return hasPermission(userRole, permission.resource, permission.action);
}

// Activity logging helper
export interface ActivityLog {
  userId: string;
  userRole: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

export async function logActivity(
  user: AuthUser,
  action: string,
  resource: string,
  details?: any,
  request?: NextRequest
): Promise<void> {
  try {
    const log: ActivityLog = {
      userId: user.id,
      userRole: user.role,
      action,
      resource,
      details,
      ipAddress: request?.ip || request?.headers.get('x-forwarded-for') || 'unknown',
      userAgent: request?.headers.get('user-agent') || 'unknown',
      timestamp: new Date()
    };
    
    // In Phase A, we'll store in localStorage for now
    // In later phases, this will be sent to the backend
    if (typeof window !== 'undefined') {
      const existingLogs = JSON.parse(localStorage.getItem('activityLogs') || '[]');
      existingLogs.push(log);
      
      // Keep only last 100 logs in localStorage
      if (existingLogs.length > 100) {
        existingLogs.splice(0, existingLogs.length - 100);
      }
      
      localStorage.setItem('activityLogs', JSON.stringify(existingLogs));
    }
    
    console.log('Activity logged:', log);
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
}

// Get activity logs (for Phase A - from localStorage)
export function getActivityLogs(): ActivityLog[] {
  if (typeof window === 'undefined') return [];
  
  try {
    return JSON.parse(localStorage.getItem('activityLogs') || '[]');
  } catch (error) {
    console.error('Failed to get activity logs:', error);
    return [];
  }
}

// Clear activity logs
export function clearActivityLogs(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('activityLogs');
  }
}