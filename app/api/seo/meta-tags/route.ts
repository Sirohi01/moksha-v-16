import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-middleware';
import { DEFAULT_META_TAGS } from '@/lib/seo';
import type { MetaTag } from '@/lib/seo';

// Mock database - in production, this would be a real database
let metaTagsDB: Record<string, MetaTag> = {
  '/': {
    id: 'homepage',
    page: '/',
    title: 'Moksha Seva - Liberation Through Service | Dignified Cremation Services',
    description: 'Moksha Seva provides free, dignified cremation services across India. Join our mission to ensure every soul finds peace through compassionate service.',
    keywords: ['moksha seva', 'cremation services', 'dignified cremation', 'free cremation', 'social service', 'india'],
    ogTitle: 'Moksha Seva - Liberation Through Service',
    ogDescription: 'Providing dignified cremation services with compassion and respect',
    ogImage: '/og-image.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    canonicalUrl: 'https://mokshaseva.org/',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'system'
  },
  '/about': {
    id: 'about',
    page: '/about',
    title: 'About Moksha Seva - Our Mission & Vision | Dignified Cremation Services',
    description: 'Learn about Moksha Seva\'s mission to provide dignified cremation services and our vision for a compassionate society. Founded on principles of service and humanity.',
    keywords: ['about moksha seva', 'mission', 'vision', 'social service', 'cremation mission'],
    canonicalUrl: 'https://mokshaseva.org/about',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/services': {
    id: 'services',
    page: '/services',
    title: 'Our Services - Free Cremation & Last Rites | Moksha Seva',
    description: 'Comprehensive cremation services including body collection, last rites, documentation, and family support. Available 24/7 across India.',
    keywords: ['cremation services', 'last rites', 'body collection', 'funeral services', 'free cremation'],
    canonicalUrl: 'https://mokshaseva.org/services',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/volunteer': {
    id: 'volunteer',
    page: '/volunteer',
    title: 'Volunteer With Us - Join Moksha Seva Mission | Make a Difference',
    description: 'Join our volunteer network and help provide dignified cremation services. Various volunteer opportunities available across different cities.',
    keywords: ['volunteer', 'join moksha seva', 'volunteer opportunities', 'social service', 'help others'],
    canonicalUrl: 'https://mokshaseva.org/volunteer',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/donate': {
    id: 'donate',
    page: '/donate',
    title: 'Donate - Support Dignified Cremation Services | Moksha Seva',
    description: 'Support our mission by donating to provide free cremation services to those in need. Every contribution helps ensure dignity in final moments.',
    keywords: ['donate', 'support moksha seva', 'cremation donation', 'charity', 'help poor'],
    canonicalUrl: 'https://mokshaseva.org/donate',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/campaigns': {
    id: 'campaigns',
    page: '/campaigns',
    title: 'Our Campaigns - Awareness & Outreach Programs | Moksha Seva',
    description: 'Explore our ongoing campaigns and awareness programs aimed at promoting dignified cremation services and social welfare.',
    keywords: ['campaigns', 'awareness programs', 'outreach', 'social campaigns', 'community service'],
    canonicalUrl: 'https://mokshaseva.org/campaigns',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/contact': {
    id: 'contact',
    page: '/contact',
    title: 'Contact Us - 24/7 Helpline | Moksha Seva Cremation Services',
    description: 'Contact Moksha Seva for immediate cremation services. 24/7 helpline available. Get in touch for support, queries, or emergency services.',
    keywords: ['contact moksha seva', 'helpline', '24/7 service', 'emergency cremation', 'contact details'],
    canonicalUrl: 'https://mokshaseva.org/contact',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/how-it-works': {
    id: 'how-it-works',
    page: '/how-it-works',
    title: 'How It Works - Cremation Process & Procedure | Moksha Seva',
    description: 'Understand our cremation process from initial contact to final rites. Step-by-step guide to our dignified cremation services.',
    keywords: ['cremation process', 'how it works', 'procedure', 'step by step', 'cremation guide'],
    canonicalUrl: 'https://mokshaseva.org/how-it-works',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/gallery': {
    id: 'gallery',
    page: '/gallery',
    title: 'Gallery - Our Work & Impact | Moksha Seva Photo Gallery',
    description: 'View photos and videos of our cremation services, volunteer activities, and community impact. See how we serve with dignity and compassion.',
    keywords: ['gallery', 'photos', 'videos', 'our work', 'impact', 'cremation services'],
    canonicalUrl: 'https://mokshaseva.org/gallery',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/testimonials': {
    id: 'testimonials',
    page: '/testimonials',
    title: 'Testimonials - Stories of Gratitude | Moksha Seva Reviews',
    description: 'Read heartfelt testimonials from families we have served. Real stories of how Moksha Seva provided dignity in difficult times.',
    keywords: ['testimonials', 'reviews', 'stories', 'gratitude', 'family experiences'],
    canonicalUrl: 'https://mokshaseva.org/testimonials',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/faq': {
    id: 'faq',
    page: '/faq',
    title: 'FAQ - Frequently Asked Questions | Moksha Seva Help',
    description: 'Find answers to common questions about our cremation services, procedures, costs, and support. Get quick help and information.',
    keywords: ['faq', 'frequently asked questions', 'help', 'cremation questions', 'support'],
    canonicalUrl: 'https://mokshaseva.org/faq',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/our-reach': {
    id: 'our-reach',
    page: '/our-reach',
    title: 'Our Reach - Cities & Locations | Moksha Seva Coverage',
    description: 'Discover the cities and regions where Moksha Seva provides cremation services. Expanding our reach to serve more communities.',
    keywords: ['our reach', 'cities', 'locations', 'coverage', 'service areas'],
    canonicalUrl: 'https://mokshaseva.org/our-reach',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/impact': {
    id: 'impact',
    page: '/impact',
    title: 'Our Impact - Statistics & Stories | Moksha Seva Social Impact',
    description: 'See the impact of our work through statistics, stories, and testimonials. How Moksha Seva is making a difference in society.',
    keywords: ['impact', 'statistics', 'social impact', 'stories', 'difference'],
    canonicalUrl: 'https://mokshaseva.org/impact',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/stories': {
    id: 'stories',
    page: '/stories',
    title: 'Stories - Real Life Experiences | Moksha Seva Impact Stories',
    description: 'Read inspiring stories of how Moksha Seva has helped families during their most difficult times. Real experiences of compassion and service.',
    keywords: ['stories', 'real life', 'experiences', 'inspiring', 'compassion'],
    canonicalUrl: 'https://mokshaseva.org/stories',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/why-moksha-seva': {
    id: 'why-moksha-seva',
    page: '/why-moksha-seva',
    title: 'Why Choose Moksha Seva - Our Unique Approach | Dignified Service',
    description: 'Discover what makes Moksha Seva different. Our commitment to dignity, compassion, and free service for all, regardless of background.',
    keywords: ['why moksha seva', 'unique approach', 'dignity', 'compassion', 'free service'],
    canonicalUrl: 'https://mokshaseva.org/why-moksha-seva',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/schemes': {
    id: 'schemes',
    page: '/schemes',
    title: 'Government Schemes - Cremation Benefits | Moksha Seva Assistance',
    description: 'Information about government schemes and benefits available for cremation services. How to access financial assistance and support.',
    keywords: ['government schemes', 'cremation benefits', 'financial assistance', 'support', 'benefits'],
    canonicalUrl: 'https://mokshaseva.org/schemes',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/track-case': {
    id: 'track-case',
    page: '/track-case',
    title: 'Track Your Case - Service Status | Moksha Seva Case Tracking',
    description: 'Track the status of your cremation service request. Get real-time updates on your case and service progress.',
    keywords: ['track case', 'service status', 'case tracking', 'updates', 'progress'],
    canonicalUrl: 'https://mokshaseva.org/track-case',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/report': {
    id: 'report',
    page: '/report',
    title: 'Report a Case - Request Cremation Service | Moksha Seva Emergency',
    description: 'Report a case for immediate cremation service. Emergency helpline and quick service request form available 24/7.',
    keywords: ['report case', 'request service', 'emergency', 'cremation request', 'helpline'],
    canonicalUrl: 'https://mokshaseva.org/report',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/transparency': {
    id: 'transparency',
    page: '/transparency',
    title: 'Transparency - Financial Reports & Accountability | Moksha Seva',
    description: 'View our financial reports, fund utilization, and organizational transparency. See how donations are used for cremation services.',
    keywords: ['transparency', 'financial reports', 'accountability', 'fund utilization', 'donations'],
    canonicalUrl: 'https://mokshaseva.org/transparency',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/legal': {
    id: 'legal',
    page: '/legal',
    title: 'Legal Information - Terms & Conditions | Moksha Seva Legal',
    description: 'Legal information, terms and conditions, and compliance details for Moksha Seva cremation services.',
    keywords: ['legal', 'terms conditions', 'compliance', 'legal information', 'policies'],
    canonicalUrl: 'https://mokshaseva.org/legal',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/privacy': {
    id: 'privacy',
    page: '/privacy',
    title: 'Privacy Policy - Data Protection | Moksha Seva Privacy',
    description: 'Our privacy policy and data protection measures. How we handle and protect your personal information.',
    keywords: ['privacy policy', 'data protection', 'personal information', 'privacy', 'data security'],
    canonicalUrl: 'https://mokshaseva.org/privacy',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/board': {
    id: 'board',
    page: '/board',
    title: 'Board of Directors - Leadership Team | Moksha Seva Governance',
    description: 'Meet our board of directors and leadership team. Learn about the people guiding Moksha Seva\'s mission and vision.',
    keywords: ['board of directors', 'leadership', 'governance', 'team', 'management'],
    canonicalUrl: 'https://mokshaseva.org/board',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/press': {
    id: 'press',
    page: '/press',
    title: 'Press & Media - News Coverage | Moksha Seva Media Kit',
    description: 'Press releases, media coverage, and news about Moksha Seva. Media kit and press contact information.',
    keywords: ['press', 'media', 'news', 'media kit', 'press releases'],
    canonicalUrl: 'https://mokshaseva.org/press',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/corporate': {
    id: 'corporate',
    page: '/corporate',
    title: 'Corporate Partnerships - CSR Opportunities | Moksha Seva Corporate',
    description: 'Corporate partnership opportunities and CSR programs with Moksha Seva. Join us in making a social impact.',
    keywords: ['corporate partnerships', 'csr', 'corporate social responsibility', 'partnerships', 'business'],
    canonicalUrl: 'https://mokshaseva.org/corporate',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/legacy-giving': {
    id: 'legacy-giving',
    page: '/legacy-giving',
    title: 'Legacy Giving - Planned Donations | Moksha Seva Legacy Program',
    description: 'Create a lasting legacy through planned giving and legacy donations. Support future generations through Moksha Seva.',
    keywords: ['legacy giving', 'planned donations', 'legacy program', 'future support', 'planned giving'],
    canonicalUrl: 'https://mokshaseva.org/legacy-giving',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/remembrance': {
    id: 'remembrance',
    page: '/remembrance',
    title: 'Remembrance - Memorial Services | Moksha Seva Memorial',
    description: 'Memorial and remembrance services to honor loved ones. Create lasting memories and tributes through Moksha Seva.',
    keywords: ['remembrance', 'memorial services', 'honor loved ones', 'memories', 'tributes'],
    canonicalUrl: 'https://mokshaseva.org/remembrance',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/tribute': {
    id: 'tribute',
    page: '/tribute',
    title: 'Tribute - Honor & Remember | Moksha Seva Tribute Page',
    description: 'Pay tribute to loved ones and create lasting memories. Honor those who have passed with dignity and respect.',
    keywords: ['tribute', 'honor', 'remember', 'lasting memories', 'respect'],
    canonicalUrl: 'https://mokshaseva.org/tribute',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/documentaries': {
    id: 'documentaries',
    page: '/documentaries',
    title: 'Documentaries - Our Story in Film | Moksha Seva Videos',
    description: 'Watch documentaries and videos about Moksha Seva\'s work, impact, and stories of service. See our mission in action.',
    keywords: ['documentaries', 'videos', 'our story', 'film', 'mission in action'],
    canonicalUrl: 'https://mokshaseva.org/documentaries',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/compliance': {
    id: 'compliance',
    page: '/compliance',
    title: 'Compliance - Regulatory Information | Moksha Seva Compliance',
    description: 'Regulatory compliance information, certifications, and legal requirements for Moksha Seva cremation services.',
    keywords: ['compliance', 'regulatory', 'certifications', 'legal requirements', 'regulations'],
    canonicalUrl: 'https://mokshaseva.org/compliance',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  },
  '/database': {
    id: 'database',
    page: '/database',
    title: 'Database - Service Records | Moksha Seva Data Management',
    description: 'Access service records and database information. Secure data management for cremation services and family records.',
    keywords: ['database', 'service records', 'data management', 'records', 'information'],
    canonicalUrl: 'https://mokshaseva.org/database',
    robots: 'index, follow',
    lastUpdated: new Date(),
    updatedBy: 'content_manager'
  }
};

