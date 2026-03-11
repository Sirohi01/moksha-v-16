// SEO Management Utilities for Phase B
// Comprehensive SEO tools and helpers

export interface MetaTag {
  id: string;
  page: string;
  title: string;
  description: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonicalUrl?: string;
  robots?: string;
  schema?: any;
  lastUpdated: Date;
  updatedBy: string;
}

export interface SEOAnalytics {
  page: string;
  seoScore: number;
  issues: SEOIssue[];
  suggestions: SEOSuggestion[];
  metrics: {
    titleLength: number;
    descriptionLength: number;
    keywordDensity: number;
    readabilityScore: number;
    imageAltTags: number;
    internalLinks: number;
    externalLinks: number;
  };
  lastAnalyzed: Date;
}

export interface SEOIssue {
  type: 'error' | 'warning' | 'info';
  category: 'meta' | 'content' | 'technical' | 'performance';
  message: string;
  element?: string;
  suggestion: string;
  priority: 'high' | 'medium' | 'low';
}

export interface SEOSuggestion {
  category: 'meta' | 'content' | 'technical';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  effort: 'easy' | 'medium' | 'hard';
}

// Default meta tags for different page types
export const DEFAULT_META_TAGS: Record<string, Partial<MetaTag>> = {
  homepage: {
    title: 'Moksha Seva - Liberation Through Service | Dignified Cremation Services',
    description: 'Moksha Seva provides free, dignified cremation services across India. Join our mission to ensure every soul finds peace through compassionate service.',
    keywords: ['moksha seva', 'cremation services', 'dignified cremation', 'free cremation', 'social service', 'india'],
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  about: {
    title: 'About Moksha Seva - Our Mission & Vision',
    description: 'Learn about Moksha Seva\'s mission to provide dignified cremation services and our vision for a compassionate society.',
    keywords: ['about moksha seva', 'mission', 'vision', 'social service'],
    ogType: 'article'
  },
  campaigns: {
    title: 'Our Campaigns - Moksha Seva',
    description: 'Explore our ongoing campaigns and initiatives to serve humanity with dignity and compassion.',
    keywords: ['campaigns', 'initiatives', 'social work', 'community service'],
    ogType: 'article'
  },
  donate: {
    title: 'Donate - Support Moksha Seva\'s Mission',
    description: 'Support our mission by donating to Moksha Seva. Every contribution helps us serve those in need.',
    keywords: ['donate', 'donation', 'support', 'charity', 'help'],
    ogType: 'article'
  }
};

// SEO scoring algorithm
export function calculateSEOScore(content: string, metaTag: MetaTag): number {
  let score = 0;
  const maxScore = 100;

  // Title optimization (20 points)
  if (metaTag.title) {
    if (metaTag.title.length >= 30 && metaTag.title.length <= 60) {
      score += 20;
    } else if (metaTag.title.length >= 20 && metaTag.title.length <= 70) {
      score += 15;
    } else {
      score += 5;
    }
  }

  // Description optimization (20 points)
  if (metaTag.description) {
    if (metaTag.description.length >= 120 && metaTag.description.length <= 160) {
      score += 20;
    } else if (metaTag.description.length >= 100 && metaTag.description.length <= 180) {
      score += 15;
    } else {
      score += 5;
    }
  }

  // Keywords optimization (15 points)
  if (metaTag.keywords && metaTag.keywords.length > 0) {
    if (metaTag.keywords.length >= 3 && metaTag.keywords.length <= 10) {
      score += 15;
    } else {
      score += 8;
    }
  }

  // Content analysis (25 points)
  if (content) {
    const wordCount = content.split(/\s+/).length;
    if (wordCount >= 300) score += 10;
    
    // Check for headings
    const headingMatches = content.match(/<h[1-6][^>]*>/gi);
    if (headingMatches && headingMatches.length > 0) score += 8;
    
    // Check for images with alt tags
    const imgMatches = content.match(/<img[^>]+alt=[^>]*>/gi);
    if (imgMatches && imgMatches.length > 0) score += 7;
  }

  // Technical SEO (20 points)
  if (metaTag.canonicalUrl) score += 5;
  if (metaTag.ogTitle && metaTag.ogDescription) score += 8;
  if (metaTag.twitterCard) score += 4;
  if (metaTag.schema) score += 3;

  return Math.min(score, maxScore);
}

// Analyze content for SEO issues
export function analyzeSEOIssues(content: string, metaTag: MetaTag): SEOIssue[] {
  const issues: SEOIssue[] = [];

  // Title issues
  if (!metaTag.title) {
    issues.push({
      type: 'error',
      category: 'meta',
      message: 'Missing page title',
      suggestion: 'Add a descriptive title for this page',
      priority: 'high'
    });
  } else if (metaTag.title.length < 30) {
    issues.push({
      type: 'warning',
      category: 'meta',
      message: 'Title too short',
      suggestion: 'Expand title to 30-60 characters for better SEO',
      priority: 'medium'
    });
  } else if (metaTag.title.length > 60) {
    issues.push({
      type: 'warning',
      category: 'meta',
      message: 'Title too long',
      suggestion: 'Shorten title to under 60 characters',
      priority: 'medium'
    });
  }

  // Description issues
  if (!metaTag.description) {
    issues.push({
      type: 'error',
      category: 'meta',
      message: 'Missing meta description',
      suggestion: 'Add a compelling meta description',
      priority: 'high'
    });
  } else if (metaTag.description.length < 120) {
    issues.push({
      type: 'warning',
      category: 'meta',
      message: 'Meta description too short',
      suggestion: 'Expand description to 120-160 characters',
      priority: 'medium'
    });
  } else if (metaTag.description.length > 160) {
    issues.push({
      type: 'warning',
      category: 'meta',
      message: 'Meta description too long',
      suggestion: 'Shorten description to under 160 characters',
      priority: 'medium'
    });
  }

  // Content issues
  if (content) {
    const wordCount = content.split(/\s+/).length;
    if (wordCount < 300) {
      issues.push({
        type: 'warning',
        category: 'content',
        message: 'Content too short',
        suggestion: 'Add more content (aim for 300+ words)',
        priority: 'medium'
      });
    }

    // Check for missing headings
    const headingMatches = content.match(/<h[1-6][^>]*>/gi);
    if (!headingMatches || headingMatches.length === 0) {
      issues.push({
        type: 'warning',
        category: 'content',
        message: 'No headings found',
        suggestion: 'Add H1, H2, H3 headings to structure content',
        priority: 'medium'
      });
    }

    // Check for images without alt tags
    const imgWithoutAlt = content.match(/<img(?![^>]*alt=)[^>]*>/gi);
    if (imgWithoutAlt && imgWithoutAlt.length > 0) {
      issues.push({
        type: 'warning',
        category: 'content',
        message: 'Images missing alt tags',
        suggestion: 'Add descriptive alt tags to all images',
        priority: 'medium'
      });
    }
  }

  // Technical SEO issues
  if (!metaTag.canonicalUrl) {
    issues.push({
      type: 'info',
      category: 'technical',
      message: 'Missing canonical URL',
      suggestion: 'Add canonical URL to prevent duplicate content issues',
      priority: 'low'
    });
  }

  if (!metaTag.ogTitle || !metaTag.ogDescription) {
    issues.push({
      type: 'info',
      category: 'technical',
      message: 'Missing Open Graph tags',
      suggestion: 'Add Open Graph tags for better social media sharing',
      priority: 'low'
    });
  }

  return issues;
}

// Generate SEO suggestions
export function generateSEOSuggestions(metaTag: MetaTag, analytics?: SEOAnalytics): SEOSuggestion[] {
  const suggestions: SEOSuggestion[] = [];

  // Meta tag suggestions
  if (!metaTag.schema) {
    suggestions.push({
      category: 'technical',
      title: 'Add Schema Markup',
      description: 'Implement structured data to help search engines understand your content better',
      impact: 'high',
      effort: 'medium'
    });
  }

  if (!metaTag.ogImage) {
    suggestions.push({
      category: 'meta',
      title: 'Add Social Media Image',
      description: 'Set an Open Graph image for better social media sharing',
      impact: 'medium',
      effort: 'easy'
    });
  }

  if (metaTag.keywords.length < 5) {
    suggestions.push({
      category: 'meta',
      title: 'Expand Keywords',
      description: 'Add more relevant keywords to improve search visibility',
      impact: 'medium',
      effort: 'easy'
    });
  }

  // Content suggestions
  suggestions.push({
    category: 'content',
    title: 'Optimize Content Structure',
    description: 'Use proper heading hierarchy (H1, H2, H3) to improve readability',
    impact: 'high',
    effort: 'easy'
  });

  suggestions.push({
    category: 'content',
    title: 'Add Internal Links',
    description: 'Link to other relevant pages on your site to improve navigation',
    impact: 'medium',
    effort: 'easy'
  });

  return suggestions;
}

// Generate sitemap data
export interface SitemapEntry {
  url: string;
  lastModified: Date;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export function generateSitemap(pages: string[]): SitemapEntry[] {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mokshaseva.org';
  
  return pages.map(page => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: getChangeFrequency(page),
    priority: getPriority(page)
  }));
}

