'use client';
import { useState, useEffect } from 'react';
import { 
  Activity, 
  Clock, 
  User, 
  Eye, 
  Filter,
  Download,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Info,
  Trash2
} from 'lucide-react';
import { getActivityLogs, clearActivityLogs, getStoredAuth } from '@/lib/auth-middleware';
import { getUserRole } from '@/lib/roles';
import Pagination from '@/components/ui/Pagination';
import type { ActivityLog } from '@/lib/auth-middleware';

export default function ActivityMonitorPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<ActivityLog[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filter, setFilter] = useState({
    action: '',
    resource: '',
    user: '',
    timeRange: '24h'
  });
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadLogs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [logs, filter]);

  useEffect(() => {
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [filteredLogs]);

  const loadLogs = () => {
    const activityLogs = getActivityLogs();
    setLogs(activityLogs.reverse()); // Show newest first
  };

  const applyFilters = () => {
    let filtered = [...logs];

    // Filter by action
    if (filter.action) {
      filtered = filtered.filter(log => 
        log.action.toLowerCase().includes(filter.action.toLowerCase())
      );
    }

    // Filter by resource
    if (filter.resource) {
      filtered = filtered.filter(log => 
        log.resource.toLowerCase().includes(filter.resource.toLowerCase())
      );
    }

    // Filter by user
    if (filter.user) {
      filtered = filtered.filter(log => 
        log.userId.toLowerCase().includes(filter.user.toLowerCase()) ||
        log.userRole.toLowerCase().includes(filter.user.toLowerCase())
      );
    }

    // Filter by time range
    const now = new Date();
    const timeRanges = {
      '1h': 1 * 60 * 60 * 1000,
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000
    };

    if (filter.timeRange && filter.timeRange !== 'all') {
      const timeLimit = timeRanges[filter.timeRange as keyof typeof timeRanges];
      filtered = filtered.filter(log => 
        now.getTime() - new Date(log.timestamp).getTime() <= timeLimit
      );
    }

    setFilteredLogs(filtered);
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLogs = filteredLogs.slice(startIndex, endIndex);

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'login':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'logout':
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'page_access':
        return <Eye className="w-4 h-4 text-blue-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'login':
        return 'bg-green-100 text-green-800';
      case 'logout':
        return 'bg-orange-100 text-orange-800';
      case 'page_access':
        return 'bg-blue-100 text-blue-800';
      case 'create':
        return 'bg-purple-100 text-purple-800';
      case 'update':
        return 'bg-yellow-100 text-yellow-800';
      case 'delete':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimestamp = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const exportLogs = () => {
    const dataStr = JSON.stringify(filteredLogs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `activity-logs-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleClearLogs = () => {
    if (confirm('Are you sure you want to clear all activity logs? This action cannot be undone.')) {
      clearActivityLogs();
      setLogs([]);
      setFilteredLogs([]);
      setCurrentPage(1);
    }
  };

  const userRole = currentUser ? getUserRole(currentUser.role) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
            <Activity className="w-8 h-8 text-saffron-600" />
            Activity Monitor
          </h1>
          <p className="text-stone-600 mt-1">
            Track user activities and system events in real-time
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={loadLogs}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button
            onClick={exportLogs}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button
            onClick={handleClearLogs}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Total Activities</p>
              <p className="text-2xl font-bold text-stone-900">{logs.length}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Filtered Results</p>
              <p className="text-2xl font-bold text-stone-900">{filteredLogs.length}</p>
            </div>
            <Filter className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Login Events</p>
              <p className="text-2xl font-bold text-stone-900">
                {logs.filter(log => log.action === 'login').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Page Views</p>
              <p className="text-2xl font-bold text-stone-900">
                {logs.filter(log => log.action === 'page_access').length}
              </p>
            </div>
            <Eye className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Filters & Settings
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Action</label>
            <input
              type="text"
              placeholder="Filter by action..."
              value={filter.action}
              onChange={(e) => setFilter({ ...filter, action: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Resource</label>
            <input
              type="text"
              placeholder="Filter by resource..."
              value={filter.resource}
              onChange={(e) => setFilter({ ...filter, resource: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">User</label>
            <input
              type="text"
              placeholder="Filter by user..."
              value={filter.user}
              onChange={(e) => setFilter({ ...filter, user: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Time Range</label>
            <select
              value={filter.timeRange}
              onChange={(e) => setFilter({ ...filter, timeRange: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="all">All Time</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Per Page</label>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1); // Reset to first page
              }}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            >
              <option value={5}>5 items</option>
              <option value={10}>10 items</option>
              <option value={25}>25 items</option>
              <option value={50}>50 items</option>
              <option value={100}>100 items</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => {
              setFilter({ action: '', resource: '', user: '', timeRange: '24h' });
              setCurrentPage(1);
            }}
            className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
          >
            Clear Filters
          </button>
          
          <div className="text-sm text-stone-500 flex items-center">
            Showing {filteredLogs.length} of {logs.length} total activities
          </div>
        </div>
      </div>

      {/* Activity Logs */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">Activity Logs</h3>
          <p className="text-stone-600 text-sm mt-1">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredLogs.length)} of {filteredLogs.length} activities
          </p>
        </div>
        
        {/* Fixed height container to prevent scrolling issues */}
        <div className="h-[600px] flex flex-col">
          {filteredLogs.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-stone-500">
              <div className="text-center">
                <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No activity logs found matching your filters.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Logs List - Fixed height with internal scroll if needed */}
              <div className="flex-1 overflow-y-auto">
                <div className="divide-y divide-stone-200">
                  {currentLogs.map((log, index) => (
                    <div key={`${log.timestamp}-${index}`} className="p-4 hover:bg-stone-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {getActionIcon(log.action)}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                                {log.action}
                              </span>
                              <span className="text-sm text-stone-600">on</span>
                              <span className="text-sm font-medium text-stone-900">{log.resource}</span>
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-stone-600">
                              <span className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {log.userId} ({log.userRole})
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTimestamp(log.timestamp)}
                              </span>
                            </div>
                            
                            {log.details && (
                              <div className="mt-2 p-2 bg-stone-100 rounded text-xs text-stone-600 max-w-md">
                                <pre className="whitespace-pre-wrap break-words">{JSON.stringify(log.details, null, 2)}</pre>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Pagination - Fixed at bottom */}
              {totalPages > 1 && (
                <div className="border-t border-stone-200">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    totalItems={filteredLogs.length}
                    itemsPerPage={itemsPerPage}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}