// GET - Fetch meta tags for a page or all pages
export async function GET(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'seo', 'read');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');

    if (page) {
      const metaTag = metaTagsDB[page];
      if (!metaTag) {
        return NextResponse.json(
          { success: false, message: 'Meta tags not found for this page' },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, metaTag });
    }

    // Return all meta tags
    return NextResponse.json({ 
      success: true, 
      metaTags: Object.values(metaTagsDB) 
    });

  } catch (error) {
    console.error('Meta tags GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create or update meta tags for a page
export async function POST(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'seo', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { page, title, description, keywords, ogTitle, ogDescription, ogImage, ogType, twitterCard, twitterTitle, twitterDescription, twitterImage, canonicalUrl, robots, schema } = body;

    if (!page || !title || !description) {
      return NextResponse.json(
        { success: false, message: 'Page, title, and description are required' },
        { status: 400 }
      );
    }

    const metaTag: MetaTag = {
      id: page.replace('/', '') || 'homepage',
      page,
      title,
      description,
      keywords: Array.isArray(keywords) ? keywords : [],
      ogTitle,
      ogDescription,
      ogImage,
      ogType,
      twitterCard,
      twitterTitle,
      twitterDescription,
      twitterImage,
      canonicalUrl,
      robots,
      schema,
      lastUpdated: new Date(),
      updatedBy: user.id
    };

    metaTagsDB[page] = metaTag;

    return NextResponse.json({ 
      success: true, 
      message: 'Meta tags updated successfully',
      metaTag 
    });

  } catch (error) {
    console.error('Meta tags POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Remove meta tags for a page
export async function DELETE(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'seo', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');

    if (!page) {
      return NextResponse.json(
        { success: false, message: 'Page parameter is required' },
        { status: 400 }
      );
    }

    if (!metaTagsDB[page]) {
      return NextResponse.json(
        { success: false, message: 'Meta tags not found for this page' },
        { status: 404 }
      );
    }

    delete metaTagsDB[page];

    return NextResponse.json({ 
      success: true, 
      message: 'Meta tags deleted successfully' 
    });

  } catch (error) {
    console.error('Meta tags DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}