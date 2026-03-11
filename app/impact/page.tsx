import type { Metadata } from "next";
import { SectionHeader, Container } from "@/components/ui/Elements";
import { Card } from "@/components/ui/Card";
import { 
  Heart, 
  Users, 
  Globe, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  MapPin,
  Calendar,
  Award,
  Target,
  BarChart3,
  Flame,
  Shield,
  Zap
} from "lucide-react";

export const metadata: Metadata = { title: "Our Impact - Moksha Seva" };

const impactNumbers = [
  { 
    icon: Flame, 
    number: "2,847", 
    label: "Dignified Cremations", 
    description: "Lives honored with respect and dignity",
    trend: "+23% this year"
  },
  { 
    icon: Users, 
    number: "1,200+", 
    label: "Families Supported", 
    description: "Families helped during their most difficult times",
    trend: "+18% this year"
  },
  { 
    icon: Globe, 
    number: "38", 
    label: "Cities Served", 
    description: "Across India, from metros to small towns",
    trend: "+12 new cities"
  },
  { 
    icon: Users, 
    number: "412", 
    label: "Active Volunteers", 
    description: "Dedicated saathis working across the country",
    trend: "+156 new volunteers"
  },
  { 
    icon: Clock, 
    number: "2.5 hrs", 
    label: "Average Response Time", 
    description: "From call to action across all locations",
    trend: "Improved by 30 mins"
  },
  { 
    icon: CheckCircle, 
    number: "100%", 
    label: "Transparency", 
    description: "Every case documented and publicly accessible",
    trend: "Always maintained"
  }
];

const yearlyProgress = [
  { year: "2018", cremations: 89, cities: 2, volunteers: 15, families: 67 },
  { year: "2019", cremations: 234, cities: 5, volunteers: 45, families: 189 },
  { year: "2020", cremations: 456, cities: 12, volunteers: 89, families: 378 },
  { year: "2021", cremations: 678, cities: 18, volunteers: 156, families: 567 },
  { year: "2022", cremations: 1234, cities: 26, volunteers: 234, families: 890 },
  { year: "2023", cremations: 1789, cities: 32, volunteers: 345, families: 1045 },
  { year: "2024", cremations: 2847, cities: 38, volunteers: 412, families: 1200 }
];

const impactAreas = [
  {
    title: "Emergency Response",
    icon: Zap,
    description: "24/7 helpline with rapid response teams",
    metrics: [
      { label: "Response Time", value: "2.5 hours average" },
      { label: "Success Rate", value: "98% cases resolved" },
      { label: "Coverage", value: "38 cities" }
    ]
  },
  {
    title: "Family Support",
    icon: Heart,
    description: "Comprehensive support for grieving families",
    metrics: [
      { label: "Families Helped", value: "1,200+ families" },
      { label: "Documentation", value: "100% legal compliance" },
      { label: "Follow-up", value: "30-day support period" }
    ]
  },
  {
    title: "Community Building",
    icon: Users,
    description: "Building networks of compassionate volunteers",
    metrics: [
      { label: "Active Volunteers", value: "412 saathis" },
      { label: "Training Programs", value: "24 sessions/year" },
      { label: "Retention Rate", value: "89% volunteer retention" }
    ]
  },
  {
    title: "System Reform",
    icon: Target,
    description: "Working with authorities to improve processes",
    metrics: [
      { label: "Police Partnerships", value: "12 districts" },
      { label: "Hospital Tie-ups", value: "8 major hospitals" },
      { label: "Process Improvement", value: "2 weeks → 48 hours" }
    ]
  }
];

const regionalImpact = [
  { region: "North India", cities: 12, cremations: 1089, volunteers: 156, highlight: "Delhi, Lucknow, Chandigarh" },
  { region: "West India", cities: 8, cremations: 678, volunteers: 98, highlight: "Mumbai, Pune, Ahmedabad" },
  { region: "South India", cities: 10, cremations: 734, volunteers: 112, highlight: "Chennai, Bangalore, Hyderabad" },
  { region: "East India", cities: 8, cremations: 346, volunteers: 46, highlight: "Kolkata, Bhubaneswar, Guwahati" }
];

const testimonialHighlights = [
  {
    quote: "Moksha Seva restored our faith in humanity during our darkest hour.",
    author: "Rajesh Kumar, Delhi",
    category: "Family Member"
  },
  {
    quote: "Their systematic approach has revolutionized how we handle unclaimed body cases.",
    author: "Inspector Amit Singh, Lucknow Police",
    category: "Government Partner"
  },
  {
    quote: "The transparency and efficiency is unmatched in the social sector.",
    author: "Dr. Priya Sharma, Hospital Administrator",
    category: "Healthcare Partner"
  }
];

