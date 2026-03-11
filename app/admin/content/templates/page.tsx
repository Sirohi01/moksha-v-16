'use client';
import { useState, useEffect } from 'react';
import { 
  Copy, 
  Plus, 
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Download,
  Upload,
  FileText,
  Image as ImageIcon,
  BarChart3,
  MessageSquare
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { CONTENT_BLOCK_TEMPLATES } from '@/lib/content';
import type { ContentTemplate } from '@/lib/content';

export default function ContentTemplatesPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [templates, setTemplates] = useState<ContentTemplate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<ContentTemplate | null>(null);
  const [loading, setLoading] = useState(true);

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    description: '',
    category: 'block' as 'page' | 'section' | 'block',
    template: {}
  });

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      // Mock templates data
      const mockTemplates: ContentTemplate[] = [
        {
          id: 'hero-template',
          name: 'Hero Section',
          description: 'Standard hero section with heading, description, and CTA',
          category: 'section',
          template: {
            type: 'section',
            blocks: [
              {
                type: 'text',
                content: {
                  heading: 'Your Compelling Headline',
                  description: 'A brief description that captures attention and explains your value proposition.',
                  ctaText: 'Get Started',
                  ctaLink: '/get-started'
                }
              }
            ]
          },
          isActive: true,
          createdBy: 'admin',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        },
        {
          id: 'stats-template',
          name: 'Statistics Block',
          description: 'Display key statistics with icons and labels',
          category: 'block',
          template: CONTENT_BLOCK_TEMPLATES.stats,
          isActive: true,
          createdBy: 'content_manager',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
        },
        {
          id: 'about-page-template',
          name: 'About Page',
          description: 'Complete about page with hero, mission, and team sections',
          category: 'page',
          template: {
            sections: [
              {
                name: 'hero',
                blocks: [
                  {
                    type: 'text',
                    content: {
                      heading: 'About Us',
                      description: 'Learn about our mission and values'
                    }
                  }
                ]
              },
              {
                name: 'mission',
                blocks: [
                  {
                    type: 'text',
                    content: {
                      heading: 'Our Mission',
                      description: 'We are dedicated to making a positive impact...'
                    }
                  }
                ]
              }
            ]
          },
          isActive: true,
          createdBy: 'admin',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
        }
      ];
      
      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTemplate = async () => {
    try {
      const template: ContentTemplate = {
        id: `template-${Date.now()}`,
        name: newTemplate.name,
        description: newTemplate.description,
        category: newTemplate.category,
        template: newTemplate.template,
        isActive: true,
        createdBy: currentUser?.id || 'unknown',
        createdAt: new Date()
      };

      setTemplates(prev => [...prev, template]);

      if (currentUser) {
        await logActivity(currentUser, 'create', 'content_template', { templateId: template.id });
      }

      setNewTemplate({
        name: '',
        description: '',
        category: 'block',
        template: {}
      });
      setShowCreateModal(false);
    } catch (error) {
      console.error('Failed to create template:', error);
    }
  };

  const handleDeleteTemplate = async (templateId: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;

    try {
      setTemplates(prev => prev.filter(t => t.id !== templateId));

      if (currentUser) {
        await logActivity(currentUser, 'delete', 'content_template', { templateId });
      }
    } catch (error) {
      console.error('Failed to delete template:', error);
    }
  };

  const handleDuplicateTemplate = async (template: ContentTemplate) => {
    try {
      const duplicated: ContentTemplate = {
        ...template,
        id: `template-${Date.now()}`,
        name: `${template.name} (Copy)`,
        createdBy: currentUser?.id || 'unknown',
        createdAt: new Date()
      };

      setTemplates(prev => [...prev, duplicated]);

      if (currentUser) {
        await logActivity(currentUser, 'duplicate', 'content_template', { 
          originalId: template.id,
          newId: duplicated.id 
        });
      }
    } catch (error) {
      console.error('Failed to duplicate template:', error);
    }
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || template.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'page': return FileText;
      case 'section': return BarChart3;
      case 'block': return MessageSquare;
      default: return Copy;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'page': return 'bg-blue-100 text-blue-800';
      case 'section': return 'bg-green-100 text-green-800';
      case 'block': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading templates...</p>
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
            <Copy className="w-8 h-8 text-saffron-600" />
            Content Templates
          </h1>
          <p className="text-stone-600 mt-1">
            Create and manage reusable content templates
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Template
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Total Templates</p>
              <p className="text-2xl font-bold text-stone-900">{templates.length}</p>
            </div>
            <Copy className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Page Templates</p>
              <p className="text-2xl font-bold text-stone-900">
                {templates.filter(t => t.category === 'page').length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Section Templates</p>
              <p className="text-2xl font-bold text-stone-900">
                {templates.filter(t => t.category === 'section').length}
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Block Templates</p>
              <p className="text-2xl font-bold text-stone-900">
                {templates.filter(t => t.category === 'block').length}
              </p>
            </div>
            <MessageSquare className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            <option value="">All Categories</option>
            <option value="page">Page Templates</option>
            <option value="section">Section Templates</option>
            <option value="block">Block Templates</option>
          </select>

          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('');
            }}
            className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const IconComponent = getCategoryIcon(template.category);
          
          return (
            <div key={template.id} className="bg-white rounded-xl border border-stone-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-saffron-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">{template.name}</h3>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${getCategoryColor(template.category)}`}>
                      {template.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleDuplicateTemplate(template)}
                    className="p-2 text-stone-400 hover:text-blue-600 transition-colors"
                    title="Duplicate"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditingTemplate(template)}
                    className="p-2 text-stone-400 hover:text-saffron-600 transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteTemplate(template.id)}
                    className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-stone-600 text-sm mb-4">{template.description}</p>
              
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>By {template.createdBy}</span>
                <span>{new Date(template.createdAt).toLocaleDateString()}</span>
              </div>
              
              <div className="mt-4 pt-4 border-t border-stone-200">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-saffron-600 border border-saffron-300 rounded-lg hover:bg-saffron-50 transition-colors">
                  <Eye className="w-4 h-4" />
                  Use Template
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 text-stone-500">
          <Copy className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium mb-2">No templates found</p>
          <p>Create your first template to get started</p>
        </div>
      )}

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Create New Template</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Template name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Description</label>
                <textarea
                  value={newTemplate.description}
                  onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Describe what this template is for..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Category</label>
                <select
                  value={newTemplate.category}
                  onChange={(e) => setNewTemplate({ ...newTemplate, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                >
                  <option value="block">Block Template</option>
                  <option value="section">Section Template</option>
                  <option value="page">Page Template</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTemplate}
                className="flex-1 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
              >
                Create Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}