'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { SectionHeader, Container } from "@/components/ui/Elements";
import { Card } from "@/components/ui/Card";
import { 
  Heart, 
  Shield, 
  Users, 
  BarChart3, 
  Clock, 
  CheckCircle, 
  Globe, 
  Award,
  Target,
  Zap,
  Eye,
  Handshake,
  MapPin,
  TrendingUp,
  Star,
  Flame
} from "lucide-react";

const whyChooseUs = [
  {
    icon: Shield,
    title: "100% Transparency",
    description: "Every case documented, every rupee tracked. Real-time dashboard shows exactly how your support creates impact.",
    stats: "2,847 cases publicly documented"
  },
  {
    icon: Clock,
    title: "Rapid Response",
    description: "24/7 helpline with average response time of 2-3 hours. No bureaucratic delays, no red tape.",
    stats: "Average 2.5 hour response time"
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "412 active volunteers across 38 cities. Local presence ensures cultural sensitivity and quick action.",
    stats: "412 volunteers, 38 cities"
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "6 years of consistent service with 98% satisfaction rate from families and partners.",
    stats: "98% satisfaction rate"
  },
  {
    icon: Handshake,
    title: "Official Partnerships",
    description: "Formal partnerships with police departments, hospitals, and municipal authorities ensure smooth operations.",
    stats: "12 police districts, 8 hospitals"
  },
  {
    icon: Eye,
    title: "Dignity First",
    description: "Every individual treated with respect regardless of identity, religion, or social status. No discrimination, ever.",
    stats: "Zero discrimination policy"
  }
];

const impactStats = [
  { icon: Heart, number: "2,847", label: "Lives Honored", description: "Dignified cremations performed", color: "red" },
  { icon: Users, number: "1,200+", label: "Families Helped", description: "Families supported through crisis", color: "blue" },
  { icon: Globe, number: "38", label: "Cities Served", description: "Across India", color: "green" },
  { icon: Clock, number: "24/7", label: "Always Available", description: "Round-the-clock helpline", color: "purple" },
  { icon: CheckCircle, number: "100%", label: "Transparency", description: "Every case publicly documented", color: "orange" },
  { icon: TrendingUp, number: "98%", label: "Satisfaction", description: "From families and partners", color: "pink" }
];

const whoWeServe = [
  {
    title: "Unclaimed Bodies",
    description: "Individuals who pass away without family or whose families cannot be located",
    icon: MapPin,
    impact: "1,847 cases handled",
    details: "Working with police and hospitals to ensure no one is left without dignity"
  },
  {
    title: "Destitute Families",
    description: "Families who cannot afford cremation costs due to financial constraints",
    icon: Heart,
    impact: "1,000+ families supported",
    details: "Complete cremation services provided free of cost with full documentation"
  },
  {
    title: "Emergency Cases",
    description: "Urgent situations requiring immediate intervention and support",
    icon: Zap,
    impact: "24/7 response system",
    details: "Average response time of 2.5 hours across all our service areas"
  },
  {
    title: "Abandoned Elderly",
    description: "Senior citizens who have been abandoned or have no family support",
    icon: Users,
    impact: "Special care protocol",
    details: "Dedicated volunteers ensure extra care and attention for elderly cases"
  }
];

const impactStories = [
  {
    title: "The Railway Station Case",
    location: "Delhi",
    description: "An unclaimed body at New Delhi Railway Station was lying for 3 days due to paperwork delays. Our team coordinated with police, completed all formalities, and performed cremation within 6 hours of being contacted.",
    impact: "Response time: 6 hours",
    category: "Emergency Response"
  },
  {
    title: "The Migrant Worker Family",
    location: "Mumbai",
    description: "A migrant worker's family couldn't afford cremation costs. We not only arranged the cremation but also helped them with legal documentation and connected them with government welfare schemes.",
    impact: "Complete family support",
    category: "Family Support"
  },
  {
    title: "The Hospital Partnership",
    location: "Chennai",
    description: "Partnered with Government General Hospital to streamline unclaimed body processes. Reduced average case resolution time from 2 weeks to 48 hours.",
    impact: "2 weeks → 48 hours",
    category: "System Improvement"
  }
];

const whyItMatters = [
  {
    title: "Preserving Human Dignity",
    description: "Every human being deserves a respectful farewell, regardless of their circumstances in life.",
    icon: Heart
  },
  {
    title: "Supporting Vulnerable Families",
    description: "Financial crisis shouldn't prevent families from honoring their loved ones with dignity.",
    icon: Shield
  },
  {
    title: "Strengthening Social Fabric",
    description: "Our work brings communities together and reinforces our shared humanity.",
    icon: Users
  },
  {
    title: "Creating Systemic Change",
    description: "We're building systems that ensure no one is forgotten or left behind.",
    icon: Target
  }
];

