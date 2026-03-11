'use client';
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Star,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  MapPin
} from 'lucide-react';
import Pagination from '@/components/ui/Pagination';

interface Feedback {
  _id: string;
  name: string;
  email: string;
  role: string;
  city: string;
  rating: number;
  feedback: string;
  consent: boolean;
  status: string;
  adminNote?: string;
  submittedAt: string;
  updatedAt: string;
}

const statusConfig = {
  new: { icon: Clock, color: 'blue', label: 'New' },
  reviewed: { icon: AlertCircle, color: 'yellow', label: 'Reviewed' },
  approved: { icon: CheckCircle, color: 'green', label: 'Approved' },
  rejected: { icon: AlertCircle, color: 'red', label: 'Rejected' },
  featured: { icon: Star, color: 'purple', label: 'Featured' }
};

const roleLabels = {
  family: 'Family Member',
  volunteer: 'Volunteer',
  donor: 'Donor',
  partner: 'Partner Organization',
  healthcare: 'Healthcare Professional',
  government: 'Government Official',
  community: 'Community Member',
  other: 'Other'
};

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [stats, setStats] = useState({
    totalFeedback: 0,
    newFeedback: 0,
    approvedFeedback: 0,
    averageRating: 0
  });

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/feedback', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setFeedback(data.feedback || []);
        
        // Calculate stats
        const totalFeedback = data.feedback?.length || 0;
        const newFeedback = data.feedback?.filter((f: Feedback) => f.status === 'new').length || 0;
        const approvedFeedback = data.feedback?.filter((f: Feedback) => f.status === 'approved' || f.status === 'featured').length || 0;
        const averageRating = totalFeedback > 0 
          ? (data.feedback?.reduce((sum: number, f: Feedback) => sum + f.rating, 0) / totalFeedback).toFixed(1)
          : 0;
        
        setStats({
          totalFeedback,
          newFeedback,
          approvedFeedback,
          averageRating: parseFloat(averageRating as string)
        });
      }
    } catch (error) {
      console.error('Failed to fetch feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFeedbackStatus = async (feedbackId: string, newStatus: string, adminNote?: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/feedback/${feedbackId}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus, adminNote }),
      });

      if (response.ok) {
        fetchFeedback();
        setShowDetailsModal(false);
      }
    } catch (error) {
      console.error('Failed to update feedback status:', error);
    }
  };

  const exportCSV = async () => {
    try {
      const csvContent = [
        ['Name', 'Email', 'Role', 'City', 'Rating', 'Feedback', 'Status', 'Date'].join(','),
        ...feedback.map(f => [
          f.name,
          f.email,
          roleLabels[f.role as keyof typeof roleLabels] || f.role,
          f.city,
          f.rating,
          `"${f.feedback.replace(/"/g, '""')}"`,
          statusConfig[f.status as keyof typeof statusConfig]?.label || f.status,
          new Date(f.submittedAt).toLocaleDateString()
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `feedback-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to export CSV:', error);
    }
  };

  const filteredFeedback = feedback.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.feedback.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || f.status === statusFilter;
    const matchesRating = !ratingFilter || f.rating.toString() === ratingFilter;
    return matchesSearch && matchesStatus && matchesRating;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredFeedback.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFeedback = filteredFeedback.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Feedback & Testimonials</h1>
          <p className="text-sm text-gray-600 mt-1">Manage user feedback and testimonials</p>
        </div>
        <button 
          onClick={exportCSV}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Feedback</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalFeedback}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">New Feedback</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.newFeedback}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.approvedFeedback}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.averageRating}/5</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or feedback..."
              className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="new">New</option>
            <option value="reviewed">Reviewed</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="featured">Featured</option>
          </select>
          <select
            className="rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          <div className="text-sm text-gray-600 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            {filteredFeedback.length} of {feedback.length} feedback
          </div>
        </div>
      </div>

      {/* Feedback Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Feedback
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedFeedback.map((f) => {
                const statusInfo = statusConfig[f.status as keyof typeof statusConfig];
                const StatusIcon = statusInfo?.icon || Clock;
                
                return (
                  <tr key={f._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{f.name}</div>
                          <div className="text-sm text-gray-500">{f.email}</div>
                          <div className="text-xs text-gray-400">
                            {roleLabels[f.role as keyof typeof roleLabels] || f.role}
                            {f.city && ` • ${f.city}`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < f.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-600">({f.rating}/5)</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate">{f.feedback}</div>
                      {f.consent && (
                        <div className="text-xs text-green-600 mt-1">✓ Consent given</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        statusInfo?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                        statusInfo?.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        statusInfo?.color === 'green' ? 'bg-green-100 text-green-800' :
                        statusInfo?.color === 'red' ? 'bg-red-100 text-red-800' :
                        statusInfo?.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusInfo?.label || f.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(f.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedFeedback(f);
                          setShowDetailsModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredFeedback.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Feedback Details Modal */}
      {showDetailsModal && selectedFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Feedback Details
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">User Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {selectedFeedback.name}</p>
                    <p><span className="font-medium">Email:</span> {selectedFeedback.email}</p>
                    <p><span className="font-medium">Role:</span> {roleLabels[selectedFeedback.role as keyof typeof roleLabels] || selectedFeedback.role}</p>
                    {selectedFeedback.city && (
                      <p><span className="font-medium">City:</span> {selectedFeedback.city}</p>
                    )}
                    <p><span className="font-medium">Submitted:</span> {new Date(selectedFeedback.submittedAt).toLocaleString()}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Feedback Details</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Rating:</span>
                      <div className="flex items-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < selectedFeedback.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="ml-2">({selectedFeedback.rating}/5)</span>
                      </div>
                    </div>
                    <p><span className="font-medium">Consent:</span> {selectedFeedback.consent ? 'Yes' : 'No'}</p>
                    <p><span className="font-medium">Status:</span> {statusConfig[selectedFeedback.status as keyof typeof statusConfig]?.label}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Feedback</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedFeedback.feedback}</p>
                </div>
              </div>

              {selectedFeedback.adminNote && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Admin Note</h4>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-blue-700">{selectedFeedback.adminNote}</p>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  {Object.entries(statusConfig).map(([status, config]) => (
                    <button
                      key={status}
                      onClick={() => updateFeedbackStatus(selectedFeedback._id, status)}
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        selectedFeedback.status === status
                          ? 'bg-gray-100 text-gray-800 border border-gray-300'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {config.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}