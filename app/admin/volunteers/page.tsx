'use client';
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Check,
  X,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import Pagination from '@/components/ui/Pagination';

interface Volunteer {
  _id: string;
  volunteerId: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  volunteerTypes: string[];
  availability: string[] | string;
  status: string;
  registrationType: string;
  groupSize?: number;
  experienceLevel?: string;
  previousVolunteerExperience?: string;
  occupation?: string;
  skills?: string;
  motivation?: string;
  createdAt: string;
  updatedAt: string;
}

const statusConfig = {
  pending: { icon: Clock, color: 'yellow', label: 'Pending' },
  approved: { icon: CheckCircle, color: 'green', label: 'Approved' },
  rejected: { icon: X, color: 'red', label: 'Rejected' },
  inactive: { icon: AlertCircle, color: 'gray', label: 'Inactive' }
};

export default function VolunteersPage() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedVolunteers, setSelectedVolunteers] = useState<string[]>([]);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [stats, setStats] = useState({
    totalVolunteers: 0,
    pendingApprovals: 0,
    approvedVolunteers: 0,
    activeVolunteers: 0
  });

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/volunteers', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setVolunteers(data.volunteers || []);
        
        // Calculate stats
        const totalVolunteers = data.volunteers?.length || 0;
        const pendingApprovals = data.volunteers?.filter((v: Volunteer) => v.status === 'pending').length || 0;
        const approvedVolunteers = data.volunteers?.filter((v: Volunteer) => v.status === 'approved').length || 0;
        const activeVolunteers = data.volunteers?.filter((v: Volunteer) => v.status === 'approved').length || 0;
        
        setStats({
          totalVolunteers,
          pendingApprovals,
          approvedVolunteers,
          activeVolunteers
        });
      }
    } catch (error) {
      console.error('Failed to fetch volunteers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateVolunteerStatus = async (volunteerId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/volunteers/${volunteerId}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchVolunteers();
        setShowDetailsModal(false);
      }
    } catch (error) {
      console.error('Failed to update volunteer status:', error);
    }
  };

  const bulkUpdateStatus = async (volunteerIds: string[], newStatus: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const promises = volunteerIds.map(id => 
        fetch(`/api/volunteers/${id}/status`, {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: newStatus }),
        })
      );

      await Promise.all(promises);
      fetchVolunteers();
      setSelectedVolunteers([]);
      setShowBulkModal(false);
      alert(`Successfully updated ${volunteerIds.length} volunteers`);
    } catch (error) {
      console.error('Failed to bulk update volunteers:', error);
      alert('Failed to update volunteers');
    }
  };

  const toggleVolunteerSelection = (volunteerId: string) => {
    setSelectedVolunteers(prev => 
      prev.includes(volunteerId) 
        ? prev.filter(id => id !== volunteerId)
        : [...prev, volunteerId]
    );
  };

  const selectAllVolunteers = () => {
    if (selectedVolunteers.length === paginatedVolunteers.length) {
      setSelectedVolunteers([]);
    } else {
      setSelectedVolunteers(paginatedVolunteers.map(v => v._id));
    }
  };

  const exportCSV = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/volunteers/export', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `volunteers-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Failed to export CSV:', error);
    }
  };

  const filteredVolunteers = volunteers.filter(volunteer => {
    const matchesSearch = volunteer.volunteerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || volunteer.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter) {
      const filterDate = new Date(dateFilter);
      const volunteerDate = new Date(volunteer.createdAt);
      matchesDate = volunteerDate >= filterDate;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredVolunteers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVolunteers = filteredVolunteers.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading volunteers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Volunteers</h1>
          <p className="text-sm text-gray-600 mt-1">Manage volunteer registrations and approvals</p>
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
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Volunteers</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalVolunteers}</p>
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
              <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingApprovals}</p>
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
              <p className="text-2xl font-semibold text-gray-900">{stats.approvedVolunteers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.activeVolunteers}</p>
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
              placeholder="Search by ID, name, email, or city..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="inactive">Inactive</option>
          </select>
          <input
            type="date"
            className="rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            placeholder="Filter by date"
          />
          <div className="text-sm text-gray-600 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            {filteredVolunteers.length} of {volunteers.length} volunteers
          </div>
        </div>
        
        {/* Bulk Actions */}
        {selectedVolunteers.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900">
                {selectedVolunteers.length} volunteer(s) selected
              </span>
              <button
                onClick={() => setShowBulkModal(true)}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
              >
                Bulk Update Status
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Volunteers Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedVolunteers.length === paginatedVolunteers.length && paginatedVolunteers.length > 0}
                    onChange={selectAllVolunteers}
                    className="rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Volunteer ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Volunteer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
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
              {paginatedVolunteers.map((volunteer) => {
                const statusInfo = statusConfig[volunteer.status as keyof typeof statusConfig];
                const StatusIcon = statusInfo?.icon || Clock;
                
                return (
                  <tr key={volunteer._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedVolunteers.includes(volunteer._id)}
                        onChange={() => toggleVolunteerSelection(volunteer._id)}
                        className="rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{volunteer.volunteerId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{volunteer.name}</div>
                          <div className="text-sm text-gray-500">{volunteer.email}</div>
                          <div className="text-sm text-gray-500">{volunteer.phone}</div>
                        </div>
                        {volunteer.registrationType === 'group' && (
                          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                            Group ({volunteer.groupSize})
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{volunteer.city}</div>
                      <div className="text-sm text-gray-500">{volunteer.state}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {volunteer.volunteerTypes?.slice(0, 2).map((type: string) => 
                          type.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                        ).join(', ')}
                        {volunteer.volunteerTypes?.length > 2 && ` +${volunteer.volunteerTypes.length - 2} more`}
                      </div>
                      <div className="text-xs text-gray-500">
                        {volunteer.experienceLevel ? volunteer.experienceLevel.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) : 'Not specified'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        statusInfo?.color === 'green' ? 'bg-green-100 text-green-800' :
                        statusInfo?.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        statusInfo?.color === 'red' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusInfo?.label || volunteer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(volunteer.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedVolunteer(volunteer);
                          setShowDetailsModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900 mr-3"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {volunteer.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateVolunteerStatus(volunteer._id, 'approved')}
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => updateVolunteerStatus(volunteer._id, 'rejected')}
                            className="text-red-600 hover:text-red-900"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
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
          totalItems={filteredVolunteers.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Volunteer Details Modal */}
      {showDetailsModal && selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Volunteer Details - {selectedVolunteer.volunteerId}
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {selectedVolunteer.name}</p>
                    <p><span className="font-medium">Email:</span> {selectedVolunteer.email}</p>
                    <p><span className="font-medium">Phone:</span> {selectedVolunteer.phone}</p>
                    <p><span className="font-medium">Location:</span> {selectedVolunteer.city}, {selectedVolunteer.state}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Volunteer Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Types:</span> {selectedVolunteer.volunteerTypes?.map((type: string) => 
                      type.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                    ).join(', ')}</p>
                    <p><span className="font-medium">Availability:</span> {Array.isArray(selectedVolunteer.availability) 
                      ? selectedVolunteer.availability.map((avail: string) => 
                          avail.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                        ).join(', ')
                      : typeof selectedVolunteer.availability === 'string' 
                        ? selectedVolunteer.availability.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                        : 'Not specified'
                    }</p>
                    <p><span className="font-medium">Experience Level:</span> {selectedVolunteer.experienceLevel ? selectedVolunteer.experienceLevel.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) : 'Not specified'}</p>
                    {selectedVolunteer.previousVolunteerExperience && (
                      <p><span className="font-medium">Previous Experience:</span> {selectedVolunteer.previousVolunteerExperience}</p>
                    )}
                    {selectedVolunteer.occupation && (
                      <p><span className="font-medium">Occupation:</span> {selectedVolunteer.occupation}</p>
                    )}
                    {selectedVolunteer.skills && (
                      <p><span className="font-medium">Skills:</span> {selectedVolunteer.skills}</p>
                    )}
                    {selectedVolunteer.registrationType === 'group' && (
                      <p><span className="font-medium">Group Size:</span> {selectedVolunteer.groupSize}</p>
                    )}
                  </div>
                </div>
              </div>
              
              {selectedVolunteer.motivation && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Motivation</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedVolunteer.motivation}
                  </p>
                </div>
              )}
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                {selectedVolunteer.status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateVolunteerStatus(selectedVolunteer._id, 'approved')}
                      className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateVolunteerStatus(selectedVolunteer._id, 'rejected')}
                      className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </>
                )}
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

      {/* Bulk Update Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Bulk Update Status
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Update status for {selectedVolunteers.length} selected volunteer(s)
            </p>
            <div className="space-y-3">
              {Object.entries(statusConfig).map(([status, config]) => (
                <button
                  key={status}
                  onClick={() => bulkUpdateStatus(selectedVolunteers, status)}
                  className="w-full text-left px-4 py-3 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center">
                    <config.icon className="h-5 w-5 mr-3 text-gray-600" />
                    <span className="font-medium">{config.label}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowBulkModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}