export default function ImpactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <div className="max-w-3xl">
            <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Measuring Change ✦</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">
              Our Impact
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed">
              Six years of dedicated service, thousands of lives honored, and countless families 
              supported. Here's how we're creating lasting change across India.
            </p>
          </div>
        </Container>
      </section>

      {/* Key Impact Numbers */}
      <section className="py-20 bg-cream-50">
        <Container>
          <SectionHeader 
            tag="Key Metrics" 
            title="Impact by Numbers" 
            subtitle="Transparent data showing our real-world impact"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {impactNumbers.map((metric) => {
              const Icon = metric.icon;
              return (
                <Card key={metric.label} variant="elevated" padding="lg" className="text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-saffron-600" />
                  </div>
                  <div className="font-serif text-3xl font-bold text-stone-800 mb-2">{metric.number}</div>
                  <h3 className="font-semibold text-stone-800 mb-2">{metric.label}</h3>
                  <p className="text-stone-600 text-sm mb-3">{metric.description}</p>
                  <div className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3" />
                    {metric.trend}
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Yearly Progress */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader 
            tag="Growth Journey" 
            title="Our Progress Over the Years" 
            subtitle="Consistent growth in reach and impact since 2018"
          />
          
          <div className="overflow-x-auto">
            <div className="min-w-full">
              <div className="grid grid-cols-7 gap-4 mb-8">
                {yearlyProgress.map((year) => (
                  <Card key={year.year} variant="bordered" padding="md" className="text-center">
                    <div className="font-serif text-xl font-bold text-saffron-600 mb-3">{year.year}</div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <div className="font-semibold text-stone-800">{year.cremations}</div>
                        <div className="text-stone-500 text-xs">Cremations</div>
                      </div>
                      <div>
                        <div className="font-semibold text-stone-800">{year.cities}</div>
                        <div className="text-stone-500 text-xs">Cities</div>
                      </div>
                      <div>
                        <div className="font-semibold text-stone-800">{year.volunteers}</div>
                        <div className="text-stone-500 text-xs">Volunteers</div>
                      </div>
                      <div>
                        <div className="font-semibold text-stone-800">{year.families}</div>
                        <div className="text-stone-500 text-xs">Families</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Impact Areas */}
      <section className="py-20 bg-cream-50">
        <Container>
          <SectionHeader 
            tag="Focus Areas" 
            title="How We Create Impact" 
            subtitle="Four key areas where we're making a measurable difference"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {impactAreas.map((area) => {
              const Icon = area.icon;
              return (
                <Card key={area.title} variant="spiritual" padding="lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-gold-600" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-stone-800 mb-2">{area.title}</h3>
                      <p className="text-stone-600 text-sm">{area.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {area.metrics.map((metric) => (
                      <div key={metric.label} className="flex justify-between items-center py-2 border-b border-stone-100 last:border-0">
                        <span className="text-stone-600 text-sm">{metric.label}</span>
                        <span className="font-semibold text-stone-800 text-sm">{metric.value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Regional Impact */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader 
            tag="Geographic Reach" 
            title="Impact Across India" 
            subtitle="Our presence and impact across different regions of the country"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regionalImpact.map((region) => (
              <Card key={region.region} variant="bordered" padding="lg" className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-serif font-bold text-stone-800 mb-4">{region.region}</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Cities</span>
                    <span className="font-semibold text-stone-800">{region.cities}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Cremations</span>
                    <span className="font-semibold text-stone-800">{region.cremations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Volunteers</span>
                    <span className="font-semibold text-stone-800">{region.volunteers}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-stone-100">
                  <p className="text-stone-500 text-xs">Key Cities: {region.highlight}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonial Highlights */}
      <section className="py-20 bg-stone-900 text-white">
        <Container>
          <div className="text-center mb-12">
            <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Voices of Impact ✦</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-6">
              What People Say
            </h2>
            <p className="text-stone-300 text-lg max-w-2xl mx-auto">
              Real feedback from those whose lives have been touched by our work
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialHighlights.map((testimonial, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-saffron-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <blockquote className="text-stone-300 italic mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-white font-medium">{testimonial.author}</div>
                <div className="text-saffron-400 text-sm">{testimonial.category}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-saffron-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">
              Be Part of Our Growing Impact
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              Every donation, every volunteer hour, and every shared story helps us reach more 
              families and honor more lives. Join us in creating lasting change.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-saffron-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-saffron-700 transition-colors">
                Support Our Mission
              </button>
              <button className="border border-saffron-600 text-saffron-600 px-8 py-3 rounded-lg font-medium hover:bg-saffron-50 transition-colors">
                View Transparency Dashboard
              </button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}