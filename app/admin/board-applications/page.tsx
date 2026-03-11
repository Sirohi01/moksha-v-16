'use client';
import { useEffect, useState } from 'react';
import { Users, Download, Search, Filter, Eye, Calendar, Briefcase, CheckCircle, XCircle, Clock } from 'lucide-react';
import { apiGet, apiPatch, downloadCSV } from '@/lib/api';

export default function AdminBoardApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [stats, setStats] = useState<any>(null);
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    fetchApplications();
    fetchStats();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await apiGet('/board-applications');
      if (data.success) {
        setApplications(data.applications);
      }
    } catch (error) {
      console.error('Fetch applications error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await apiGet('/board-applications/stats');
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Fetch stats error:', error);
    }
  };

  const handleUpdateStatus = async (applicationId: string, status: string, note: string) => {
    try {
      const data = await apiPatch(`/board-applications/${applicationId}/status`, { status, note });
      if (data.success) {
        alert('Status updated successfully!');
        setShowUpdateModal(false);
        fetchApplications();
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update status');
    }
  };

  const exportToCSV = async () => {
    try {
      await downloadCSV('/board-applications/export', `board-applications-${new Date().toISOString().split('T')[0]}.csv`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export data');
    }
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch = 
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicationId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2 flex items-center gap-3">
            <Users className="w-8 h-8 text-green-600" />
            Board Applications
          </h1>
          <p className="text-stone-600">Manage advisory board applications</p>
        </div>
        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-xl p-6">
            <p className="text-green-100 text-sm mb-1">Total Applications</p>
            <p className="text-3xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white rounded-xl p-6">
            <p className="text-yellow-100 text-sm mb-1">Pending Review</p>
            <p className="text-3xl font-bold">{stats.pending}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-xl p-6">
            <p className="text-blue-100 text-sm mb-1">Under Review</p>
            <p className="text-3xl font-bold">{stats.underReview}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-6">
            <p className="text-purple-100 text-sm mb-1">Approved</p>
            <p className="text-3xl font-bold">{stats.approved}</p>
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
              <option value="pending">Pending</option>
              <option value="under_review">Under Review</option>
              <option value="interview_scheduled">Interview Scheduled</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="text-stone-600 flex items-center gap-2">
            <span className="text-sm">Showing {filteredApplications.length} of {applications.length} applications</span>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Application ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Applicant</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Expertise</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Experience</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app._id} className="border-b border-stone-100 hover:bg-stone-50">
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-bold text-stone-900">{app.applicationId}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-semibold text-stone-900 text-sm">{app.name}</p>
                      <p className="text-xs text-stone-500">{app.email}</p>
                      <p className="text-xs text-stone-500">{app.phone}</p>
                      <p className="text-xs text-stone-500">{app.location}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-stone-400" />
                      <span className="text-sm text-stone-600 capitalize">{app.expertise.replace(/_/g, ' ')}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-stone-600">{app.experience}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${
                      app.status === 'approved' ? 'bg-green-100 text-green-700' :
                      app.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      app.status === 'under_review' ? 'bg-blue-100 text-blue-700' :
                      app.status === 'interview_scheduled' ? 'bg-purple-100 text-purple-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {app.status === 'approved' && <CheckCircle className="w-3 h-3" />}
                      {app.status === 'pending' && <Clock className="w-3 h-3" />}
                      {app.status === 'rejected' && <XCircle className="w-3 h-3" />}
                      {app.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(app.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedApplication(app);
                          setShowUpdateModal(true);
                        }}
                        className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Update Status Modal */}
      {showUpdateModal && selectedApplication && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-stone-900 mb-4">Application Details & Review</h3>
            <p className="text-sm text-stone-600 mb-4">Application ID: {selectedApplication.applicationId}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-stone-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-stone-500 mb-1">Education</p>
                <p className="text-sm text-stone-700">{selectedApplication.education}</p>
              </div>
              <div className="bg-stone-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-stone-500 mb-1">Availability</p>
                <p className="text-sm text-stone-700">{selectedApplication.availability}</p>
              </div>
            </div>

            <div className="bg-stone-50 rounded-lg p-4 mb-4">
              <p className="text-xs font-semibold text-stone-500 mb-2">Motivation</p>
              <p className="text-sm text-stone-700">{selectedApplication.motivation}</p>
            </div>

            {selectedApplication.references && (
              <div className="bg-stone-50 rounded-lg p-4 mb-4">
                <p className="text-xs font-semibold text-stone-500 mb-2">References</p>
                <p className="text-sm text-stone-700">{selectedApplication.references}</p>
              </div>
            )}
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleUpdateStatus(
                selectedApplication._id,
                formData.get('status') as string,
                formData.get('note') as string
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
                    defaultValue={selectedApplication.status}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="under_review">Under Review</option>
                    <option value="interview_scheduled">Interview Scheduled</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Review Notes
                  </label>
                  <textarea
                    name="note"
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500"
                    placeholder="Enter review notes or feedback..."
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
