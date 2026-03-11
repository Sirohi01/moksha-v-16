import { NextRequest, NextResponse } from 'next/server';

// This API will serve the homepage content to the actual homepage
export async function GET(request: NextRequest) {
  try {
    console.log('Homepage content API called');
    
    // Get homepage content from the content management system
    const contentResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/content/pages?page=homepage`, {
      headers: {
        'Authorization': request.headers.get('authorization') || ''
      }
    });

    console.log('Content API response status:', contentResponse.status);

    if (contentResponse.ok) {
      const data = await contentResponse.json();
      console.log('Content API data:', data.success, data.contents?.length);
      
      if (data.success && data.contents && data.contents.length > 0) {
        const homepageContent = data.contents[0];
        console.log('Found homepage content with', homepageContent.sections?.length, 'sections');
        
        // Transform the content into a format the homepage can use
        const transformedContent = {
          hero: {
            heading: '',
            description: '',
            ctaText: '',
            ctaLink: '',
            secondaryCtaText: '',
            secondaryCtaLink: '',
            images: []
          },
          programmes: {
            heading: '',
            description: ''
          },
          impact: {
            stats: []
          },
          cities: {
            heading: '',
            description: '',
            cities: []
          },
          mission: {
            heading: '',
            description: '',
            pillars: []
          },
          stories: {
            heading: '',
            description: '',
            stories: []
          },
          volunteer: {
            heading: '',
            description: '',
            ctaText: '',
            ctaLink: '',
            secondaryCtaText: '',
            secondaryCtaLink: '',
            backgroundImage: ''
          },
          campaigns: {
            heading: '',
            description: '',
            campaigns: []
          },
          testimonials: {
            heading: '',
            testimonials: []
          },
          faq: {
            heading: '',
            faqs: []
          },
          legacy: {
            heading: '',
            description: '',
            ctaText: '',
            ctaLink: '',
            image: ''
          },
          timeline: {
            heading: '',
            events: []
          },
          transparency: {
            heading: '',
            description: '',
            stats: []
          },
          media: {
            heading: '',
            logos: []
          }
        };

        // Extract content from sections
        homepageContent.sections.forEach((section: any) => {
          section.blocks.forEach((block: any) => {
            switch (section.name) {
              case 'hero':
                if (block.type === 'text') {
                  transformedContent.hero = { ...transformedContent.hero, ...block.content };
                } else if (block.type === 'gallery') {
                  transformedContent.hero.images = block.content.images || [];
                }
                break;
              case 'programmes':
                transformedContent.programmes = { ...transformedContent.programmes, ...block.content };
                break;
              case 'impact':
                if (block.type === 'stats') {
                  transformedContent.impact.stats = block.content.stats || [];
                }
                break;
              case 'cities':
                transformedContent.cities = { ...transformedContent.cities, ...block.content };
                break;
              case 'mission':
                transformedContent.mission = { ...transformedContent.mission, ...block.content };
                break;
              case 'stories':
                if (block.type === 'gallery') {
                  transformedContent.stories = { ...transformedContent.stories, ...block.content };
                }
                break;
              case 'volunteer':
                transformedContent.volunteer = { ...transformedContent.volunteer, ...block.content };
                break;
              case 'campaigns':
                transformedContent.campaigns = { ...transformedContent.campaigns, ...block.content };
                break;
              case 'testimonials':
                if (block.type === 'testimonial') {
                  transformedContent.testimonials = { ...transformedContent.testimonials, ...block.content };
                }
                break;
              case 'faq':
                if (block.type === 'faq') {
                  transformedContent.faq = { ...transformedContent.faq, ...block.content };
                }
                break;
              case 'legacy':
                transformedContent.legacy = { ...transformedContent.legacy, ...block.content };
                break;
              case 'timeline':
                transformedContent.timeline = { ...transformedContent.timeline, ...block.content };
                break;
              case 'transparency':
                if (block.type === 'stats') {
                  transformedContent.transparency.stats = block.content.stats || [];
                } else {
                  transformedContent.transparency = { ...transformedContent.transparency, ...block.content };
                }
                break;
              case 'media':
                transformedContent.media = { ...transformedContent.media, ...block.content };
                break;
            }
          });
        });

        console.log('Transformed content:', Object.keys(transformedContent));
        
        return NextResponse.json({
          success: true,
          content: transformedContent,
          lastUpdated: homepageContent.updatedAt
        });
      }
    }

    console.log('Using fallback content');
    
    // Fallback to default content if API fails
    return NextResponse.json({
      success: true,
      content: {
        hero: {
          heading: 'DIGNITY IN DEPARTURE • SACRED RITES FOR ALL',
          description: 'Moksha Seva provides free, dignified cremation services across India. Join our mission to ensure every soul finds peace through compassionate service.',
          ctaText: 'REPORT A CASE',
          ctaLink: '/report',
          secondaryCtaText: 'DONATE NOW',
          secondaryCtaLink: '/donate',
          images: [
            { src: '/gallery/image1.png', alt: 'Moksha Seva Sacred Mission' },
            { src: '/gallery/image2.png', alt: 'Dignified Cremation Services' },
            { src: '/gallery/image3.png', alt: 'Sacred Rites and Rituals' },
            { src: '/gallery/image4.png', alt: 'Compassionate Service' },
            { src: '/gallery/image5.png', alt: 'Final Journey Support' },
            { src: '/gallery/image6.png', alt: 'Community Service' }
          ]
        },
        impact: {
          stats: [
            { label: 'SACRED RITES COMPLETE', value: '2,840+', icon: 'flame' },
            { label: 'CITIES ACTIVE REACH', value: '38+', icon: 'map' },
            { label: 'MISSION VOLUNTEERS', value: '420+', icon: 'users' },
            { label: 'LEGAL DIGNITY', value: '100%', icon: 'shield' }
          ]
        }
      },
      lastUpdated: new Date()
    });

  } catch (error) {
    console.error('Homepage content API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load homepage content' },
      { status: 500 }
    );
  }
}