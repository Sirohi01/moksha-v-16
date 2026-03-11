'use client';
import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Search, 
  Eye, 
  MousePointer, 
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Info,
  Settings,
  FileText,
  Globe,
  Target,
  Zap,
  Calendar,
  Filter
} from 'lucide-react';
import { getStoredAuth, logActivity } from '@/lib/auth-middleware';
import { getMockSEOData, calculateSEOScore, analyzeSEOIssues, DEFAULT_META_TAGS } from '@/lib/seo';
import type { SEOMetrics, SEOIssue, MetaTag } from '@/lib/seo';

export default function SEODashboardPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [seoData, setSeoData] = useState<SEOMetrics[]>([]);
  const [metaTags, setMetaTags] = useState<Record<string, MetaTag>>({});
  const [selectedPage, setSelectedPage] = useState('/');
  const [timeRange, setTimeRange] = useState('30d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getStoredAuth();
    setCurrentUser(user);
    loadSEOData();
  }, []);

  const loadSEOData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      
      // Load actual meta tags from API
      const metaResponse = await fetch('/api/seo/meta-tags', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (metaResponse.ok) {
        const metaData = await metaResponse.json();
        if (metaData.success) {
          // Update meta tags state with real data
          const metaTagsMap: Record<string, MetaTag> = {};
          metaData.metaTags.forEach((tag: MetaTag) => {
            metaTagsMap[tag.page] = tag;
          });
          setMetaTags(metaTagsMap);
        }
      } else {
        // Fallback to default meta tags
        const defaultMetaTags: Record<string, MetaTag> = {
          '/': {
            id: 'homepage',
            page: '/',
            title: 'Moksha Seva - Liberation Through Service | Dignified Cremation Services',
            description: 'Moksha Seva provides free, dignified cremation services across India. Join our mission to ensure every soul finds peace through compassionate service.',
            keywords: ['moksha seva', 'cremation services', 'dignified cremation', 'free cremation', 'social service', 'india'],
            ogTitle: 'Moksha Seva - Liberation Through Service',
            ogDescription: 'Providing dignified cremation services with compassion and respect',
            ogImage: '/og-image.jpg',
            canonicalUrl: 'https://mokshaseva.org/',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/about': {
            id: 'about',
            page: '/about',
            title: 'About Moksha Seva - Our Mission & Vision',
            description: 'Learn about Moksha Seva\'s mission to provide dignified cremation services and our vision for a compassionate society.',
            keywords: ['about moksha seva', 'mission', 'vision', 'social service'],
            canonicalUrl: 'https://mokshaseva.org/about',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/services': {
            id: 'services',
            page: '/services',
            title: 'Our Services - Free Cremation & Last Rites',
            description: 'Comprehensive cremation services including body collection, last rites, documentation, and family support.',
            keywords: ['cremation services', 'last rites', 'body collection', 'funeral services'],
            canonicalUrl: 'https://mokshaseva.org/services',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/volunteer': {
            id: 'volunteer',
            page: '/volunteer',
            title: 'Volunteer With Us - Join Moksha Seva Mission',
            description: 'Join our volunteer network and help provide dignified cremation services.',
            keywords: ['volunteer', 'join moksha seva', 'volunteer opportunities'],
            canonicalUrl: 'https://mokshaseva.org/volunteer',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/donate': {
            id: 'donate',
            page: '/donate',
            title: 'Donate - Support Dignified Cremation Services',
            description: 'Support our mission by donating to provide free cremation services to those in need.',
            keywords: ['donate', 'support moksha seva', 'cremation donation'],
            canonicalUrl: 'https://mokshaseva.org/donate',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/campaigns': {
            id: 'campaigns',
            page: '/campaigns',
            title: 'Our Campaigns - Awareness & Outreach Programs',
            description: 'Explore our ongoing campaigns and awareness programs aimed at promoting dignified cremation services.',
            keywords: ['campaigns', 'awareness programs', 'outreach'],
            canonicalUrl: 'https://mokshaseva.org/campaigns',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/contact': {
            id: 'contact',
            page: '/contact',
            title: 'Contact Us - 24/7 Helpline',
            description: 'Contact Moksha Seva for immediate cremation services. 24/7 helpline available.',
            keywords: ['contact moksha seva', 'helpline', '24/7 service'],
            canonicalUrl: 'https://mokshaseva.org/contact',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/how-it-works': {
            id: 'how-it-works',
            page: '/how-it-works',
            title: 'How It Works - Cremation Process & Procedure',
            description: 'Understand our cremation process from initial contact to final rites.',
            keywords: ['cremation process', 'how it works', 'procedure'],
            canonicalUrl: 'https://mokshaseva.org/how-it-works',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/gallery': {
            id: 'gallery',
            page: '/gallery',
            title: 'Gallery - Our Work & Impact',
            description: 'View photos and videos of our cremation services and community impact.',
            keywords: ['gallery', 'photos', 'videos', 'our work'],
            canonicalUrl: 'https://mokshaseva.org/gallery',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/testimonials': {
            id: 'testimonials',
            page: '/testimonials',
            title: 'Testimonials - Stories of Gratitude',
            description: 'Read heartfelt testimonials from families we have served.',
            keywords: ['testimonials', 'reviews', 'stories'],
            canonicalUrl: 'https://mokshaseva.org/testimonials',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          },
          '/faq': {
            id: 'faq',
            page: '/faq',
            title: 'FAQ - Frequently Asked Questions',
            description: 'Find answers to common questions about our cremation services.',
            keywords: ['faq', 'frequently asked questions', 'help'],
            canonicalUrl: 'https://mokshaseva.org/faq',
            robots: 'index, follow',
            lastUpdated: new Date(),
            updatedBy: 'admin'
          }
        };
        setMetaTags(defaultMetaTags);
      }
      
      // Simulate SEO metrics (in real app, this would come from Google Search Console)
      const data = getMockSEOData();
      setSeoData(data);
      
      if (currentUser) {
        await logActivity(currentUser, 'view', 'seo_dashboard');
      }
    } catch (error) {
      console.error('Failed to load SEO data:', error);
      // Fallback to mock data
      const data = getMockSEOData();
      setSeoData(data);
    } finally {
      setLoading(false);
    }
  };

  // Calculate aggregated metrics
  const getAggregatedMetrics = () => {
    const filteredData = seoData.filter(item => {
      const daysDiff = Math.floor((new Date().getTime() - item.date.getTime()) / (1000 * 60 * 60 * 24));
      const maxDays = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      return daysDiff <= maxDays;
    });

    const totalImpressions = filteredData.reduce((sum, item) => sum + item.impressions, 0);
    const totalClicks = filteredData.reduce((sum, item) => sum + item.clicks, 0);
    const avgCTR = filteredData.length > 0 ? filteredData.reduce((sum, item) => sum + item.ctr, 0) / filteredData.length : 0;
    const avgPosition = filteredData.length > 0 ? filteredData.reduce((sum, item) => sum + item.averagePosition, 0) / filteredData.length : 0;

    return {
      totalImpressions,
      totalClicks,
      avgCTR,
      avgPosition
    };
  };

  const metrics = getAggregatedMetrics();

  // Get page-specific data
  const getPageData = (page: string) => {
    return seoData.filter(item => item.page === page);
  };

  // Calculate SEO scores for all pages
  const getSEOScores = () => {
    return Object.entries(metaTags).map(([page, meta]) => ({
      page,
      score: calculateSEOScore('', meta), // Empty content for now
      issues: analyzeSEOIssues('', meta)
    }));
  };

  const seoScores = getSEOScores();
  const avgSEOScore = seoScores.reduce((sum, item) => sum + item.score, 0) / seoScores.length;

  // Get top issues across all pages
  const getAllIssues = (): SEOIssue[] => {
    return seoScores.flatMap(item => item.issues);
  };

  const allIssues = getAllIssues();
  const criticalIssues = allIssues.filter(issue => issue.priority === 'high').length;
  const warningIssues = allIssues.filter(issue => issue.priority === 'medium').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-saffron-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading SEO dashboard...</p>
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
            <TrendingUp className="w-8 h-8 text-saffron-600" />
            SEO Dashboard
          </h1>
          <p className="text-stone-600 mt-1">
            Monitor and optimize your website's search engine performance
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <button
            onClick={loadSEOData}
            className="flex items-center gap-2 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700 transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
            Refresh Data
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Total Impressions</p>
              <p className="text-2xl font-bold text-stone-900">{metrics.totalImpressions.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+12.5% vs last period</p>
            </div>
            <Eye className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Total Clicks</p>
              <p className="text-2xl font-bold text-stone-900">{metrics.totalClicks.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+8.3% vs last period</p>
            </div>
            <MousePointer className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Average CTR</p>
              <p className="text-2xl font-bold text-stone-900">{metrics.avgCTR.toFixed(1)}%</p>
              <p className="text-sm text-red-600 mt-1">-2.1% vs last period</p>
            </div>
            <Target className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-stone-600">Avg Position</p>
              <p className="text-2xl font-bold text-stone-900">{metrics.avgPosition.toFixed(1)}</p>
              <p className="text-sm text-green-600 mt-1">-0.8 vs last period</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* SEO Health Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SEO Score */}
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-stone-900">SEO Health Score</h3>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${avgSEOScore >= 80 ? 'bg-green-500' : avgSEOScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
              <span className="text-2xl font-bold text-stone-900">{Math.round(avgSEOScore)}/100</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {seoScores.map(({ page, score }) => (
              <div key={page} className="flex items-center justify-between">
                <span className="text-sm text-stone-600">{page === '/' ? 'Homepage' : page}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-stone-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-stone-900 w-8">{score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Issues Summary */}
        <div className="bg-white p-6 rounded-xl border border-stone-200">
          <h3 className="text-lg font-semibold text-stone-900 mb-4">SEO Issues</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="font-medium text-red-900">Critical Issues</p>
                  <p className="text-sm text-red-600">Require immediate attention</p>
                </div>
              </div>
              <span className="text-xl font-bold text-red-900">{criticalIssues}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="font-medium text-yellow-900">Warnings</p>
                  <p className="text-sm text-yellow-600">Should be addressed soon</p>
                </div>
              </div>
              <span className="text-xl font-bold text-yellow-900">{warningIssues}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium text-green-900">Optimized Pages</p>
                  <p className="text-sm text-green-600">No critical issues found</p>
                </div>
              </div>
              <span className="text-xl font-bold text-green-900">{seoScores.filter(s => s.score >= 80).length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-900 mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a 
            href="/admin/seo/meta-tags"
            className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left"
          >
            <Settings className="w-6 h-6 text-saffron-600" />
            <div>
              <p className="font-medium text-stone-900">Meta Tags</p>
              <p className="text-sm text-stone-600">Manage page meta data</p>
            </div>
          </a>

          <button className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left">
            <FileText className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-medium text-stone-900">Content Optimizer</p>
              <p className="text-sm text-stone-600">Optimize content for SEO</p>
            </div>
          </button>

          <button 
            onClick={async () => {
              try {
                const response = await fetch('/api/seo/sitemap?format=xml');
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'sitemap.xml';
                a.click();
                window.URL.revokeObjectURL(url);
              } catch (error) {
                console.error('Failed to download sitemap:', error);
                alert('Failed to generate sitemap');
              }
            }}
            className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left"
          >
            <Globe className="w-6 h-6 text-green-600" />
            <div>
              <p className="font-medium text-stone-900">Sitemap</p>
              <p className="text-sm text-stone-600">Generate XML sitemap</p>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors text-left">
            <BarChart3 className="w-6 h-6 text-purple-600" />
            <div>
              <p className="font-medium text-stone-900">Analytics</p>
              <p className="text-sm text-stone-600">Detailed SEO reports</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-900 mb-4">Recent SEO Activity</h3>
        
        <div className="space-y-3">
          {[
            { action: 'Meta tags updated', page: 'Homepage', time: '2 hours ago', user: 'SEO Manager' },
            { action: 'Content optimized', page: 'About page', time: '5 hours ago', user: 'Content Manager' },
            { action: 'Sitemap regenerated', page: 'All pages', time: '1 day ago', user: 'System' },
            { action: 'SEO audit completed', page: 'Campaigns page', time: '2 days ago', user: 'SEO Manager' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-stone-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-saffron-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-stone-900">{activity.action}</p>
                  <p className="text-sm text-stone-600">{activity.page} • {activity.user}</p>
                </div>
              </div>
              <span className="text-sm text-stone-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}