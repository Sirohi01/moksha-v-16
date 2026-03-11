'use client';
import { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Search,
  Filter,
  Edit,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Users,
  BarChart3,
  Settings,
  Copy,
  Trash2
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { DEFAULT_HOMEPAGE_CONTENT, getMockContentAnalytics, searchContent } from '@/lib/content';
import Pagination from '@/components/ui/Pagination';
import type { PageContent, ContentAnalytics } from '@/lib/content';

export default function ContentManagementPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [contents, setContents] = useState<PageContent[]>([]);
  const [filteredContents, setFilteredContents] = useState<PageContent[]>([]);
  const [analytics, setAnalytics] = useState<ContentAnalytics[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pageFilter, setPageFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadContent();
    loadAnalytics();
  }, []);

  useEffect(() => {
    filterContent();
  }, [contents, searchTerm, statusFilter, pageFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredContents]);

  const loadContent = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/content/pages', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setContents(data.contents);
        }
      } else {
        // Fallback to mock data
        const mockContents: PageContent[] = [
          DEFAULT_HOMEPAGE_CONTENT,
          {
            id: 'about-page',
            page: 'about',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'about-hero',
                name: 'hero',
                title: 'About Hero Section',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'about-hero-content',
                    type: 'text',
                    title: 'About Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'About Moksha Seva',
                      description: 'Our story of compassion and service'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'services-page',
            page: 'services',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'services-hero',
                name: 'hero',
                title: 'Services Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'services-hero-content',
                    type: 'text',
                    title: 'Services Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Our Services',
                      description: 'Comprehensive cremation services'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'volunteer-page',
            page: 'volunteer',
            status: 'draft',
            version: 1,
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
            sections: [
              {
                id: 'volunteer-hero',
                name: 'hero',
                title: 'Volunteer Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'volunteer-hero-content',
                    type: 'text',
                    title: 'Volunteer Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Join Our Mission',
                      description: 'Become a volunteer and make a difference'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'donate-page',
            page: 'donate',
            status: 'published',
            version: 2,
            publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'donate-hero',
                name: 'hero',
                title: 'Donation Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'donate-hero-content',
                    type: 'text',
                    title: 'Donation Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Support Our Mission',
                      description: 'Your donation helps us provide free services'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'campaigns-page',
            page: 'campaigns',
            status: 'pending',
            version: 1,
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
            sections: [
              {
                id: 'campaigns-hero',
                name: 'hero',
                title: 'Campaigns Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'campaigns-hero-content',
                    type: 'text',
                    title: 'Campaigns Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Our Campaigns',
                      description: 'Awareness and outreach programs'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'contact-page',
            page: 'contact',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'contact-hero',
                name: 'hero',
                title: 'Contact Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'contact-hero-content',
                    type: 'text',
                    title: 'Contact Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Contact Us',
                      description: '24/7 helpline available'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'how-it-works-page',
            page: 'how-it-works',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'how-it-works-hero',
                name: 'hero',
                title: 'How It Works Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'how-it-works-hero-content',
                    type: 'text',
                    title: 'How It Works Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'How It Works',
                      description: 'Step-by-step guide to our services'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'gallery-page',
            page: 'gallery',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'gallery-hero',
                name: 'hero',
                title: 'Gallery Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'gallery-hero-content',
                    type: 'text',
                    title: 'Gallery Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Our Gallery',
                      description: 'Photos and videos of our work'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'testimonials-page',
            page: 'testimonials',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'testimonials-hero',
                name: 'hero',
                title: 'Testimonials Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'testimonials-hero-content',
                    type: 'text',
                    title: 'Testimonials Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Testimonials',
                      description: 'Stories from families we have served'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'faq-page',
            page: 'faq',
            status: 'published',
            version: 2,
            publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'faq-hero',
                name: 'hero',
                title: 'FAQ Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'faq-hero-content',
                    type: 'text',
                    title: 'FAQ Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Frequently Asked Questions',
                      description: 'Find answers to common questions'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'our-reach-page',
            page: 'our-reach',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'our-reach-hero',
                name: 'hero',
                title: 'Our Reach Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'our-reach-hero-content',
                    type: 'text',
                    title: 'Our Reach Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Our Reach',
                      description: 'Cities and regions we serve'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'impact-page',
            page: 'impact',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'impact-hero',
                name: 'hero',
                title: 'Impact Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'impact-hero-content',
                    type: 'text',
                    title: 'Impact Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Our Impact',
                      description: 'Statistics and stories of our work'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'stories-page',
            page: 'stories',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'stories-hero',
                name: 'hero',
                title: 'Stories Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'stories-hero-content',
                    type: 'text',
                    title: 'Stories Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Real Stories',
                      description: 'Inspiring stories of our service'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'why-moksha-seva-page',
            page: 'why-moksha-seva',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'why-moksha-seva-hero',
                name: 'hero',
                title: 'Why Moksha Seva Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'why-moksha-seva-hero-content',
                    type: 'text',
                    title: 'Why Moksha Seva Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Why Choose Moksha Seva',
                      description: 'Our unique approach to service'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'schemes-page',
            page: 'schemes',
            status: 'draft',
            version: 1,
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
            sections: [
              {
                id: 'schemes-hero',
                name: 'hero',
                title: 'Schemes Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'schemes-hero-content',
                    type: 'text',
                    title: 'Schemes Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Government Schemes',
                      description: 'Available benefits and assistance'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'track-case-page',
            page: 'track-case',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'track-case-hero',
                name: 'hero',
                title: 'Track Case Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'track-case-hero-content',
                    type: 'text',
                    title: 'Track Case Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Track Your Case',
                      description: 'Real-time service updates'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'report-page',
            page: 'report',
            status: 'published',
            version: 2,
            publishedAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'report-hero',
                name: 'hero',
                title: 'Report Case Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'report-hero-content',
                    type: 'text',
                    title: 'Report Case Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Report a Case',
                      description: '24/7 emergency service request'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'transparency-page',
            page: 'transparency',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 19 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 19 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'transparency-hero',
                name: 'hero',
                title: 'Transparency Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'transparency-hero-content',
                    type: 'text',
                    title: 'Transparency Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Transparency',
                      description: 'Financial reports and accountability'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'legal-page',
            page: 'legal',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 70 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'legal-hero',
                name: 'hero',
                title: 'Legal Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'legal-hero-content',
                    type: 'text',
                    title: 'Legal Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Legal Information',
                      description: 'Terms, conditions, and policies'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          },
          {
            id: 'privacy-page',
            page: 'privacy',
            status: 'published',
            version: 1,
            publishedAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
            createdBy: 'content_manager',
            updatedBy: 'content_manager',
            createdAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
            sections: [
              {
                id: 'privacy-hero',
                name: 'hero',
                title: 'Privacy Hero',
                order: 1,
                isActive: true,
                blocks: [
                  {
                    id: 'privacy-hero-content',
                    type: 'text',
                    title: 'Privacy Hero Content',
                    order: 1,
                    isActive: true,
                    content: {
                      heading: 'Privacy Policy',
                      description: 'Data protection and privacy measures'
                    },
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: 'content_manager',
                    updatedBy: 'content_manager'
                  }
                ]
              }
            ]
          }
        ];
        setContents(mockContents);
      }
      
      if (currentUser) {
        await logActivity(currentUser, 'view', 'content_dashboard');
      }
    } catch (error) {
      console.error('Failed to load content:', error);
      // Fallback to mock data
      const mockContents: PageContent[] = [DEFAULT_HOMEPAGE_CONTENT];
      setContents(mockContents);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async () => {
    try {
      const analyticsData = getMockContentAnalytics();
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  };

  const filterContent = () => {
    let filtered = searchContent(contents, searchTerm, {
      status: statusFilter || undefined,
      page: pageFilter || undefined
    });

    setFilteredContents(filtered);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'approved': return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'draft': return <Edit className="w-4 h-4 text-gray-500" />;
      default: return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDuplicateContent = async (content: PageContent) => {
    const duplicated: PageContent = {
      ...content,
      id: `${content.page}-copy-${Date.now()}`,
      status: 'draft',
      version: 1,
      publishedAt: undefined,
      scheduledAt: undefined,
      approvedBy: undefined,
      approvedAt: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: currentUser?.id || 'unknown',
      updatedBy: currentUser?.id || 'unknown'
    };

    setContents(prev => [...prev, duplicated]);

    if (currentUser) {
      await logActivity(currentUser, 'duplicate', 'content', { contentId: content.id });
    }
  };

  const handleDeleteContent = async (contentId: string) => {
    if (!confirm('Are you sure you want to delete this content? This action cannot be undone.')) {
      return;
    }

    setContents(prev => prev.filter(content => content.id !== contentId));

    if (currentUser) {
      await logActivity(currentUser, 'delete', 'content', { contentId });
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredContents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentContents = filteredContents.slice(startIndex, endIndex);

  // Calculate summary stats
  const totalContent = contents.length;
  const publishedContent = contents.filter(c => c.status === 'published').length;
  const pendingContent = contents.filter(c => c.status === 'pending').length;
  const draftContent = contents.filter(c => c.status === 'draft').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading content...</p>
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
            <FileText className="w-8 h-8 text-saffron-600" />
            Content Management
          </h1>
          <p className="text-stone-600 mt-1">
            Create, edit, and manage your website content
          </p>
        </div>
        
        <button 
          onClick={() => window.location.href = '/admin/content/editor'}
          className="flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Content
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Total Content</p>
              <p className="text-2xl font-bold text-stone-900">{totalContent}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Published</p>
              <p className="text-2xl font-bold text-stone-900">{publishedContent}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Pending Review</p>
              <p className="text-2xl font-bold text-stone-900">{pendingContent}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Drafts</p>
              <p className="text-2xl font-bold text-stone-900">{draftContent}</p>
            </div>
            <Edit className="w-8 h-8 text-gray-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="draft">Draft</option>
          </select>

          <select
            value={pageFilter}
            onChange={(e) => setPageFilter(e.target.value)}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            <option value="">All Pages</option>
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
            <option value="board">Board</option>
            <option value="press">Press</option>
            <option value="corporate">Corporate</option>
            <option value="legacy-giving">Legacy Giving</option>
            <option value="remembrance">Remembrance</option>
            <option value="tribute">Tribute</option>
            <option value="documentaries">Documentaries</option>
            <option value="compliance">Compliance</option>
            <option value="database">Database</option>
          </select>

          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
          </select>

          <button
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('');
              setPageFilter('');
            }}
            className="px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Content List */}
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="text-left p-4 font-semibold text-stone-900">Content</th>
                <th className="text-left p-4 font-semibold text-stone-900">Status</th>
                <th className="text-left p-4 font-semibold text-stone-900">Last Updated</th>
                <th className="text-left p-4 font-semibold text-stone-900">Author</th>
                <th className="text-right p-4 font-semibold text-stone-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {currentContents.map((content) => (
                <tr key={content.id} className="hover:bg-stone-50">
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-stone-900 capitalize">
                        {content.page === 'homepage' ? 'Homepage' : content.page}
                      </p>
                      <p className="text-sm text-stone-600">
                        {content.sections.length} section{content.sections.length !== 1 ? 's' : ''} • 
                        Version {content.version}
                      </p>
                      {content.scheduledAt && (
                        <p className="text-xs text-blue-600 flex items-center gap-1 mt-1">
                          <Calendar className="w-3 h-3" />
                          Scheduled: {formatDate(content.scheduledAt)}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(content.status)}
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(content.status)}`}>
                        {content.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-stone-600">
                    {formatDate(content.updatedAt)}
                  </td>
                  <td className="p-4 text-sm text-stone-600">
                    {content.updatedBy}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => window.open(`/admin/content/editor?id=${content.id}`, '_blank')}
                        className="p-2 text-stone-400 hover:text-blue-600 transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <a
                        href={`/admin/content/editor?id=${content.id}`}
                        className="p-2 text-stone-400 hover:text-saffron-600 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDuplicateContent(content)}
                        className="p-2 text-stone-400 hover:text-green-600 transition-colors"
                        title="Duplicate"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteContent(content.id)}
                        className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredContents.length}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-900 mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a 
            href="/admin/content/editor"
            className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left"
          >
            <Plus className="w-6 h-6 text-saffron-600" />
            <div>
              <p className="font-medium text-stone-900">New Page</p>
              <p className="text-sm text-stone-600">Create a new page</p>
            </div>
          </a>

          <a 
            href="/admin/content/templates"
            className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left"
          >
            <Copy className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-medium text-stone-900">Templates</p>
              <p className="text-sm text-stone-600">Manage content templates</p>
            </div>
          </a>

          <a 
            href="/admin/content/approval"
            className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left"
          >
            <Users className="w-6 h-6 text-green-600" />
            <div>
              <p className="font-medium text-stone-900">Approval Queue</p>
              <p className="text-sm text-stone-600">Review pending content</p>
            </div>
          </a>

          <button className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left">
            <BarChart3 className="w-6 h-6 text-purple-600" />
            <div>
              <p className="font-medium text-stone-900">Analytics</p>
              <p className="text-sm text-stone-600">Content performance</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}