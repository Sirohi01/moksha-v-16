'use client';
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Package
} from 'lucide-react';
import Pagination from '@/components/ui/Pagination';

interface BodyReport {
  _id: string;
  caseId: string;
  reporterName?: string;
  reporterPhone: string;
  reporterEmail?: string;
  reporterAddress?: string;
  reporterRelation?: string;
  exactLocation: string;
  landmark?: string;
  area: string;
  city: string;
  state: string;
  pincode?: string;
  locationType: string;
  gpsCoordinates?: string;
  dateFound: string;
  timeFound: string;
  approximateDeathTime?: string;
  gender: string;
  approximateAge?: string;
  height?: string;
  weight?: string;
  complexion?: string;
  hairColor?: string;
  eyeColor?: string;
  tattoos?: string;
  scars?: string;
  birthmarks?: string;
  jewelry?: string;
  clothing?: string;
  personalBelongings?: string;
  bodyCondition: string;
  visibleInjuries?: string;
  causeOfDeathSuspected?: string;
  policeInformed: boolean;
  policeStationName?: string;
  firNumber?: string;
  hospitalName?: string;
  postMortemDone: boolean;
  identityDocumentsFound: boolean;
  documentDetails?: string;
  suspectedIdentity?: string;
  familyContacted: boolean;
  additionalNotes?: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
}

const statusConfig = {
  received: { icon: Package, color: 'blue', label: 'Received' },
  under_investigation: { icon: Clock, color: 'yellow', label: 'Under Investigation' },
  police_notified: { icon: AlertCircle, color: 'orange', label: 'Police Notified' },
  in_progress: { icon: Clock, color: 'purple', label: 'In Progress' },
  cremation_completed: { icon: CheckCircle, color: 'green', label: 'Cremation Completed' },
  closed: { icon: XCircle, color: 'gray', label: 'Closed' }
};

