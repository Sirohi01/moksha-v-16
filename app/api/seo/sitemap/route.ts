import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-middleware';
import { generateSitemap } from '@/lib/seo';
import type { SitemapEntry } from '@/lib/seo';

// Mock pages data - in production, this would come from database
const SITE_PAGES = [
  '/',
  '/about',
  '/campaigns',
  '/campaigns/dignity-for-all',
  '/campaigns/sacred-river',
  '/campaigns/home-for-saathis',
  '/campaigns/adopt-a-city',
  '/volunteer',
  '/donate',
  '/board',
  '/board/apply',
  '/contact',
  '/report',
  '/compliance',
  '/compliance/annual-reports',
  '/compliance/financial-reports',
  '/compliance/policies',
  '/gallery',
  '/press',
  '/documentaries'
];

// GET - Generate and return sitemap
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
    const format = searchParams.get('format') || 'json';

    // Generate sitemap entries
    const sitemapEntries = generateSitemap(SITE_PAGES);

    if (format === 'xml') {
      // Generate XML sitemap
      const xmlSitemap = generateXMLSitemap(sitemapEntries);
      
      return new NextResponse(xmlSitemap, {
        headers: {
          'Content-Type': 'application/xml',
          'Content-Disposition': 'attachment; filename="sitemap.xml"'
        }
      });
    }

    // Return JSON format
    return NextResponse.json({
      success: true,
      sitemap: sitemapEntries,
      totalPages: sitemapEntries.length,
      lastGenerated: new Date().toISOString()
    });

  } catch (error) {
    console.error('Sitemap generation error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Update sitemap with new pages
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
    const { pages } = body;

    if (!pages || !Array.isArray(pages)) {
      return NextResponse.json(
        { success: false, message: 'Pages array is required' },
        { status: 400 }
      );
    }

    // Validate pages
    const validPages = pages.filter(page => 
      typeof page === 'string' && page.startsWith('/')
    );

    if (validPages.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No valid pages provided' },
        { status: 400 }
      );
    }

    // Generate sitemap with new pages
    const sitemapEntries = generateSitemap(validPages);

    return NextResponse.json({
      success: true,
      message: 'Sitemap updated successfully',
      sitemap: sitemapEntries,
      totalPages: sitemapEntries.length,
      lastGenerated: new Date().toISOString()
    });

  } catch (error) {
    console.error('Sitemap update error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper function to generate XML sitemap
function generateXMLSitemap(entries: SitemapEntry[]): string {
  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
  const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
  const urlsetClose = '</urlset>';

  const urls = entries.map(entry => `
  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastModified.toISOString().split('T')[0]}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`).join('');

  return `${xmlHeader}\n${urlsetOpen}${urls}\n${urlsetClose}`;
}