function getChangeFrequency(page: string): SitemapEntry['changeFrequency'] {
  if (page === '/') return 'weekly';
  if (page.includes('/campaigns/')) return 'monthly';
  if (page.includes('/blog/')) return 'weekly';
  return 'monthly';
}

function getPriority(page: string): number {
  if (page === '/') return 1.0;
  if (page === '/about' || page === '/donate') return 0.9;
  if (page.includes('/campaigns/')) return 0.8;
  return 0.7;
}

// SEO performance tracking
export interface SEOMetrics {
  page: string;
  impressions: number;
  clicks: number;
  ctr: number;
  averagePosition: number;
  date: Date;
}

// Mock SEO data for Phase B (will be replaced with real analytics in later phases)
export function getMockSEOData(): SEOMetrics[] {
  const pages = ['/', '/about', '/campaigns', '/donate', '/volunteer'];
  const data: SEOMetrics[] = [];
  
  pages.forEach(page => {
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        page,
        impressions: Math.floor(Math.random() * 1000) + 100,
        clicks: Math.floor(Math.random() * 50) + 5,
        ctr: Math.random() * 5 + 1,
        averagePosition: Math.random() * 10 + 1,
        date
      });
    }
  });
  
  return data;
}

// Content optimization helpers
export function optimizeContentForSEO(content: string): string {
  // Add basic SEO optimizations to content
  let optimized = content;
  
  // Ensure proper heading structure
  optimized = optimized.replace(/<h1/g, '<h1');
  
  // Add missing alt tags to images (placeholder)
  optimized = optimized.replace(/<img(?![^>]*alt=)([^>]*)>/gi, '<img$1 alt="Image">');
  
  return optimized;
}

// Keyword analysis
export function analyzeKeywords(content: string, targetKeywords: string[]): {
  keyword: string;
  density: number;
  occurrences: number;
  recommended: boolean;
}[] {
  const words = content.toLowerCase().split(/\s+/);
  const totalWords = words.length;
  
  return targetKeywords.map(keyword => {
    const keywordLower = keyword.toLowerCase();
    const occurrences = words.filter(word => word.includes(keywordLower)).length;
    const density = (occurrences / totalWords) * 100;
    
    return {
      keyword,
      density,
      occurrences,
      recommended: density >= 0.5 && density <= 3 // 0.5% to 3% is generally good
    };
  });
}