export default function BodyReportsPage() {
  const [reports, setReports] = useState<BodyReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedReport, setSelectedReport] = useState<BodyReport | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/body-reports`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setReports(data.reports || []);
      }
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (reportId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/body-reports/${reportId}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchReports();
        setShowUpdateModal(false);
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const bulkUpdateStatus = async (reportIds: string[], newStatus: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const promises = reportIds.map(id => 
        fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/body-reports/${id}/status`, {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: newStatus }),
        })
      );

      await Promise.all(promises);
      fetchReports();
      setSelectedReports([]);
      setShowBulkModal(false);
      alert(`Successfully updated ${reportIds.length} reports`);
    } catch (error) {
      console.error('Failed to bulk update reports:', error);
      alert('Failed to update reports');
    }
  };

  const toggleReportSelection = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const selectAllReports = () => {
    if (selectedReports.length === paginatedReports.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(paginatedReports.map(r => r._id));
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reporterName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || report.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter) {
      const filterDate = new Date(dateFilter);
      const reportDate = new Date(report.createdAt);
      matchesDate = reportDate >= filterDate;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReports = filteredReports.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading body reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Body Reports</h1>
          <p className="text-sm text-gray-600 mt-1">Manage and track all body report cases</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by case ID, reporter, or city..."
              className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="received">Received</option>
            <option value="under_investigation">Under Investigation</option>
            <option value="police_notified">Police Notified</option>
            <option value="in_progress">In Progress</option>
            <option value="cremation_completed">Cremation Completed</option>
            <option value="closed">Closed</option>
          </select>
          <div className="text-sm text-gray-600 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            {filteredReports.length} of {reports.length} reports
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Case ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reporter
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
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
              {paginatedReports.map((report) => {
                const statusInfo = statusConfig[report.status as keyof typeof statusConfig];
                const StatusIcon = statusInfo?.icon || Package;
                
                return (
                  <tr key={report._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{report.caseId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{report.reporterName || 'Anonymous'}</div>
                      <div className="text-sm text-gray-500">{report.reporterPhone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{report.city}</div>
                      <div className="text-sm text-gray-500">{report.state}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        statusInfo?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                        statusInfo?.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        statusInfo?.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                        statusInfo?.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                        statusInfo?.color === 'green' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusInfo?.label || report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedReport(report);
                          setShowDetailsModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900 mr-3"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedReport(report);
                          setShowUpdateModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900"
                        title="Update Status"
                      >
                        <Edit className="h-4 w-4" />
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
          totalItems={filteredReports.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Body Report Details - {selectedReport.caseId}
              </h3>
            </div>
            <div className="p-6 space-y-6">
              {/* Reporter Information */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Reporter Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Name:</span> {selectedReport.reporterName || 'Anonymous'}</p>
                  <p><span className="font-medium">Phone:</span> {selectedReport.reporterPhone}</p>
                  <p><span className="font-medium">Email:</span> {selectedReport.reporterEmail || 'Not provided'}</p>
                  <p><span className="font-medium">Relation:</span> {selectedReport.reporterRelation?.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'Not specified'}</p>
                </div>
              </div>

              {/* Location Details */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Location Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Exact Location:</span> {selectedReport.exactLocation}</p>
                  <p><span className="font-medium">Landmark:</span> {selectedReport.landmark || 'Not provided'}</p>
                  <p><span className="font-medium">Area:</span> {selectedReport.area}</p>
                  <p><span className="font-medium">City:</span> {selectedReport.city}</p>
                  <p><span className="font-medium">State:</span> {selectedReport.state}</p>
                  <p><span className="font-medium">Pincode:</span> {selectedReport.pincode || 'Not provided'}</p>
                  <p><span className="font-medium">Location Type:</span> {selectedReport.locationType?.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                  {selectedReport.gpsCoordinates && (
                    <p><span className="font-medium">GPS Coordinates:</span> {selectedReport.gpsCoordinates}</p>
                  )}
                </div>
              </div>

              {/* Time Details */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Time Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <p><span className="font-medium">Date Found:</span> {new Date(selectedReport.dateFound).toLocaleDateString('en-IN')}</p>
                  <p><span className="font-medium">Time Found:</span> {selectedReport.timeFound}</p>
                  <p><span className="font-medium">Approximate Death Time:</span> {selectedReport.approximateDeathTime || 'Unknown'}</p>
                </div>
              </div>

              {/* Body Details */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Physical Description</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Gender:</span> {selectedReport.gender?.replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                  <p><span className="font-medium">Approximate Age:</span> {selectedReport.approximateAge || 'Unknown'}</p>
                  <p><span className="font-medium">Height:</span> {selectedReport.height || 'Not recorded'}</p>
                  <p><span className="font-medium">Weight:</span> {selectedReport.weight || 'Not recorded'}</p>
                  <p><span className="font-medium">Complexion:</span> {selectedReport.complexion || 'Not recorded'}</p>
                  <p><span className="font-medium">Hair Color:</span> {selectedReport.hairColor || 'Not recorded'}</p>
                  <p><span className="font-medium">Eye Color:</span> {selectedReport.eyeColor || 'Not recorded'}</p>
                  <p><span className="font-medium">Body Condition:</span> {selectedReport.bodyCondition?.replace(/\b\w/g, (l: string) => l.toUpperCase())}</p>
                </div>
              </div>

              {/* Identification Details */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Identification & Belongings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Clothing:</span> {selectedReport.clothing || 'Not described'}</p>
                  <p><span className="font-medium">Personal Belongings:</span> {selectedReport.personalBelongings || 'None found'}</p>
                  <p><span className="font-medium">Jewelry:</span> {selectedReport.jewelry || 'None found'}</p>
                  <p><span className="font-medium">Tattoos:</span> {selectedReport.tattoos || 'None visible'}</p>
                  <p><span className="font-medium">Scars:</span> {selectedReport.scars || 'None visible'}</p>
                  <p><span className="font-medium">Birthmarks:</span> {selectedReport.birthmarks || 'None visible'}</p>
                  <p><span className="font-medium">Suspected Identity:</span> {selectedReport.suspectedIdentity || 'Unknown'}</p>
                  <p><span className="font-medium">Identity Documents:</span> {selectedReport.identityDocumentsFound ? 'Found' : 'Not found'}</p>
                </div>
                {selectedReport.documentDetails && (
                  <div className="mt-3">
                    <p className="text-sm"><span className="font-medium">Document Details:</span></p>
                    <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded mt-1">{selectedReport.documentDetails}</p>
                  </div>
                )}
              </div>

              {/* Authority Information */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Authority Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p><span className="font-medium">Police Informed:</span> {selectedReport.policeInformed ? 'Yes' : 'No'}</p>
                  {selectedReport.policeStationName && (
                    <p><span className="font-medium">Police Station:</span> {selectedReport.policeStationName}</p>
                  )}
                  {selectedReport.firNumber && (
                    <p><span className="font-medium">FIR Number:</span> {selectedReport.firNumber}</p>
                  )}
                  {selectedReport.hospitalName && (
                    <p><span className="font-medium">Hospital:</span> {selectedReport.hospitalName}</p>
                  )}
                  <p><span className="font-medium">Post Mortem Done:</span> {selectedReport.postMortemDone ? 'Yes' : 'No'}</p>
                  <p><span className="font-medium">Family Contacted:</span> {selectedReport.familyContacted ? 'Yes' : 'No'}</p>
                </div>
              </div>

              {/* Medical Information */}
              {(selectedReport.visibleInjuries || selectedReport.causeOfDeathSuspected) && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Medical Information</h4>
                  <div className="text-sm space-y-2">
                    {selectedReport.visibleInjuries && (
                      <p><span className="font-medium">Visible Injuries:</span> {selectedReport.visibleInjuries}</p>
                    )}
                    {selectedReport.causeOfDeathSuspected && (
                      <p><span className="font-medium">Suspected Cause of Death:</span> {selectedReport.causeOfDeathSuspected}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Notes */}
              {selectedReport.additionalNotes && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Additional Notes</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedReport.additionalNotes}
                  </p>
                </div>
              )}

              {/* Case Status */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Case Status</h4>
                <div className="flex items-center space-x-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    statusConfig[selectedReport.status as keyof typeof statusConfig]?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                    statusConfig[selectedReport.status as keyof typeof statusConfig]?.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                    statusConfig[selectedReport.status as keyof typeof statusConfig]?.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                    statusConfig[selectedReport.status as keyof typeof statusConfig]?.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                    statusConfig[selectedReport.status as keyof typeof statusConfig]?.color === 'green' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {statusConfig[selectedReport.status as keyof typeof statusConfig]?.label || selectedReport.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    Reported on {new Date(selectedReport.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedReport(null);
                  setShowUpdateModal(true);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Update Status
              </button>
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedReport(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {showUpdateModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Update Status - {selectedReport.caseId}
            </h3>
            <div className="space-y-3">
              {Object.entries(statusConfig).map(([status, config]) => (
                <button
                  key={status}
                  onClick={() => updateStatus(selectedReport._id, status)}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                    selectedReport.status === status
                      ? 'border-gray-500 bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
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
                onClick={() => setShowUpdateModal(false)}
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