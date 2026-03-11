'use client';
import { useEffect, useState } from 'react';
import { Heart, Download, Search, Filter, Eye, Calendar, User, Mail, CheckCircle, Send } from 'lucide-react';
import Pagination from '@/components/ui/Pagination';

interface LegacyRequest {
  _id: string;
  requestId: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  interest: string;
  message?: string;
  status: string;
  infoPackSent: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Stats {
  total: number;
  newRequests: number;
  infoSent: number;
  completed: number;
}

export default function AdminLegacyRequestsPage() {
  const [requests, setRequests] = useState<LegacyRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [stats, setStats] = useState<Stats | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<LegacyRequest | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    fetchRequests();
    fetchStats();
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/legacy-requests`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setRequests(data.requests || []);
      }
    } catch (error) {
      console.error('Fetch requests error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/legacy-requests/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Fetch stats error:', error);
    }
  };

  const handleUpdateStatus = async (requestId: string, status: string, note: string, infoPackSent: boolean) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/legacy-requests/${requestId}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status, note, infoPackSent }),
      });

      if (response.ok) {
        alert('Status updated successfully!');
        setShowUpdateModal(false);
        fetchRequests();
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update status');
    }
  };

  const exportToCSV = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/legacy-requests/export`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `legacy-requests-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export data');
    }
  };

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = 
      req.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.requestId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || req.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRequests = filteredRequests.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading legacy requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Legacy Giving Requests</h1>
          <p className="text-sm text-gray-600 mt-1">Manage legacy giving information requests</p>
        </div>
        <button
          onClick={exportToCSV}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Requests</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">New Requests</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.newRequests}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <Send className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Info Sent</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.infoSent}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.completed}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl border border-stone-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="info_sent">Info Sent</option>
              <option value="follow_up">Follow Up</option>
              <option value="meeting_scheduled">Meeting Scheduled</option>
              <option value="completed">Completed</option>
              <option value="not_interested">Not Interested</option>
            </select>
          </div>
          <div className="text-stone-600 flex items-center gap-2">
            <span className="text-sm">Showing {filteredRequests.length} of {requests.length} requests</span>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Request ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Requester</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Interest</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Info Pack</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRequests.map((req) => (
                <tr key={req._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-medium text-gray-900">{req.requestId}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900 text-sm flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {req.name}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {req.email}
                      </p>
                      <p className="text-xs text-gray-500">{req.phone}</p>
                      {req.organization && <p className="text-xs text-gray-500">Org: {req.organization}</p>}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-600 capitalize">{req.interest.replace(/_/g, ' ')}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${
                      req.infoPackSent ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {req.infoPackSent ? (
                        <>
                          <CheckCircle className="w-3 h-3" />
                          Sent
                        </>
                      ) : (
                        <>
                          <Send className="w-3 h-3" />
                          Pending
                        </>
                      )}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                      req.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      req.status === 'info_sent' ? 'bg-green-100 text-green-700' :
                      req.status === 'follow_up' ? 'bg-yellow-100 text-yellow-700' :
                      req.status === 'meeting_scheduled' ? 'bg-purple-100 text-purple-700' :
                      req.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {req.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(req.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedRequest(req);
                          setShowUpdateModal(true);
                        }}
                        className="p-2 hover:bg-indigo-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4 text-indigo-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredRequests.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Update Status Modal */}
      {showUpdateModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-stone-900 mb-4">Request Details & Update</h3>
            <p className="text-sm text-stone-600 mb-4">Request ID: {selectedRequest.requestId}</p>
            
            <div className="bg-stone-50 rounded-lg p-4 mb-4">
              <p className="text-sm font-semibold text-stone-700 mb-2">Interest Area:</p>
              <p className="text-sm text-stone-600 capitalize">{selectedRequest.interest.replace(/_/g, ' ')}</p>
            </div>

            {selectedRequest.message && (
              <div className="bg-stone-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-stone-700 mb-2">Message:</p>
                <p className="text-sm text-stone-600">{selectedRequest.message}</p>
              </div>
            )}
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleUpdateStatus(
                selectedRequest._id,
                formData.get('status') as string,
                formData.get('note') as string,
                formData.get('infoPackSent') === 'on'
              );
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Update Status
                  </label>
                  <select
                    name="status"
                    required
                    defaultValue={selectedRequest.status}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  >
                    <option value="new">New</option>
                    <option value="info_sent">Info Sent</option>
                    <option value="follow_up">Follow Up</option>
                    <option value="meeting_scheduled">Meeting Scheduled</option>
                    <option value="completed">Completed</option>
                    <option value="not_interested">Not Interested</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="infoPackSent"
                    name="infoPackSent"
                    defaultChecked={selectedRequest.infoPackSent}
                    className="w-5 h-5 text-saffron-600 border-stone-300 rounded focus:ring-saffron-500"
                  />
                  <label htmlFor="infoPackSent" className="text-sm font-semibold text-stone-700">
                    Mark Info Pack as Sent
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Follow-up Notes
                  </label>
                  <textarea
                    name="note"
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                    placeholder="Enter follow-up notes or action taken..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowUpdateModal(false)}
                  className="flex-1 px-4 py-2 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
                >
                  Update Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}