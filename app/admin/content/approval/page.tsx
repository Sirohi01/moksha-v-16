'use client';
import { useState, useEffect } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  MessageSquare,
  Calendar,
  Filter,
  Search,
  AlertTriangle
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { getUserRole } from '@/lib/roles';
import type { ContentApproval, PageContent } from '@/lib/content';

export default function ContentApprovalPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [pendingApprovals, setPendingApprovals] = useState<ContentApproval[]>([]);
  const [selectedApproval, setSelectedApproval] = useState<ContentApproval | null>(null);
  const [reviewComment, setReviewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadPendingApprovals();
  }, []);

  const loadPendingApprovals = async () => {
    setLoading(true);
    try {
      // Mock pending approvals data
      const mockApprovals: ContentApproval[] = [
        {
          id: 'approval-1',
          contentId: 'homepage-v2',
          contentType: 'page',
          status: 'pending',
          requestedBy: 'content_manager',
          requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
          comments: 'Updated hero section with new messaging',
          changes: [
            {
              field: 'hero.heading',
              oldValue: 'Liberation Through Service',
              newValue: 'Compassionate Service for All',
              timestamp: new Date()
            }
          ]
        },
        {
          id: 'approval-2',
          contentId: 'about-page-v3',
          contentType: 'page',
          status: 'pending',
          requestedBy: 'content_manager',
          requestedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
          comments: 'Added new mission statement and updated statistics',
          changes: [
            {
              field: 'mission.description',
              oldValue: 'Old mission text',
              newValue: 'New comprehensive mission statement',
              timestamp: new Date()
            }
          ]
        }
      ];
      
      setPendingApprovals(mockApprovals);
    } catch (error) {
      console.error('Failed to load pending approvals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (approvalId: string, decision: 'approved' | 'rejected') => {
    try {
      const approval = pendingApprovals.find(a => a.id === approvalId);
      if (!approval) return;

      const updatedApproval: ContentApproval = {
        ...approval,
        status: decision,
        reviewedBy: currentUser?.id || 'unknown',
        reviewedAt: new Date(),
        comments: reviewComment || approval.comments
      };

      setPendingApprovals(prev => 
        prev.map(a => a.id === approvalId ? updatedApproval : a)
      );

      if (currentUser) {
        await logActivity(currentUser, decision, 'content_approval', {
          approvalId,
          contentId: approval.contentId,
          decision
        });
      }

      setSelectedApproval(null);
      setReviewComment('');
      
      alert(`Content ${decision} successfully!`);
    } catch (error) {
      console.error('Failed to process approval:', error);
      alert('Failed to process approval. Please try again.');
    }
  };

  const canApproveContent = () => {
    const userRole = getUserRole(currentUser?.role || '');
    return userRole && ['super_admin', 'admin'].includes(userRole.name);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading pending approvals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
            <Users className="w-8 h-8 text-saffron-600" />
            Content Approval
          </h1>
          <p className="text-stone-600 mt-1">
            Review and approve pending content changes
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm text-stone-600">
            {pendingApprovals.filter(a => a.status === 'pending').length} pending
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Pending Review</p>
              <p className="text-2xl font-bold text-stone-900">
                {pendingApprovals.filter(a => a.status === 'pending').length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Approved Today</p>
              <p className="text-2xl font-bold text-stone-900">
                {pendingApprovals.filter(a => 
                  a.status === 'approved' && 
                  a.reviewedAt && 
                  new Date(a.reviewedAt).toDateString() === new Date().toDateString()
                ).length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Rejected Today</p>
              <p className="text-2xl font-bold text-stone-900">
                {pendingApprovals.filter(a => 
                  a.status === 'rejected' && 
                  a.reviewedAt && 
                  new Date(a.reviewedAt).toDateString() === new Date().toDateString()
                ).length}
              </p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">Pending Approvals</h3>
        </div>
        
        {pendingApprovals.filter(a => a.status === 'pending').length === 0 ? (
          <div className="p-12 text-center text-stone-500">
            <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">All caught up!</p>
            <p>No pending content approvals at the moment.</p>
          </div>
        ) : (
          <div className="divide-y divide-stone-200">
            {pendingApprovals.filter(a => a.status === 'pending').map((approval) => (
              <div key={approval.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-stone-900">
                        {approval.contentType === 'page' ? 'Page Content' : 'Section'} Update
                      </h4>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                        Pending
                      </span>
                    </div>
                    
                    <p className="text-sm text-stone-600 mb-2">
                      Content ID: {approval.contentId}
                    </p>
                    
                    {approval.comments && (
                      <p className="text-sm text-stone-700 mb-3 bg-stone-50 p-3 rounded-lg">
                        "{approval.comments}"
                      </p>
                    )}
                    
                    <div className="flex items-center gap-4 text-xs text-stone-500">
                      <span>Requested by {approval.requestedBy}</span>
                      <span>{new Date(approval.requestedAt).toLocaleString()}</span>
                      <span>{approval.changes.length} change{approval.changes.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => setSelectedApproval(approval)}
                      className="flex items-center gap-2 px-3 py-2 text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {selectedApproval && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-stone-200">
              <h3 className="text-lg font-semibold text-stone-900">Review Content Changes</h3>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Content Info */}
              <div>
                <h4 className="font-medium text-stone-900 mb-2">Content Information</h4>
                <div className="bg-stone-50 p-4 rounded-lg space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Content ID:</span>
                    <span className="text-stone-900">{selectedApproval.contentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Type:</span>
                    <span className="text-stone-900">{selectedApproval.contentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Requested by:</span>
                    <span className="text-stone-900">{selectedApproval.requestedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Requested at:</span>
                    <span className="text-stone-900">{new Date(selectedApproval.requestedAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Changes */}
              <div>
                <h4 className="font-medium text-stone-900 mb-2">Changes Made</h4>
                <div className="space-y-3">
                  {selectedApproval.changes.map((change, index) => (
                    <div key={index} className="border border-stone-200 rounded-lg p-4">
                      <p className="font-medium text-stone-900 mb-2">{change.field}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-red-600 font-medium mb-1">OLD VALUE</p>
                          <p className="text-sm text-stone-700 bg-red-50 p-2 rounded">
                            {change.oldValue}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-green-600 font-medium mb-1">NEW VALUE</p>
                          <p className="text-sm text-stone-700 bg-green-50 p-2 rounded">
                            {change.newValue}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comments */}
              {selectedApproval.comments && (
                <div>
                  <h4 className="font-medium text-stone-900 mb-2">Request Comments</h4>
                  <p className="text-sm text-stone-700 bg-stone-50 p-3 rounded-lg">
                    {selectedApproval.comments}
                  </p>
                </div>
              )}

              {/* Review Comment */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Review Comment (Optional)
                </label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Add your review comments..."
                />
              </div>
            </div>

            <div className="p-6 border-t border-stone-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedApproval(null);
                  setReviewComment('');
                }}
                className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
              
              {canApproveContent() && (
                <>
                  <button
                    onClick={() => handleApproval(selectedApproval.id, 'rejected')}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApproval(selectedApproval.id, 'approved')}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}