export default function WhyMokshaSevaPage() {
  useEffect(() => {
    document.title = "Why Moksha Seva - Our Impact & Mission";
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Moksha Seva - Liberation Through Service',
        text: 'Join our mission to restore dignity to the departed. Every soul deserves a respectful farewell.',
        url: window.location.origin,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      const shareText = `Join Moksha Seva's mission to restore dignity to the departed. Every soul deserves a respectful farewell. ${window.location.origin}`;
      navigator.clipboard.writeText(shareText).then(() => {
        alert('Mission details copied to clipboard! Share it with others.');
      });
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <div className="max-w-4xl">
            <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Our Purpose ✦</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">
              Why Moksha Seva Matters
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-8">
              In a world where dignity can be forgotten in death, we stand as guardians of humanity's 
              final promise - that every soul deserves respect, every family deserves support, and 
              every community deserves compassion.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                <Flame className="w-4 h-4 text-saffron-400" />
                <span className="text-sm font-medium">2,847 Lives Honored</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                <Users className="w-4 h-4 text-saffron-400" />
                <span className="text-sm font-medium">1,200+ Families Supported</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                <Globe className="w-4 h-4 text-saffron-400" />
                <span className="text-sm font-medium">38 Cities Served</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-cream-50">
        <Container>
          <SectionHeader 
            tag="Our Impact" 
            title="Numbers That Tell Our Story" 
            subtitle="Real impact measured through transparent data and community feedback"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {impactStats.map((stat) => {
              const Icon = stat.icon;
              const colorClasses = {
                red: "bg-red-50 text-red-600",
                blue: "bg-blue-50 text-blue-600",
                green: "bg-green-50 text-green-600",
                purple: "bg-purple-50 text-purple-600",
                orange: "bg-orange-50 text-orange-600",
                pink: "bg-pink-50 text-pink-600"
              };
              
              return (
                <Card key={stat.label} variant="elevated" padding="lg" className="text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="font-serif text-2xl font-bold text-stone-800 mb-1">{stat.number}</div>
                  <div className="text-stone-700 font-medium text-sm mb-1">{stat.label}</div>
                  <div className="text-stone-500 text-xs">{stat.description}</div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader 
            tag="Why Choose Us" 
            title="What Makes Moksha Seva Different" 
            subtitle="Our unique approach combines technology, transparency, and compassion"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} variant="bordered" padding="lg" className="hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-saffron-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-saffron-600" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-stone-800 mb-2">{item.title}</h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-3">{item.description}</p>
                      <div className="inline-block bg-saffron-50 text-saffron-700 text-xs font-medium px-3 py-1 rounded-full">
                        {item.stats}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Who We Serve */}
      <section className="py-20 bg-cream-50">
        <Container>
          <SectionHeader 
            tag="Who We Serve" 
            title="Our Community Impact" 
            subtitle="Understanding the diverse needs of those we serve"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whoWeServe.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} variant="spiritual" padding="lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-gold-600" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-stone-800 mb-2">{service.title}</h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-3">{service.description}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 text-saffron-500" />
                        <span className="text-saffron-700 text-sm font-medium">{service.impact}</span>
                      </div>
                      <p className="text-stone-500 text-xs">{service.details}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader 
            tag="Real Impact" 
            title="Stories of Change" 
            subtitle="How we're making a difference, one case at a time"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {impactStories.map((story, index) => (
              <Card key={index} variant="elevated" padding="lg">
                <div className="mb-4">
                  <span className="inline-block bg-saffron-100 text-saffron-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
                    {story.category}
                  </span>
                  <h3 className="font-serif font-bold text-stone-800 mb-1">{story.title}</h3>
                  <p className="text-stone-500 text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {story.location}
                  </p>
                </div>
                
                <p className="text-stone-600 text-sm leading-relaxed mb-4">{story.description}</p>
                
                <div className="border-t border-stone-100 pt-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-700 font-medium text-sm">{story.impact}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Why It Matters */}
      <section className="py-20 bg-stone-900 text-white">
        <Container>
          <div className="text-center mb-12">
            <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Our Philosophy ✦</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-6">
              Why This Work Matters
            </h2>
            <p className="text-stone-300 text-lg max-w-3xl mx-auto">
              Beyond the numbers and statistics lies a fundamental truth: every human life has value, 
              and every death deserves dignity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyItMatters.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.title} className="text-center">
                  <div className="w-16 h-16 bg-saffron-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-white mb-3">{reason.title}</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">{reason.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-saffron-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">
              Join Our Mission of Dignity
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              Whether through donations, volunteering, or spreading awareness, you can be part of 
              ensuring that no one is forgotten in their final moments.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card variant="bordered" padding="lg" className="text-center hover:shadow-lg transition-shadow">
                <Heart className="w-8 h-8 text-red-600 mx-auto mb-4" />
                <h3 className="font-serif font-bold text-stone-800 mb-2">Donate</h3>
                <p className="text-stone-600 text-sm mb-4">Support our mission with a contribution</p>
                <Link href="/donate">
                  <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
                    Donate Now
                  </button>
                </Link>
              </Card>
              
              <Card variant="bordered" padding="lg" className="text-center hover:shadow-lg transition-shadow">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-serif font-bold text-stone-800 mb-2">Volunteer</h3>
                <p className="text-stone-600 text-sm mb-4">Join our community of compassionate volunteers</p>
                <Link href="/volunteer">
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Become a Volunteer
                  </button>
                </Link>
              </Card>
              
              <Card variant="bordered" padding="lg" className="text-center hover:shadow-lg transition-shadow">
                <Globe className="w-8 h-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-serif font-bold text-stone-800 mb-2">Spread Awareness</h3>
                <p className="text-stone-600 text-sm mb-4">Help us reach more communities in need</p>
                <button 
                  onClick={handleShare}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Share Our Mission
                </button>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}