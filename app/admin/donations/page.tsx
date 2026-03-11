'use client';
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Heart,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw
} from 'lucide-react';
import Pagination from '@/components/ui/Pagination';

interface Donation {
  _id: string;
  donationId: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  panNumber?: string;
  amount: number;
  donationType: string;
  donationPurpose: string;
  campaignName?: string;
  tributeName?: string;
  tributeRelation?: string;
  tributeMessage?: string;
  paymentStatus: string;
  paymentMethod: string;
  isAnonymous: boolean;
  taxReceiptRequired: boolean;
  message?: string;
  receiptUrl?: string;
  createdAt: string;
  updatedAt: string;
}

const statusConfig = {
  pending: { icon: Clock, color: 'yellow', label: 'Pending' },
  success: { icon: CheckCircle, color: 'green', label: 'Success' },
  failed: { icon: XCircle, color: 'red', label: 'Failed' },
  refunded: { icon: RefreshCw, color: 'blue', label: 'Refunded' }
};

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [stats, setStats] = useState({
    totalAmount: 0,
    totalDonations: 0,
    successfulDonations: 0,
    pendingDonations: 0
  });

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/donations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDonations(data.donations || []);
        
        // Calculate stats
        const totalAmount = data.donations?.reduce((sum: number, d: Donation) => 
          d.paymentStatus === 'success' ? sum + d.amount : sum, 0) || 0;
        const totalDonations = data.donations?.length || 0;
        const successfulDonations = data.donations?.filter((d: Donation) => d.paymentStatus === 'success').length || 0;
        const pendingDonations = data.donations?.filter((d: Donation) => d.paymentStatus === 'pending').length || 0;
        
        setStats({
          totalAmount,
          totalDonations,
          successfulDonations,
          pendingDonations
        });
      }
    } catch (error) {
      console.error('Failed to fetch donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/donations/export`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `donations-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Failed to export CSV:', error);
    }
  };

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.donationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donation.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || donation.paymentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredDonations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDonations = filteredDonations.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading donations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Donations</h1>
          <p className="text-sm text-gray-600 mt-1">Manage and track all donations</p>
        </div>
        <button 
          onClick={exportCSV}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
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
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-semibold text-gray-900">₹{stats.totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Donations</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalDonations}</p>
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
              <p className="text-sm font-medium text-gray-600">Successful</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.successfulDonations}</p>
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
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingDonations}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by donation ID, name, or email..."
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
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
          <div className="text-sm text-gray-600 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            {filteredDonations.length} of {donations.length} donations
          </div>
        </div>
      </div>

      {/* Donations Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Donation ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Donor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Purpose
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
              {paginatedDonations.map((donation) => {
                const statusInfo = statusConfig[donation.paymentStatus as keyof typeof statusConfig];
                const StatusIcon = statusInfo?.icon || Clock;
                
                return (
                  <tr key={donation._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{donation.donationId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {donation.isAnonymous ? 'Anonymous' : donation.name}
                      </div>
                      <div className="text-sm text-gray-500">{donation.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">₹{donation.amount.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">{donation.paymentMethod}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        statusInfo?.color === 'green' ? 'bg-green-100 text-green-800' :
                        statusInfo?.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        statusInfo?.color === 'red' ? 'bg-red-100 text-red-800' :
                        statusInfo?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusInfo?.label || donation.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {donation.donationPurpose?.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'General'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(donation.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        onClick={() => {
                          setSelectedDonation(donation);
                          setShowDetailsModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900 mr-3"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {donation.receiptUrl && (
                        <a 
                          href={donation.receiptUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900"
                          title="Download Receipt"
                        >
                          <Download className="h-4 w-4" />
                        </a>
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
          totalItems={filteredDonations.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Donation Details Modal */}
      {showDetailsModal && selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Donation Details - {selectedDonation.donationId}
              </h3>
            </div>
            <div className="p-6 space-y-6">
              {/* Donor Information */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Donor Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Name:</span> {selectedDonation.isAnonymous ? 'Anonymous Donor' : selectedDonation.name}</p>
                  <p><span className="font-medium">Email:</span> {selectedDonation.email}</p>
                  <p><span className="font-medium">Phone:</span> {selectedDonation.phone}</p>
                  {selectedDonation.address && (
                    <p><span className="font-medium">Address:</span> {selectedDonation.address}</p>
                  )}
                  {selectedDonation.city && (
                    <p><span className="font-medium">City:</span> {selectedDonation.city}</p>
                  )}
                  {selectedDonation.state && (
                    <p><span className="font-medium">State:</span> {selectedDonation.state}</p>
                  )}
                  {selectedDonation.panNumber && (
                    <p><span className="font-medium">PAN Number:</span> {selectedDonation.panNumber}</p>
                  )}
                </div>
              </div>

              {/* Donation Details */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Donation Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Amount:</span> <span className="text-lg font-semibold text-green-600">₹{selectedDonation.amount.toLocaleString('en-IN')}</span></p>
                  <p><span className="font-medium">Type:</span> {selectedDonation.donationType?.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                  <p><span className="font-medium">Purpose:</span> {selectedDonation.donationPurpose?.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                  <p><span className="font-medium">Payment Method:</span> {selectedDonation.paymentMethod?.replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                  <p><span className="font-medium">Payment Status:</span> 
                    <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      selectedDonation.paymentStatus === 'success' ? 'bg-green-100 text-green-800' :
                      selectedDonation.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      selectedDonation.paymentStatus === 'failed' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedDonation.paymentStatus?.replace(/\b\w/g, (l: string) => l.toUpperCase())}
                    </span>
                  </p>
                  <p><span className="font-medium">Tax Receipt:</span> {selectedDonation.taxReceiptRequired ? 'Required' : 'Not Required'}</p>
                  <p><span className="font-medium">Anonymous:</span> {selectedDonation.isAnonymous ? 'Yes' : 'No'}</p>
                  <p><span className="font-medium">Date:</span> {new Date(selectedDonation.createdAt).toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
              </div>

              {/* Campaign/Memorial Details */}
              {(selectedDonation.campaignName || selectedDonation.tributeName) && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">
                    {selectedDonation.campaignName ? 'Campaign Details' : 'Memorial/Tribute Details'}
                  </h4>
                  <div className="text-sm space-y-2">
                    {selectedDonation.campaignName && (
                      <p><span className="font-medium">Campaign:</span> {selectedDonation.campaignName}</p>
                    )}
                    {selectedDonation.tributeName && (
                      <p><span className="font-medium">In Memory/Honor of:</span> {selectedDonation.tributeName}</p>
                    )}
                    {selectedDonation.tributeRelation && (
                      <p><span className="font-medium">Relation:</span> {selectedDonation.tributeRelation}</p>
                    )}
                    {selectedDonation.tributeMessage && (
                      <div>
                        <p className="font-medium">Tribute Message:</p>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-lg mt-1">{selectedDonation.tributeMessage}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Message */}
              {selectedDonation.message && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Donor Message</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedDonation.message}
                  </p>
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 px-6 py-4 border-t border-gray-200">
              {selectedDonation.receiptUrl && (
                <a
                  href={selectedDonation.receiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Download Receipt
                </a>
              )}
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedDonation(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}