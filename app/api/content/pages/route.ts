import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-middleware';
import { validateContentBlock, canPublishContent, getNextContentStatus } from '@/lib/content';
import type { PageContent, ContentBlock } from '@/lib/content';

// Mock database - in production, this would be a real database
let contentDB: Record<string, PageContent> = {
  'homepage-default': {
    id: 'homepage-default',
    page: 'homepage',
    status: 'published',
    version: 1,
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdBy: 'content_manager',
    updatedBy: 'content_manager',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    sections: [
      {
        id: 'homepage-hero',
        name: 'hero',
        title: 'Hero Section',
        order: 1,
        isActive: true,
        blocks: [
          {
            id: 'homepage-hero-content',
            type: 'text',
            title: 'Hero Content',
            order: 1,
            isActive: true,
            content: {
              heading: 'DIGNITY IN DEPARTURE • SACRED RITES FOR ALL',
              description: 'Moksha Seva provides free, dignified cremation services across India. Join our mission to ensure every soul finds peace through compassionate service.',
              ctaText: 'REPORT A CASE',
              ctaLink: '/report',
              secondaryCtaText: 'DONATE NOW',
              secondaryCtaLink: '/donate'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          },
          {
            id: 'homepage-hero-images',
            type: 'gallery',
            title: 'Hero Image Gallery',
            order: 2,
            isActive: true,
            content: {
              images: [
                { src: '/gallery/image1.png', alt: 'Moksha Seva Sacred Mission' },
                { src: '/gallery/image2.png', alt: 'Dignified Cremation Services' },
                { src: '/gallery/image3.png', alt: 'Sacred Rites and Rituals' },
                { src: '/gallery/image4.png', alt: 'Compassionate Service' },
                { src: '/gallery/image5.png', alt: 'Final Journey Support' },
                { src: '/gallery/image6.png', alt: 'Community Service' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-programmes',
        name: 'programmes',
        title: 'Our Programmes',
        order: 2,
        isActive: true,
        blocks: [
          {
            id: 'homepage-programmes-content',
            type: 'text',
            title: 'Programmes Section',
            order: 1,
            isActive: true,
            content: {
              heading: 'OUR PROGRAMMES',
              description: 'Comprehensive services to ensure dignified final rites for all'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-impact',
        name: 'impact',
        title: 'Impact & Reach',
        order: 3,
        isActive: true,
        blocks: [
          {
            id: 'homepage-impact-stats',
            type: 'stats',
            title: 'Impact Statistics',
            order: 1,
            isActive: true,
            content: {
              stats: [
                { label: 'SACRED RITES COMPLETE', value: '2,840+', icon: 'flame' },
                { label: 'CITIES ACTIVE REACH', value: '38+', icon: 'map' },
                { label: 'MISSION VOLUNTEERS', value: '420+', icon: 'users' },
                { label: 'LEGAL DIGNITY', value: '100%', icon: 'shield' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-cities',
        name: 'cities',
        title: 'Where We Serve',
        order: 4,
        isActive: true,
        blocks: [
          {
            id: 'homepage-cities-content',
            type: 'text',
            title: 'Cities Section',
            order: 1,
            isActive: true,
            content: {
              heading: 'WHERE WE SERVE',
              description: '38+ cities across Northern Bharat',
              cities: ['KASHI', 'HARIDWAR', 'PRAYAGRAJ', 'RISHIKESH', 'DELHI-NCR', 'AYODHYA', 'MATHURA', 'LUCKNOW', 'PATNA', 'UJJAIN', 'GAYA', 'AGRA']
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-mission',
        name: 'mission',
        title: 'Mission Pillars',
        order: 5,
        isActive: true,
        blocks: [
          {
            id: 'homepage-mission-content',
            type: 'text',
            title: 'Mission Pillars',
            order: 1,
            isActive: true,
            content: {
              heading: 'MISSION PILLARS',
              description: 'Core values that guide our sacred work',
              pillars: [
                { title: 'FINAL DIGNITY', description: 'Ensuring respectful final rites' },
                { title: 'SACRED RITES', description: 'Following traditional Hindu customs' },
                { title: 'RESTORING HUMANITY', description: 'Bringing compassion to forgotten souls' },
                { title: 'LEGAL SANCTITY', description: 'Maintaining proper documentation' },
                { title: 'MISSION UNITY', description: 'Working together for common cause' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-stories',
        name: 'stories',
        title: 'Stories in Motion',
        order: 6,
        isActive: true,
        blocks: [
          {
            id: 'homepage-stories-content',
            type: 'gallery',
            title: 'Stories Gallery',
            order: 1,
            isActive: true,
            content: {
              heading: 'STORIES IN MOTION',
              description: 'Real stories of our compassionate service',
              stories: [
                { image: '/gallery/image1.png', title: 'SACRED KASHI RITES' },
                { image: '/gallery/image2.png', title: 'MISSION PRAYAGRAJ' },
                { image: '/gallery/image3.png', title: 'FINAL JOURNEY' },
                { image: '/gallery/image4.png', title: 'AMBULANCE SERVICE' },
                { image: '/gallery/image5.png', title: 'DIGNIFIED FAREWELL' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-volunteer',
        name: 'volunteer',
        title: 'Join the Mission',
        order: 7,
        isActive: true,
        blocks: [
          {
            id: 'homepage-volunteer-content',
            type: 'text',
            title: 'Volunteer Section',
            order: 1,
            isActive: true,
            content: {
              heading: 'STAND WITH US IN THE FINAL JOURNEY',
              description: 'Whether you have an hour a week or a lifetime to give, your presence can bring dignity to a soul forgotten by the world. Join our specialized hubs in 38+ cities.',
              ctaText: 'JOIN OUR FORCE',
              ctaLink: '/volunteer',
              secondaryCtaText: 'VIEW OPPORTUNITIES',
              secondaryCtaLink: '/contact',
              backgroundImage: '/gallery/image4.png'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-campaigns',
        name: 'campaigns',
        title: 'Urgent Campaigns',
        order: 8,
        isActive: true,
        blocks: [
          {
            id: 'homepage-campaigns-content',
            type: 'text',
            title: 'Campaigns Section',
            order: 1,
            isActive: true,
            content: {
              heading: 'URGENT CAMPAIGNS',
              description: 'Directly Support a Mission',
              campaigns: [
                {
                  title: 'KASHI GHAT MISSION',
                  description: 'Revitalizing the final rites facilities at the sacred Manikarnika Ghat.',
                  targeted: '₹5,00,000',
                  raised: '₹3,20,000',
                  percentage: '64%',
                  image: '/gallery/image1.png'
                },
                {
                  title: 'NEW ANTIM YATRA VAN',
                  description: 'Aiding the purchase of a specialized mobile unit for the Delhi-NCR hub.',
                  targeted: '₹12,00,000',
                  raised: '₹7,80,000',
                  percentage: '65%',
                  image: '/gallery/hero_moksha_1.png'
                },
                {
                  title: 'SACRED OIL FUND',
                  description: 'Ensuring a steady supply of traditional oils and materials for unclaimed rites.',
                  targeted: '₹1,00,000',
                  raised: '₹85,000',
                  percentage: '85%',
                  image: '/gallery/gallery_peaceful_departure_1772861335733.png'
                }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-testimonials',
        name: 'testimonials',
        title: 'Voices of Change',
        order: 9,
        isActive: true,
        blocks: [
          {
            id: 'homepage-testimonials-content',
            type: 'testimonial',
            title: 'Testimonials',
            order: 1,
            isActive: true,
            content: {
              heading: 'VOICES OF CHANGE',
              testimonials: [
                {
                  quote: 'Moksha Seva provided a dignified farewell when we had no one else to turn to.',
                  author: 'Rajesh K., Beneficiary'
                },
                {
                  quote: 'Their dedication to the sacred rites of unclaimed souls is truly divine work.',
                  author: 'Pritam S., Local Partner'
                },
                {
                  quote: 'A world-class organization that treats every human being with ultimate respect.',
                  author: 'Anita D., Volunteer'
                }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-faq',
        name: 'faq',
        title: 'Frequent Questions',
        order: 10,
        isActive: true,
        blocks: [
          {
            id: 'homepage-faq-content',
            type: 'faq',
            title: 'FAQ Section',
            order: 1,
            isActive: true,
            content: {
              heading: 'FREQUENT QUESTIONS',
              faqs: [
                {
                  question: 'HOW ARE CASES REPORTED?',
                  answer: 'Our 24/7 mission helpline receives calls from police departments, hospitals, and kind-hearted citizens.'
                },
                {
                  question: 'ARE TRADITIONAL RITES FOLLOWED?',
                  answer: 'Yes. Every \'Antyesti\' is performed strictly according to sacred Hindu traditions by our staff priests.'
                },
                {
                  question: 'IS THE DONATION TAX-EXEMPT?',
                  answer: 'Yes, Moksha Seva is a registered entity and all donations are 80G tax-exempted according to regulations.'
                }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-legacy',
        name: 'legacy',
        title: 'Legacy Section',
        order: 11,
        isActive: true,
        blocks: [
          {
            id: 'homepage-legacy-content',
            type: 'text',
            title: 'Legacy Content',
            order: 1,
            isActive: true,
            content: {
              heading: 'LEAVE A LEGACY IN THEIR HONOR',
              description: 'Donate a \'Sacred Kit\' in memory of your loved ones. We will perform the rites in their name as a direct tribute to their life.',
              ctaText: 'CREATE A TRIBUTE',
              ctaLink: '/donate',
              image: '/gallery/image6.png'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-timeline',
        name: 'timeline',
        title: 'Our Journey',
        order: 12,
        isActive: true,
        blocks: [
          {
            id: 'homepage-timeline-content',
            type: 'text',
            title: 'Timeline Content',
            order: 1,
            isActive: true,
            content: {
              heading: 'OUR SACRED JOURNEY',
              events: [
                { year: '2018', event: 'Mission started in a single city with 1 volunteer.', desc: 'A humble beginning focused on the unclaimed souls of a single city hub.' },
                { year: '2020', event: 'Reached the milestone of 500+ dignified cremations.', desc: 'Establishing ourselves as a beacon of hope for the destitute during times of loss.' },
                { year: '2023', event: 'Expanded to 30+ cities across Northern India.', desc: 'Scaling our specialized mobile units to serve a wider humanitarian landscape.' },
                { year: '2026', event: 'Operating in 38 cities with 400+ active volunteers.', desc: 'A national force for terminal dignity, powered by thousands of supporters.' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-transparency',
        name: 'transparency',
        title: 'Transparency',
        order: 13,
        isActive: true,
        blocks: [
          {
            id: 'homepage-transparency-content',
            type: 'text',
            title: 'Transparency Content',
            order: 1,
            isActive: true,
            content: {
              heading: 'TRANSPARENCY IS OUR SANCTITY',
              description: 'Every rupee donated to Moksha Seva is a sacred trust. We maintain 100% visibility on all our mission operational costs and final rites expenditures.'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          },
          {
            id: 'homepage-transparency-stats',
            type: 'stats',
            title: 'Transparency Statistics',
            order: 2,
            isActive: true,
            content: {
              stats: [
                { label: 'Direct Mission Costs', percentage: '82%' },
                { label: 'Service Maintenance', percentage: '12%' },
                { label: 'Administrative Support', percentage: '6%' }
              ]
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'homepage-media',
        name: 'media',
        title: 'Media Recognition',
        order: 14,
        isActive: true,
        blocks: [
          {
            id: 'homepage-media-content',
            type: 'text',
            title: 'Media Content',
            order: 1,
            isActive: true,
            content: {
              heading: 'IN NATIONAL MEDIA',
              logos: ['TIMES OF INDIA', 'DAINIK BHASKAR', 'AAJ TAK', 'NDTV', 'HINDUSTAN TIMES']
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
  'about-page': {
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
              description: 'Our story of compassion and service to provide dignified cremation services to all'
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
  'services-page': {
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
              description: 'Comprehensive cremation services including body collection, last rites, and family support'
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
  'volunteer-page': {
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
              description: 'Become a volunteer and make a difference in providing dignified cremation services'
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
  'donate-page': {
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
              description: 'Your donation helps us provide free cremation services to those in need',
              ctaText: 'Donate Now',
              ctaLink: '/donate'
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
  'campaigns-page': {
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
              description: 'Awareness and outreach programs to promote dignified cremation services'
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
  'contact-page': {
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
              description: '24/7 helpline available for immediate cremation services and support'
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
  'how-it-works-page': {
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
              description: 'Step-by-step guide to our dignified cremation services and process'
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
  'gallery-page': {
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
              description: 'Photos and videos showcasing our work and community impact'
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
  'testimonials-page': {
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
              description: 'Heartfelt stories from families we have served with dignity and compassion'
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
  'faq-page': {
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
              description: 'Find answers to common questions about our cremation services and procedures'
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
  'our-reach-page': {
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
              description: 'Discover the cities and regions where Moksha Seva provides cremation services'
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
  'impact-page': {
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
              description: 'See the impact of our work through statistics, stories, and testimonials'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: 'content_manager',
            updatedBy: 'content_manager'
          }
        ]
      },
      {
        id: 'impact-stats',
        name: 'stats',
        title: 'Impact Statistics',
        order: 2,
        isActive: true,
        blocks: [
          {
            id: 'impact-stats-content',
            type: 'stats',
            title: 'Impact Statistics Block',
            order: 1,
            isActive: true,
            content: {
              stats: [
                { label: 'Lives Served', value: '10,000+', icon: 'users' },
                { label: 'Cities Covered', value: '50+', icon: 'map' },
                { label: 'Volunteers', value: '500+', icon: 'heart' },
                { label: 'Years of Service', value: '5+', icon: 'calendar' }
              ]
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
  'stories-page': {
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
              description: 'Inspiring stories of how Moksha Seva has helped families during difficult times'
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
  'why-moksha-seva-page': {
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
              description: 'Discover what makes us different - our commitment to dignity, compassion, and free service'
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
  'schemes-page': {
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
              description: 'Information about government schemes and benefits available for cremation services'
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
  'track-case-page': {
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
              description: 'Track the status of your cremation service request and get real-time updates'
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
  'report-page': {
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
              description: 'Request immediate cremation service through our 24/7 emergency helpline',
              ctaText: 'Report Now',
              ctaLink: '/report'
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
  'transparency-page': {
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
              description: 'View our financial reports, fund utilization, and organizational accountability'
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
  'legal-page': {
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
              description: 'Terms and conditions, compliance details, and legal policies for our services'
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
  'privacy-page': {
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
              description: 'Our privacy policy and data protection measures for your personal information'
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
};

// GET - Fetch page content
export async function GET(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'read');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');
    const contentId = searchParams.get('id');

    if (contentId) {
      const content = contentDB[contentId];
      if (!content) {
        return NextResponse.json(
          { success: false, message: 'Content not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, content });
    }

    if (page) {
      const contents = Object.values(contentDB).filter(content => content.page === page);
      return NextResponse.json({ success: true, contents });
    }

    // Return all content
    return NextResponse.json({ 
      success: true, 
      contents: Object.values(contentDB) 
    });

  } catch (error) {
    console.error('Content GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create new page content
export async function POST(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'create');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { page, sections } = body;

    if (!page || !sections || !Array.isArray(sections)) {
      return NextResponse.json(
        { success: false, message: 'Page and sections are required' },
        { status: 400 }
      );
    }

    // Validate all content blocks
    const validationErrors: string[] = [];
    sections.forEach((section: any) => {
      if (section.blocks && Array.isArray(section.blocks)) {
        section.blocks.forEach((block: ContentBlock) => {
          const validation = validateContentBlock(block);
          if (!validation.isValid) {
            validationErrors.push(...validation.errors);
          }
        });
      }
    });

    if (validationErrors.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Validation errors', errors: validationErrors },
        { status: 400 }
      );
    }

    const contentId = `${page}-${Date.now()}`;
    const content: PageContent = {
      id: contentId,
      page,
      sections,
      status: 'draft',
      version: 1,
      createdBy: user.id,
      updatedBy: user.id,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    contentDB[contentId] = content;

    return NextResponse.json({ 
      success: true, 
      message: 'Content created successfully',
      content 
    });

  } catch (error) {
    console.error('Content POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update existing page content
export async function PUT(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'update');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { id, sections, status } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Content ID is required' },
        { status: 400 }
      );
    }

    const existingContent = contentDB[id];
    if (!existingContent) {
      return NextResponse.json(
        { success: false, message: 'Content not found' },
        { status: 404 }
      );
    }

    // Validate content blocks if sections are being updated
    if (sections) {
      const validationErrors: string[] = [];
      sections.forEach((section: any) => {
        if (section.blocks && Array.isArray(section.blocks)) {
          section.blocks.forEach((block: ContentBlock) => {
            const validation = validateContentBlock(block);
            if (!validation.isValid) {
              validationErrors.push(...validation.errors);
            }
          });
        }
      });

      if (validationErrors.length > 0) {
        return NextResponse.json(
          { success: false, message: 'Validation errors', errors: validationErrors },
          { status: 400 }
        );
      }
    }

    // Update content
    const updatedContent: PageContent = {
      ...existingContent,
      ...(sections && { sections }),
      ...(status && { status: getNextContentStatus(existingContent.status, user.role) }),
      updatedBy: user.id,
      updatedAt: new Date()
    };

    // Handle publishing
    if (status === 'published' && canPublishContent(updatedContent, user.role)) {
      updatedContent.publishedAt = new Date();
    }

    contentDB[id] = updatedContent;

    return NextResponse.json({ 
      success: true, 
      message: 'Content updated successfully',
      content: updatedContent 
    });

  } catch (error) {
    console.error('Content PUT error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Delete page content
export async function DELETE(request: NextRequest) {
  try {
    const { user, error } = await requireAuth(request, 'content', 'delete');
    
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Content ID is required' },
        { status: 400 }
      );
    }

    if (!contentDB[id]) {
      return NextResponse.json(
        { success: false, message: 'Content not found' },
        { status: 404 }
      );
    }

    delete contentDB[id];

    return NextResponse.json({ 
      success: true, 
      message: 'Content deleted successfully' 
    });

  } catch (error) {
    console.error('Content DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}