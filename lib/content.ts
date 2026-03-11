// Content Management System for Phase B
// Dynamic content editing and management

export interface ContentBlock {
  id: string;
  type: 'text' | 'image' | 'video' | 'gallery' | 'cta' | 'stats' | 'testimonial' | 'faq';
  title?: string;
  content: any; // Flexible content structure based on type
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

export interface PageContent {
  id: string;
  page: string; // e.g., 'homepage', 'about', 'campaigns'
  sections: ContentSection[];
  status: 'draft' | 'pending' | 'approved' | 'published';
  version: number;
  publishedAt?: Date;
  scheduledAt?: Date;
  approvedBy?: string;
  approvedAt?: Date;
  createdBy: string;
  updatedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentSection {
  id: string;
  name: string; // e.g., 'hero', 'about', 'campaigns', 'stats'
  title?: string;
  blocks: ContentBlock[];
  isActive: boolean;
  order: number;
}

export interface ContentTemplate {
  id: string;
  name: string;
  description: string;
  category: 'page' | 'section' | 'block';
  template: any; // Template structure
  preview?: string;
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
}

export interface ContentApproval {
  id: string;
  contentId: string;
  contentType: 'page' | 'section' | 'block';
  status: 'pending' | 'approved' | 'rejected';
  requestedBy: string;
  reviewedBy?: string;
  comments?: string;
  requestedAt: Date;
  reviewedAt?: Date;
  changes: ContentChange[];
}

export interface ContentChange {
  field: string;
  oldValue: any;
  newValue: any;
  timestamp: Date;
}

// Default homepage content structure
export const DEFAULT_HOMEPAGE_CONTENT: PageContent = {
  id: 'homepage-default',
  page: 'homepage',
  status: 'published',
  version: 1,
  createdBy: 'system',
  updatedBy: 'system',
  createdAt: new Date(),
  updatedAt: new Date(),
  sections: [
    {
      id: 'hero-section',
      name: 'hero',
      title: 'Hero Section',
      order: 1,
      isActive: true,
      blocks: [
        {
          id: 'hero-content',
          type: 'text',
          title: 'Hero Content',
          order: 1,
          isActive: true,
          content: {
            heading: 'Liberation Through Service',
            subheading: 'Providing dignified cremation services with compassion and respect',
            description: 'Moksha Seva is dedicated to ensuring every soul finds peace through our free, dignified cremation services across India.',
            ctaText: 'Join Our Mission',
            ctaLink: '/volunteer',
            backgroundImage: '/hero-bg.jpg'
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: 'system',
          updatedBy: 'system'
        }
      ]
    },
    {
      id: 'about-section',
      name: 'about',
      title: 'About Section',
      order: 2,
      isActive: true,
      blocks: [
        {
          id: 'about-content',
          type: 'text',
          title: 'About Content',
          order: 1,
          isActive: true,
          content: {
            heading: 'Our Mission',
            description: 'We believe every life deserves dignity, even in death. Our mission is to provide free, respectful cremation services to those who cannot afford them, ensuring no family faces this burden alone.',
            features: [
              'Free cremation services',
              'Dignified treatment',
              'Compassionate support',
              '24/7 availability'
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: 'system',
          updatedBy: 'system'
        }
      ]
    },
    {
      id: 'stats-section',
      name: 'stats',
      title: 'Statistics Section',
      order: 3,
      isActive: true,
      blocks: [
        {
          id: 'stats-content',
          type: 'stats',
          title: 'Impact Statistics',
          order: 1,
          isActive: true,
          content: {
            stats: [
              { label: 'Lives Served', value: '10,000+', icon: 'heart' },
              { label: 'Cities Covered', value: '50+', icon: 'map' },
              { label: 'Volunteers', value: '500+', icon: 'users' },
              { label: 'Years of Service', value: '5+', icon: 'calendar' }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: 'system',
          updatedBy: 'system'
        }
      ]
    },
    {
      id: 'campaigns-section',
      name: 'campaigns',
      title: 'Campaigns Section',
      order: 4,
      isActive: true,
      blocks: [
        {
          id: 'campaigns-content',
          type: 'gallery',
          title: 'Featured Campaigns',
          order: 1,
          isActive: true,
          content: {
            heading: 'Our Active Campaigns',
            description: 'Join our ongoing initiatives to serve humanity',
            campaigns: [
              {
                title: 'Dignity for All',
                description: 'Ensuring dignified cremation for everyone',
                image: '/campaigns/dignity.jpg',
                link: '/campaigns/dignity-for-all'
              },
              {
                title: 'Sacred River',
                description: 'Protecting our sacred rivers',
                image: '/campaigns/river.jpg',
                link: '/campaigns/sacred-river'
              },
              {
                title: 'Home for Saathis',
                description: 'Supporting our volunteers',
                image: '/campaigns/home.jpg',
                link: '/campaigns/home-for-saathis'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: 'system',
          updatedBy: 'system'
        }
      ]
    }
  ]
};

// Content block templates
export const CONTENT_BLOCK_TEMPLATES: Record<string, any> = {
  text: {
    heading: '',
    subheading: '',
    description: '',
    ctaText: '',
    ctaLink: '',
    alignment: 'left'
  },
  image: {
    src: '',
    alt: '',
    caption: '',
    width: 'full',
    alignment: 'center'
  },
  video: {
    src: '',
    thumbnail: '',
    title: '',
    description: '',
    autoplay: false
  },
  gallery: {
    images: [],
    layout: 'grid',
    columns: 3
  },
  cta: {
    heading: '',
    description: '',
    buttonText: '',
    buttonLink: '',
    style: 'primary'
  },
  stats: {
    stats: [
      { label: '', value: '', icon: '' }
    ],
    layout: 'horizontal'
  },
  testimonial: {
    quote: '',
    author: '',
    role: '',
    image: '',
    rating: 5
  },
  faq: {
    questions: [
      { question: '', answer: '' }
    ]
  }
};

// Content validation
export function validateContentBlock(block: ContentBlock): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!block.type) {
    errors.push('Block type is required');
  }

  if (!block.content) {
    errors.push('Block content is required');
  }

  // Type-specific validation
  switch (block.type) {
    case 'text':
      if (!block.content.heading && !block.content.description) {
        errors.push('Text block must have either heading or description');
      }
      break;
    case 'image':
      if (!block.content.src) {
        errors.push('Image block must have a source URL');
      }
      if (!block.content.alt) {
        errors.push('Image block must have alt text for accessibility');
      }
      break;
    case 'video':
      if (!block.content.src) {
        errors.push('Video block must have a source URL');
      }
      break;
    case 'stats':
      if (!block.content.stats || block.content.stats.length === 0) {
        errors.push('Stats block must have at least one statistic');
      }
      break;
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Content publishing workflow
export function canPublishContent(content: PageContent, userRole: string): boolean {
  // Super Admin and Admin can publish directly
  if (['super_admin', 'admin'].includes(userRole)) {
    return true;
  }

  // Content must be approved for other roles
  return content.status === 'approved';
}

export function getNextContentStatus(currentStatus: string, userRole: string): string {
  if (['super_admin', 'admin'].includes(userRole)) {
    // Admins can move directly to published
    switch (currentStatus) {
      case 'draft': return 'published';
      case 'pending': return 'approved';
      case 'approved': return 'published';
      default: return currentStatus;
    }
  }

  // Other roles follow approval workflow
  switch (currentStatus) {
    case 'draft': return 'pending';
    case 'pending': return 'pending'; // Can't change until reviewed
    case 'approved': return 'published';
    default: return currentStatus;
  }
}

// Content scheduling
export function scheduleContent(content: PageContent, scheduledAt: Date): PageContent {
  return {
    ...content,
    scheduledAt,
    status: 'approved' // Must be approved to schedule
  };
}

export function isContentScheduled(content: PageContent): boolean {
  return !!(content.scheduledAt && content.scheduledAt > new Date());
}

export function shouldPublishScheduledContent(content: PageContent): boolean {
  return !!(
    content.scheduledAt && 
    content.scheduledAt <= new Date() && 
    content.status === 'approved'
  );
}

// Content versioning
export function createContentVersion(content: PageContent): PageContent {
  return {
    ...content,
    id: `${content.page}-v${content.version + 1}`,
    version: content.version + 1,
    status: 'draft',
    publishedAt: undefined,
    scheduledAt: undefined,
    approvedBy: undefined,
    approvedAt: undefined,
    updatedAt: new Date()
  };
}

// Content search and filtering
export function searchContent(
  contents: PageContent[], 
  query: string, 
  filters?: {
    status?: string;
    page?: string;
    createdBy?: string;
    dateRange?: { start: Date; end: Date };
  }
): PageContent[] {
  let filtered = contents;

  // Text search
  if (query) {
    const queryLower = query.toLowerCase();
    filtered = filtered.filter(content => 
      content.page.toLowerCase().includes(queryLower) ||
      content.sections.some(section => 
        section.name.toLowerCase().includes(queryLower) ||
        section.blocks.some(block => 
          JSON.stringify(block.content).toLowerCase().includes(queryLower)
        )
      )
    );
  }

  // Apply filters
  if (filters) {
    if (filters.status) {
      filtered = filtered.filter(content => content.status === filters.status);
    }
    if (filters.page) {
      filtered = filtered.filter(content => content.page === filters.page);
    }
    if (filters.createdBy) {
      filtered = filtered.filter(content => content.createdBy === filters.createdBy);
    }
    if (filters.dateRange) {
      filtered = filtered.filter(content => 
        content.createdAt >= filters.dateRange!.start &&
        content.createdAt <= filters.dateRange!.end
      );
    }
  }

  return filtered;
}

// Content analytics
export interface ContentAnalytics {
  contentId: string;
  page: string;
  views: number;
  uniqueViews: number;
  timeOnPage: number;
  bounceRate: number;
  conversionRate: number;
  lastUpdated: Date;
}

// Mock content analytics (will be replaced with real data)
export function getMockContentAnalytics(): ContentAnalytics[] {
  const pages = ['homepage', 'about', 'campaigns', 'donate', 'volunteer'];
  
  return pages.map(page => ({
    contentId: `${page}-content`,
    page,
    views: Math.floor(Math.random() * 10000) + 1000,
    uniqueViews: Math.floor(Math.random() * 5000) + 500,
    timeOnPage: Math.floor(Math.random() * 300) + 60, // seconds
    bounceRate: Math.random() * 50 + 20, // percentage
    conversionRate: Math.random() * 10 + 1, // percentage
    lastUpdated: new Date()
  }));
}

// Content export/import
export function exportContent(content: PageContent): string {
  return JSON.stringify(content, null, 2);
}

export function importContent(jsonString: string): PageContent | null {
  try {
    const content = JSON.parse(jsonString);
    // Validate imported content structure
    if (content.page && content.sections && Array.isArray(content.sections)) {
      return content;
    }
    return null;
  } catch (error) {
    console.error('Failed to import content:', error);
    return null;
  }
}

// Rich text editor helpers
export function sanitizeHTML(html: string): string {
  // Basic HTML sanitization (in production, use a proper library like DOMPurify)
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '');
}

export function extractTextFromHTML(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function countWordsInHTML(html: string): number {
  const text = extractTextFromHTML(html);
  return text.split(/\s+/).filter(word => word.length > 0).length;
}