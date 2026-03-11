'use client';
import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Eye, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Move,
  Settings,
  Image as ImageIcon,
  Type,
  BarChart3,
  MessageSquare,
  HelpCircle,
  Play
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { DEFAULT_HOMEPAGE_CONTENT, validateContentBlock, CONTENT_BLOCK_TEMPLATES } from '@/lib/content';
import type { PageContent, ContentBlock, ContentSection } from '@/lib/content';

export default function ContentEditorPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [content, setContent] = useState<PageContent>(DEFAULT_HOMEPAGE_CONTENT);
  const [selectedSection, setSelectedSection] = useState<string>('');
  const [selectedBlock, setSelectedBlock] = useState<string>('');
  const [showBlockTypes, setShowBlockTypes] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    
    // Get page ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const pageId = urlParams.get('id');
    const pageName = urlParams.get('page');
    
    if (pageId || pageName) {
      loadContentFromAPI(pageId, pageName);
    } else {
      // Default to homepage content
      setContent(DEFAULT_HOMEPAGE_CONTENT);
    }
  }, []);

  const loadContentFromAPI = async (contentId?: string | null, pageName?: string | null) => {
    try {
      const token = localStorage.getItem('adminToken');
      let url = '/api/content/pages';
      
      if (contentId) {
        url += `?id=${contentId}`;
      } else if (pageName) {
        url += `?page=${pageName}`;
      }
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          if (data.content) {
            // Single content item
            setContent({
              ...data.content,
              updatedAt: new Date(data.content.updatedAt),
              createdAt: new Date(data.content.createdAt)
            });
          } else if (data.contents && data.contents.length > 0) {
            // Multiple contents, take the first one
            const contentItem = data.contents[0];
            setContent({
              ...contentItem,
              updatedAt: new Date(contentItem.updatedAt),
              createdAt: new Date(contentItem.createdAt)
            });
          }
        }
      }
    } catch (error) {
      console.error('Failed to load content:', error);
    }
  };

  const blockTypeIcons = {
    text: Type,
    image: ImageIcon,
    video: Play,
    gallery: ImageIcon,
    cta: MessageSquare,
    stats: BarChart3,
    testimonial: MessageSquare,
    faq: HelpCircle
  };

  const addSection = () => {
    const newSection: ContentSection = {
      id: `section-${Date.now()}`,
      name: `section-${content.sections.length + 1}`,
      title: `New Section ${content.sections.length + 1}`,
      order: content.sections.length + 1,
      isActive: true,
      blocks: []
    };

    setContent(prev => ({
      ...prev,
      sections: [...prev.sections, newSection],
      updatedAt: new Date(),
      updatedBy: currentUser?.id || 'unknown'
    }));
  };

  const addBlock = (sectionId: string, blockType: ContentBlock['type']) => {
    const newBlock: ContentBlock = {
      id: `block-${Date.now()}`,
      type: blockType,
      title: `New ${blockType} Block`,
      order: 1,
      isActive: true,
      content: { ...CONTENT_BLOCK_TEMPLATES[blockType] },
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: currentUser?.id || 'unknown',
      updatedBy: currentUser?.id || 'unknown'
    };

    setContent(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? { ...section, blocks: [...section.blocks, newBlock] }
          : section
      ),
      updatedAt: new Date(),
      updatedBy: currentUser?.id || 'unknown'
    }));

    setShowBlockTypes(null);
  };

  const updateBlock = (sectionId: string, blockId: string, updates: Partial<ContentBlock>) => {
    setContent(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? {
              ...section,
              blocks: section.blocks.map(block => 
                block.id === blockId 
                  ? { ...block, ...updates, updatedAt: new Date(), updatedBy: currentUser?.id || 'unknown' }
                  : block
              )
            }
          : section
      ),
      updatedAt: new Date(),
      updatedBy: currentUser?.id || 'unknown'
    }));
  };

  const deleteBlock = (sectionId: string, blockId: string) => {
    if (!confirm('Are you sure you want to delete this block?')) return;

    setContent(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? { ...section, blocks: section.blocks.filter(block => block.id !== blockId) }
          : section
      ),
      updatedAt: new Date(),
      updatedBy: currentUser?.id || 'unknown'
    }));
  };

  const deleteSection = (sectionId: string) => {
    if (!confirm('Are you sure you want to delete this section and all its blocks?')) return;

    setContent(prev => ({
      ...prev,
      sections: prev.sections.filter(section => section.id !== sectionId),
      updatedAt: new Date(),
      updatedBy: currentUser?.id || 'unknown'
    }));
  };

  const saveContent = async () => {
    setSaving(true);
    try {
      // Validate all blocks
      const validationErrors: string[] = [];
      content.sections.forEach(section => {
        section.blocks.forEach(block => {
          const validation = validateContentBlock(block);
          if (!validation.isValid) {
            validationErrors.push(`${section.title} - ${block.title}: ${validation.errors.join(', ')}`);
          }
        });
      });

      if (validationErrors.length > 0) {
        alert('Validation errors:\n' + validationErrors.join('\n'));
        return;
      }

      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/content/pages', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          id: content.id,
          sections: content.sections,
          status: content.status
        })
      });

      const data = await response.json();
      
      if (data.success) {
        if (currentUser) {
          await logActivity(currentUser, 'update', 'content', { 
            contentId: content.id,
            page: content.page 
          });
        }
        alert('Content saved successfully!');
      } else {
        alert(data.message || 'Failed to save content');
      }
    } catch (error) {
      console.error('Failed to save content:', error);
      alert('Failed to save content. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderBlockEditor = (section: ContentSection, block: ContentBlock) => {
    const isSelected = selectedBlock === block.id;

    return (
      <div 
        key={block.id}
        className={`border rounded-lg p-4 ${isSelected ? 'border-saffron-500 bg-saffron-50' : 'border-stone-200'}`}
        onClick={() => setSelectedBlock(block.id)}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {React.createElement(blockTypeIcons[block.type as keyof typeof blockTypeIcons] || Type, { 
              className: "w-4 h-4 text-stone-500" 
            })}
            <span className="font-medium text-stone-900">{block.title}</span>
            <span className="text-xs text-stone-500 bg-stone-100 px-2 py-1 rounded">
              {block.type}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteBlock(section.id, block.id);
              }}
              className="p-1 text-stone-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Block Content Editor */}
        <div className="space-y-3">
          {block.type === 'text' && (
            <>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Heading</label>
                <input
                  type="text"
                  value={block.content.heading || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, heading: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Enter heading..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                <textarea
                  value={block.content.description || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, description: e.target.value }
                  })}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Enter description..."
                />
              </div>
              {block.content.ctaText !== undefined && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">CTA Text</label>
                    <input
                      type="text"
                      value={block.content.ctaText || ''}
                      onChange={(e) => updateBlock(section.id, block.id, {
                        content: { ...block.content, ctaText: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                      placeholder="Button text..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">CTA Link</label>
                    <input
                      type="text"
                      value={block.content.ctaLink || ''}
                      onChange={(e) => updateBlock(section.id, block.id, {
                        content: { ...block.content, ctaLink: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                      placeholder="/link-url"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {block.type === 'image' && (
            <>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={block.content.src || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, src: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Alt Text</label>
                <input
                  type="text"
                  value={block.content.alt || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, alt: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Describe the image..."
                />
              </div>
            </>
          )}

          {block.type === 'stats' && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Statistics</label>
              {block.content.stats?.map((stat: any, index: number) => (
                <div key={index} className="grid grid-cols-3 gap-2 mb-2">
                  <input
                    type="text"
                    value={stat.label || ''}
                    onChange={(e) => {
                      const newStats = [...(block.content.stats || [])];
                      newStats[index] = { ...stat, label: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, stats: newStats }
                      });
                    }}
                    className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    placeholder="Label"
                  />
                  <input
                    type="text"
                    value={stat.value || ''}
                    onChange={(e) => {
                      const newStats = [...(block.content.stats || [])];
                      newStats[index] = { ...stat, value: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, stats: newStats }
                      });
                    }}
                    className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    placeholder="Value"
                  />
                  <input
                    type="text"
                    value={stat.icon || ''}
                    onChange={(e) => {
                      const newStats = [...(block.content.stats || [])];
                      newStats[index] = { ...stat, icon: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, stats: newStats }
                      });
                    }}
                    className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    placeholder="Icon"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const newStats = [...(block.content.stats || []), { label: '', value: '', icon: '' }];
                  updateBlock(section.id, block.id, {
                    content: { ...block.content, stats: newStats }
                  });
                }}
                className="text-sm text-saffron-600 hover:text-saffron-700"
              >
                + Add Statistic
              </button>
            </div>
          )}

          {block.type === 'gallery' && (
            <>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Gallery Type</label>
                <select
                  value={block.content.type || 'images'}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, type: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                >
                  <option value="images">Image Gallery</option>
                  <option value="stories">Story Gallery</option>
                </select>
              </div>
              
              {block.content.images && (
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Images</label>
                  {block.content.images.map((img: any, index: number) => (
                    <div key={index} className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={img.src || ''}
                        onChange={(e) => {
                          const newImages = [...(block.content.images || [])];
                          newImages[index] = { ...img, src: e.target.value };
                          updateBlock(section.id, block.id, {
                            content: { ...block.content, images: newImages }
                          });
                        }}
                        className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                        placeholder="Image URL"
                      />
                      <input
                        type="text"
                        value={img.alt || ''}
                        onChange={(e) => {
                          const newImages = [...(block.content.images || [])];
                          newImages[index] = { ...img, alt: e.target.value };
                          updateBlock(section.id, block.id, {
                            content: { ...block.content, images: newImages }
                          });
                        }}
                        className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                        placeholder="Alt text"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const newImages = [...(block.content.images || []), { src: '', alt: '' }];
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, images: newImages }
                      });
                    }}
                    className="text-sm text-saffron-600 hover:text-saffron-700"
                  >
                    + Add Image
                  </button>
                </div>
              )}

              {block.content.stories && (
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Stories</label>
                  {block.content.stories.map((story: any, index: number) => (
                    <div key={index} className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={story.image || ''}
                        onChange={(e) => {
                          const newStories = [...(block.content.stories || [])];
                          newStories[index] = { ...story, image: e.target.value };
                          updateBlock(section.id, block.id, {
                            content: { ...block.content, stories: newStories }
                          });
                        }}
                        className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                        placeholder="Story image URL"
                      />
                      <input
                        type="text"
                        value={story.title || ''}
                        onChange={(e) => {
                          const newStories = [...(block.content.stories || [])];
                          newStories[index] = { ...story, title: e.target.value };
                          updateBlock(section.id, block.id, {
                            content: { ...block.content, stories: newStories }
                          });
                        }}
                        className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                        placeholder="Story title"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const newStories = [...(block.content.stories || []), { image: '', title: '' }];
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, stories: newStories }
                      });
                    }}
                    className="text-sm text-saffron-600 hover:text-saffron-700"
                  >
                    + Add Story
                  </button>
                </div>
              )}
            </>
          )}

          {block.type === 'testimonial' && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Testimonials</label>
              {block.content.testimonials?.map((testimonial: any, index: number) => (
                <div key={index} className="border border-stone-200 rounded-lg p-3 mb-3">
                  <textarea
                    value={testimonial.quote || ''}
                    onChange={(e) => {
                      const newTestimonials = [...(block.content.testimonials || [])];
                      newTestimonials[index] = { ...testimonial, quote: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, testimonials: newTestimonials }
                      });
                    }}
                    rows={2}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent mb-2"
                    placeholder="Testimonial quote"
                  />
                  <input
                    type="text"
                    value={testimonial.author || ''}
                    onChange={(e) => {
                      const newTestimonials = [...(block.content.testimonials || [])];
                      newTestimonials[index] = { ...testimonial, author: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, testimonials: newTestimonials }
                      });
                    }}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    placeholder="Author name"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const newTestimonials = [...(block.content.testimonials || []), { quote: '', author: '' }];
                  updateBlock(section.id, block.id, {
                    content: { ...block.content, testimonials: newTestimonials }
                  });
                }}
                className="text-sm text-saffron-600 hover:text-saffron-700"
              >
                + Add Testimonial
              </button>
            </div>
          )}

          {block.type === 'faq' && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">FAQs</label>
              {block.content.faqs?.map((faq: any, index: number) => (
                <div key={index} className="border border-stone-200 rounded-lg p-3 mb-3">
                  <input
                    type="text"
                    value={faq.question || ''}
                    onChange={(e) => {
                      const newFaqs = [...(block.content.faqs || [])];
                      newFaqs[index] = { ...faq, question: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, faqs: newFaqs }
                      });
                    }}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent mb-2"
                    placeholder="Question"
                  />
                  <textarea
                    value={faq.answer || ''}
                    onChange={(e) => {
                      const newFaqs = [...(block.content.faqs || [])];
                      newFaqs[index] = { ...faq, answer: e.target.value };
                      updateBlock(section.id, block.id, {
                        content: { ...block.content, faqs: newFaqs }
                      });
                    }}
                    rows={2}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    placeholder="Answer"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const newFaqs = [...(block.content.faqs || []), { question: '', answer: '' }];
                  updateBlock(section.id, block.id, {
                    content: { ...block.content, faqs: newFaqs }
                  });
                }}
                className="text-sm text-saffron-600 hover:text-saffron-700"
              >
                + Add FAQ
              </button>
            </div>
          )}

          {block.content.secondaryCtaText !== undefined && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Secondary CTA Text</label>
                <input
                  type="text"
                  value={block.content.secondaryCtaText || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, secondaryCtaText: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="Secondary button text..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Secondary CTA Link</label>
                <input
                  type="text"
                  value={block.content.secondaryCtaLink || ''}
                  onChange={(e) => updateBlock(section.id, block.id, {
                    content: { ...block.content, secondaryCtaLink: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                  placeholder="/secondary-link-url"
                />
              </div>
            </div>
          )}

          {block.content.backgroundImage !== undefined && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Background Image</label>
              <input
                type="text"
                value={block.content.backgroundImage || ''}
                onChange={(e) => updateBlock(section.id, block.id, {
                  content: { ...block.content, backgroundImage: e.target.value }
                })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                placeholder="Background image URL"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.location.href = '/admin/content'}
              className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              
            </button>
            <div>
              <h1 className="text-xl font-bold text-stone-900">
                Edit {content.page === 'homepage' ? 'Homepage' : content.page.charAt(0).toUpperCase() + content.page.slice(1)}
              </h1>
              <p className="text-sm text-stone-600">
                Last updated {new Date(content.updatedAt).toLocaleDateString()} by {content.updatedBy}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Page Selector */}
            <select
              value={content.page}
              onChange={(e) => {
                const newPage = e.target.value;
                window.location.href = `/admin/content/editor?page=${newPage}`;
              }}
              className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            >
              <option value="homepage">Homepage</option>
              <option value="about">About</option>
              <option value="services">Services</option>
              <option value="volunteer">Volunteer</option>
              <option value="donate">Donate</option>
              <option value="campaigns">Campaigns</option>
              <option value="contact">Contact</option>
              <option value="how-it-works">How It Works</option>
              <option value="gallery">Gallery</option>
              <option value="testimonials">Testimonials</option>
              <option value="faq">FAQ</option>
              <option value="our-reach">Our Reach</option>
              <option value="impact">Impact</option>
              <option value="stories">Stories</option>
              <option value="why-moksha-seva">Why Moksha Seva</option>
              <option value="schemes">Schemes</option>
              <option value="track-case">Track Case</option>
              <option value="report">Report</option>
              <option value="transparency">Transparency</option>
              <option value="legal">Legal</option>
              <option value="privacy">Privacy</option>
            </select>

            <button
              onClick={() => setPreviewMode(!previewMode)}
              className="flex items-center gap-2 px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
            >
              <Eye className="w-4 h-4" />
              {previewMode ? 'Edit' : 'Preview'}
            </button>
            <button
              onClick={saveContent}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Content Editor */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {content.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-xl border border-stone-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">{section.title}</h3>
                    <p className="text-sm text-stone-600">{section.blocks.length} block{section.blocks.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowBlockTypes(showBlockTypes === section.id ? null : section.id)}
                      className="flex items-center gap-2 px-3 py-2 text-saffron-600 border border-saffron-300 rounded-lg hover:bg-saffron-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Block
                    </button>
                    <button
                      onClick={() => deleteSection(section.id)}
                      className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Block Type Selector */}
                {showBlockTypes === section.id && (
                  <div className="mb-4 p-4 bg-stone-50 rounded-lg">
                    <p className="text-sm font-medium text-stone-700 mb-3">Choose block type:</p>
                    <div className="grid grid-cols-4 gap-2">
                      {Object.keys(CONTENT_BLOCK_TEMPLATES).map((blockType) => {
                        const IconComponent = blockTypeIcons[blockType as keyof typeof blockTypeIcons] || Type;
                        return (
                          <button
                            key={blockType}
                            onClick={() => addBlock(section.id, blockType as ContentBlock['type'])}
                            className="flex flex-col items-center gap-2 p-3 border border-stone-200 rounded-lg hover:bg-white hover:border-saffron-300 transition-colors"
                          >
                            <IconComponent className="w-6 h-6 text-stone-600" />
                            <span className="text-xs font-medium text-stone-700 capitalize">{blockType}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Blocks */}
                <div className="space-y-4">
                  {section.blocks.map((block) => renderBlockEditor(section, block))}
                  
                  {section.blocks.length === 0 && (
                    <div className="text-center py-8 text-stone-500">
                      <Type className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No blocks in this section</p>
                      <p className="text-sm">Click "Add Block" to get started</p>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Add Section Button */}
            <button
              onClick={addSection}
              className="w-full p-6 border-2 border-dashed border-stone-300 rounded-xl text-stone-500 hover:border-saffron-300 hover:text-saffron-600 transition-colors"
            >
              <Plus className="w-6 h-6 mx-auto mb-2" />
              <p className="font-medium">Add New Section</p>
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-white border-l border-stone-200 p-6">
          <div className="space-y-6">
            {/* Content Info */}
            <div>
              <h3 className="text-lg font-semibold text-stone-900 mb-3">Content Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-600">Status:</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    content.status === 'published' ? 'bg-green-100 text-green-800' :
                    content.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                    content.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {content.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Version:</span>
                  <span className="text-stone-900">{content.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Sections:</span>
                  <span className="text-stone-900">{content.sections.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Total Blocks:</span>
                  <span className="text-stone-900">
                    {content.sections.reduce((sum, section) => sum + section.blocks.length, 0)}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-semibold text-stone-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => alert('Page settings functionality coming soon!')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left text-stone-700 hover:bg-stone-50 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Page Settings
                </button>
                <button 
                  onClick={() => setPreviewMode(!previewMode)}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left text-stone-700 hover:bg-stone-50 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Preview Changes
                </button>
                <button 
                  onClick={() => alert('Analytics functionality coming soon!')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left text-stone-700 hover:bg-stone-50 rounded-lg transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}