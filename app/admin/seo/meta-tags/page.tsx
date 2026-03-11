'use client';
import { useState, useEffect } from 'react';
import { 
  Settings, 
  Plus, 
  Edit,
  Trash2,
  Globe,
  AlertTriangle,
  CheckCircle,
  Info,
  X
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { DEFAULT_META_TAGS, calculateSEOScore, analyzeSEOIssues } from '@/lib/seo';
import type { MetaTag, SEOIssue } from '@/lib/seo';

export default function MetaTagsManagementPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [metaTags, setMetaTags] = useState<Record<string, MetaTag>>({});
  const [selectedPage, setSelectedPage] = useState<string>('/');
  const [editingTag, setEditingTag] = useState<MetaTag | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [newTag, setNewTag] = useState<Partial<MetaTag>>({
    page: '',
    title: '',
    description: '',
    keywords: [],
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    canonicalUrl: '',
    robots: 'index, follow'
  });

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadMetaTags();
  }, []);

  const loadMetaTags = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/seo/meta-tags', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          const metaTagsMap: Record<string, MetaTag> = {};
          data.metaTags.forEach((tag: MetaTag) => {
            metaTagsMap[tag.page] = {
              ...tag,
              lastUpdated: new Date(tag.lastUpdated),
            };
          });
          setMetaTags(metaTagsMap);
        }
      } else {
        // Fallback to default meta tags
        const mockMetaTags: Record<string, MetaTag> = {
          '/': {
            id: 'homepage',
            page: '/',
            title: DEFAULT_META_TAGS.homepage.title!,
            description: DEFAULT_META_TAGS.homepage.description!,
            keywords: DEFAULT_META_TAGS.homepage.keywords!,
            ogTitle: DEFAULT_META_TAGS.homepage.title!,
            ogDescription: DEFAULT_META_TAGS.homepage.description!,
            ogImage: '/og-image.jpg',
            canonicalUrl: 'https://mokshaseva.org/',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'system'
          },
          '/about': {
            id: 'about',
            page: '/about',
            title: DEFAULT_META_TAGS.about.title!,
            description: DEFAULT_META_TAGS.about.description!,
            keywords: DEFAULT_META_TAGS.about.keywords!,
            canonicalUrl: 'https://mokshaseva.org/about',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'system'
          }
        };
        setMetaTags(mockMetaTags);
      }
    } catch (error) {
      console.error('Failed to load meta tags:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMetaTag = async (metaTag: MetaTag) => {
    setSaving(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/seo/meta-tags', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          page: metaTag.page,
          title: metaTag.title,
          description: metaTag.description,
          keywords: metaTag.keywords,
          ogTitle: metaTag.ogTitle,
          ogDescription: metaTag.ogDescription,
          ogImage: metaTag.ogImage,
          canonicalUrl: metaTag.canonicalUrl,
          robots: metaTag.robots
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setMetaTags(prev => ({
          ...prev,
          [metaTag.page]: {
            ...data.metaTag,
            lastUpdated: new Date(data.metaTag.lastUpdated),
            updatedBy: data.metaTag.updatedBy
          }
        }));

        if (currentUser) {
          await logActivity(currentUser, 'update', 'meta_tags', { page: metaTag.page });
        }

        setEditingTag(null);
        setShowAddModal(false);
        alert('Meta tags saved successfully!');
      } else {
        alert(data.message || 'Failed to save meta tags');
      }
    } catch (error) {
      console.error('Failed to save meta tags:', error);
      alert('Failed to save meta tags. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMetaTag = async (page: string) => {
    if (!confirm('Are you sure you want to delete these meta tags?')) return;

    try {
      setMetaTags(prev => {
        const updated = { ...prev };
        delete updated[page];
        return updated;
      });

      if (currentUser) {
        await logActivity(currentUser, 'delete', 'meta_tags', { page });
      }
    } catch (error) {
      console.error('Failed to delete meta tags:', error);
    }
  };

  const getPageSEOScore = (page: string): number => {
    const metaTag = metaTags[page];
    if (!metaTag) return 0;
    return calculateSEOScore('', metaTag);
  };

  const getPageIssues = (page: string): SEOIssue[] => {
    const metaTag = metaTags[page];
    if (!metaTag) return [];
    return analyzeSEOIssues('', metaTag);
  };

  const currentMetaTag = metaTags[selectedPage];
  const seoScore = currentMetaTag ? getPageSEOScore(selectedPage) : 0;
  const issues = currentMetaTag ? getPageIssues(selectedPage) : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading meta tags...</p>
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
            <Settings className="w-8 h-8 text-saffron-600" />
            Meta Tags Management
          </h1>
          <p className="text-stone-600 mt-1">
            Manage SEO meta tags for all pages
          </p>
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Meta Tags
        </button>
      </div>

      {/* Page Selector */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <div className="flex items-center gap-4">
          <Globe className="w-5 h-5 text-stone-500" />
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="flex-1 px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            {Object.keys(metaTags).map(page => (
              <option key={page} value={page}>
                {page === '/' ? 'Homepage' : page}
              </option>
            ))}
          </select>
          
          {currentMetaTag && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  seoScore >= 80 ? 'bg-green-500' : 
                  seoScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm font-medium">SEO Score: {seoScore}/100</span>
              </div>
              
              <button
                onClick={() => setEditingTag(currentMetaTag)}
                className="flex items-center gap-2 px-3 py-2 text-saffron-600 border border-saffron-300 rounded-lg hover:bg-saffron-50 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Current Meta Tags Display */}
      {currentMetaTag && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Meta Tags Info */}
          <div className="bg-white p-6 rounded-xl border border-stone-200">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Current Meta Tags</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Title</label>
                <p className="text-stone-900 bg-stone-50 p-3 rounded-lg">{currentMetaTag.title}</p>
                <p className="text-xs text-stone-500 mt-1">Length: {currentMetaTag.title.length} characters</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                <p className="text-stone-900 bg-stone-50 p-3 rounded-lg">{currentMetaTag.description}</p>
                <p className="text-xs text-stone-500 mt-1">Length: {currentMetaTag.description.length} characters</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Keywords</label>
                <div className="flex flex-wrap gap-2">
                  {currentMetaTag.keywords.map((keyword, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SEO Issues */}
          <div className="bg-white p-6 rounded-xl border border-stone-200">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">SEO Analysis</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                <span className="font-medium text-stone-900">SEO Score</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-stone-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        seoScore >= 80 ? 'bg-green-500' : 
                        seoScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${seoScore}%` }}
                    ></div>
                  </div>
                  <span className="font-bold text-stone-900">{seoScore}/100</span>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-stone-900 mb-2">Issues Found</h4>
                {issues.length === 0 ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">No issues found</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {issues.map((issue, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-stone-50 rounded">
                        {issue.type === 'error' ? (
                          <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                        ) : issue.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-500 mt-0.5" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-stone-900">{issue.message}</p>
                          <p className="text-xs text-stone-600">{issue.suggestion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meta Tags List */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900">All Pages</h3>
        </div>
        
        <div className="divide-y divide-stone-200">
          {Object.entries(metaTags).map(([page, metaTag]) => {
            const score = getPageSEOScore(page);
            const pageIssues = getPageIssues(page);
            
            return (
              <div key={page} className="p-4 hover:bg-stone-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-stone-900">
                        {page === '/' ? 'Homepage' : page}
                      </h4>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          score >= 80 ? 'bg-green-500' : 
                          score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-sm text-stone-600">{score}/100</span>
                      </div>
                      {pageIssues.length > 0 && (
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                          {pageIssues.length} issue{pageIssues.length !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-stone-600 truncate">{metaTag.title}</p>
                    <p className="text-xs text-stone-500 mt-1">
                      Updated {new Date(metaTag.lastUpdated).toLocaleDateString()} by {metaTag.updatedBy}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingTag(metaTag)}
                      className="p-2 text-stone-400 hover:text-saffron-600 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteMetaTag(page)}
                      className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Modal */}
      {editingTag && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-stone-900">Edit Meta Tags</h3>
                <button
                  onClick={() => setEditingTag(null)}
                  className="p-1 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Page Path</label>
                <input
                  type="text"
                  value={editingTag.page}
                  disabled
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-stone-50 text-stone-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={editingTag.title}
                  onChange={(e) => setEditingTag({ ...editingTag, title: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Page title (50-60 characters recommended)"
                />
                <p className="text-xs text-stone-500 mt-1">Length: {editingTag.title.length} characters</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Description *</label>
                <textarea
                  value={editingTag.description}
                  onChange={(e) => setEditingTag({ ...editingTag, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Meta description (150-160 characters recommended)"
                />
                <p className="text-xs text-stone-500 mt-1">Length: {editingTag.description.length} characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Keywords</label>
                <input
                  type="text"
                  value={editingTag.keywords.join(', ')}
                  onChange={(e) => setEditingTag({ 
                    ...editingTag, 
                    keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k) 
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Comma-separated keywords"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Open Graph Title</label>
                <input
                  type="text"
                  value={editingTag.ogTitle || ''}
                  onChange={(e) => setEditingTag({ ...editingTag, ogTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Title for social media sharing"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Open Graph Description</label>
                <textarea
                  value={editingTag.ogDescription || ''}
                  onChange={(e) => setEditingTag({ ...editingTag, ogDescription: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Description for social media sharing"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Canonical URL</label>
                <input
                  type="url"
                  value={editingTag.canonicalUrl || ''}
                  onChange={(e) => setEditingTag({ ...editingTag, canonicalUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="https://example.com/page"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Robots</label>
                <select
                  value={editingTag.robots}
                  onChange={(e) => setEditingTag({ ...editingTag, robots: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                >
                  <option value="index, follow">Index, Follow</option>
                  <option value="noindex, follow">No Index, Follow</option>
                  <option value="index, nofollow">Index, No Follow</option>
                  <option value="noindex, nofollow">No Index, No Follow</option>
                </select>
              </div>
            </div>
            
            <div className="p-6 border-t border-stone-200 flex justify-end gap-3">
              <button
                onClick={() => setEditingTag(null)}
                className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSaveMetaTag(editingTag)}
                disabled={saving}
                className="px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-stone-900">Add New Meta Tags</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Page Path *</label>
                <input
                  type="text"
                  value={newTag.page || ''}
                  onChange={(e) => setNewTag({ ...newTag, page: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="/page-path"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={newTag.title || ''}
                  onChange={(e) => setNewTag({ ...newTag, title: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Page title (50-60 characters recommended)"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Description *</label>
                <textarea
                  value={newTag.description || ''}
                  onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Meta description (150-160 characters recommended)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Keywords</label>
                <input
                  type="text"
                  value={Array.isArray(newTag.keywords) ? newTag.keywords.join(', ') : ''}
                  onChange={(e) => setNewTag({ 
                    ...newTag, 
                    keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k) 
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Comma-separated keywords"
                />
              </div>
            </div>
            
            <div className="p-6 border-t border-stone-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newTag.page && newTag.title && newTag.description) {
                    const metaTag: MetaTag = {
                      id: Date.now().toString(),
                      page: newTag.page,
                      title: newTag.title,
                      description: newTag.description,
                      keywords: newTag.keywords || [],
                      ogTitle: newTag.ogTitle || newTag.title,
                      ogDescription: newTag.ogDescription || newTag.description,
                      ogImage: newTag.ogImage || '',
                      canonicalUrl: newTag.canonicalUrl || '',
                      robots: newTag.robots || 'index, follow',
                      lastUpdated: new Date(),
                      updatedBy: currentUser?.username || 'admin'
                    };
                    handleSaveMetaTag(metaTag);
                    setNewTag({
                      page: '',
                      title: '',
                      description: '',
                      keywords: [],
                      ogTitle: '',
                      ogDescription: '',
                      ogImage: '',
                      canonicalUrl: '',
                      robots: 'index, follow'
                    });
                  }
                }}
                disabled={saving || !newTag.page || !newTag.title || !newTag.description}
                className="px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Adding...' : 'Add Meta Tags'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}