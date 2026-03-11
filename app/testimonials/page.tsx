'use client';
import { useEffect, useState } from 'react';
import { SectionHeader, Container } from "@/components/ui/Elements";
import { Card } from "@/components/ui/Card";
import { Star, Quote, Heart, Users, MessageCircle, CheckCircle, User, Mail, MapPin, Briefcase, ChevronDown } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Family Member",
    city: "Delhi",
    rating: 5,
    text: "When my father passed away and we couldn't afford the cremation, Moksha Seva stepped in immediately. They handled everything with such dignity and respect. The entire process was transparent, and they kept us informed at every step. I can't thank them enough for their compassion during our difficult time.",
    category: "Family Support"
  },
  {
    name: "Dr. Priya Sharma",
    role: "Hospital Administrator",
    city: "Mumbai",
    rating: 5,
    text: "As a hospital administrator, I've worked with Moksha Seva for over 2 years. Their response time is incredible - usually within 2-3 hours of our call. They handle all documentation properly and maintain complete transparency. They've become our most trusted partner for unclaimed body cases.",
    category: "Healthcare Partner"
  },
  {
    name: "Inspector Amit Singh",
    role: "Police Officer",
    city: "Lucknow",
    rating: 5,
    text: "Moksha Seva has revolutionized how we handle unclaimed body cases. Earlier, these cases would drag on for weeks due to paperwork and coordination issues. Now, with their systematic approach and technology platform, cases are resolved within 24-48 hours. Excellent work!",
    category: "Government Partner"
  },
  {
    name: "Sunita Devi",
    role: "Volunteer",
    city: "Chennai",
    rating: 5,
    text: "I've been volunteering with Moksha Seva for 3 years. What I love most is their transparency - every case is documented, every rupee is accounted for. As a volunteer, I feel proud to be part of an organization that truly makes a difference while maintaining the highest standards of accountability.",
    category: "Volunteer"
  },
  {
    name: "Mohammed Rafiq",
    role: "Donor",
    city: "Bangalore",
    rating: 5,
    text: "I've been donating to Moksha Seva for 2 years. Their transparency dashboard shows exactly how my donations are being used. I can see the real impact - the number of cremations performed, families helped, and communities served. This level of transparency is rare and commendable.",
    category: "Donor"
  },
  {
    name: "Kavitha Rajan",
    role: "Social Worker",
    city: "Hyderabad",
    rating: 5,
    text: "Working in the social sector for 15 years, I've rarely seen an organization as efficient and transparent as Moksha Seva. They don't just perform cremations - they restore dignity to the departed and provide closure to families. Their work is truly transformational.",
    category: "Social Worker"
  },
  {
    name: "Arjun Bhatia",
    role: "Corporate Partner",
    city: "Pune",
    rating: 5,
    text: "Our company has been supporting Moksha Seva through CSR initiatives. Their professional approach, detailed reporting, and measurable impact make them an ideal partner. They provide quarterly reports with photos, case studies, and financial breakdowns. Highly recommended!",
    category: "Corporate Partner"
  },
  {
    name: "Meera Iyer",
    role: "Beneficiary Family",
    city: "Kolkata",
    rating: 5,
    text: "When my elderly neighbor passed away with no family, I didn't know what to do. Moksha Seva not only arranged the cremation but also helped with all legal formalities. They treated her with the same respect as they would their own family member. Truly blessed to have such organizations.",
    category: "Community Member"
  }
];

const stats = [
  { icon: Users, number: "2,847", label: "Families Served", color: "text-blue-600" },
  { icon: Heart, number: "98%", label: "Satisfaction Rate", color: "text-red-600" },
  { icon: MessageCircle, number: "1,200+", label: "Testimonials", color: "text-green-600" },
  { icon: CheckCircle, number: "100%", label: "Transparency", color: "text-purple-600" }
];

const categories = [
  { name: "All", count: testimonials.length },
  { name: "Family Support", count: testimonials.filter(t => t.category === "Family Support").length },
  { name: "Healthcare Partner", count: testimonials.filter(t => t.category === "Healthcare Partner").length },
  { name: "Government Partner", count: testimonials.filter(t => t.category === "Government Partner").length },
  { name: "Volunteer", count: testimonials.filter(t => t.category === "Volunteer").length },
  { name: "Donor", count: testimonials.filter(t => t.category === "Donor").length }
];

export default function TestimonialsPage() {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Testimonials & Feedback - Moksha Seva";
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <div className="max-w-3xl">
            <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Voices of Impact ✦</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">
              Testimonials & Feedback
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed">
              Real stories from families, partners, volunteers, and communities whose lives have been 
              touched by Moksha Seva's mission of dignity and compassion.
            </p>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 bg-cream-50">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} variant="elevated" padding="lg" className="text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${stat.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="font-serif text-2xl font-bold text-stone-800 mb-1">{stat.number}</div>
                  <div className="text-stone-600 text-sm">{stat.label}</div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-stone-100">
        <Container>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.name}
                className="px-4 py-2 rounded-full border border-stone-200 text-stone-600 hover:border-saffron-300 hover:text-saffron-600 hover:bg-saffron-50 transition-colors text-sm font-medium"
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader 
            tag="Real Stories" 
            title="What People Say About Us" 
            subtitle="Authentic feedback from those who have experienced our services firsthand"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} variant="bordered" padding="lg" className="relative">
                <div className="absolute top-4 right-4">
                  <Quote className="w-6 h-6 text-saffron-200" />
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-stone-600 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="border-t border-stone-100 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-saffron-400 to-gold-500 rounded-full flex items-center justify-center text-white font-serif font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-800">{testimonial.name}</h4>
                      <p className="text-stone-500 text-sm">{testimonial.role}</p>
                      <p className="text-stone-400 text-xs">{testimonial.city}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="inline-block px-3 py-1 bg-saffron-50 text-saffron-700 text-xs font-medium rounded-full">
                      {testimonial.category}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Feedback Form Section */}
      <section className="py-20 bg-gradient-to-br from-cream-50 to-saffron-50/30">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-saffron-600 text-sm font-bold tracking-widest uppercase mb-4 block">
                ✦ Share Your Experience ✦
              </span>
              <h2 className="font-serif text-4xl font-bold text-stone-800 mb-6">
                We Value Your Feedback
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed max-w-2xl mx-auto">
                Your experience helps us improve our services and serve the community better. 
                Every voice matters in our mission of dignity and compassion.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl shadow-2xl border border-stone-100 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-saffron-600 to-gold-500 px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">Share Your Story</h3>
                    <p className="text-white/90 text-sm">Help us serve the community better</p>
                  </div>
                </div>
              </div>

              <form className="p-8 space-y-8" onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                
                const feedbackData = {
                  name: formData.get('name'),
                  email: formData.get('email'),
                  role: formData.get('role'),
                  city: formData.get('city'),
                  rating: formData.get('rating'),
                  feedback: formData.get('feedback'),
                  consent: formData.get('consent') === 'on'
                };

                try {
                  const response = await fetch('/api/feedback/submit', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(feedbackData),
                  });

                  const result = await response.json();
                  
                  if (response.ok) {
                    alert('Thank you for your feedback! We appreciate your input.');
                    (e.target as HTMLFormElement).reset();
                    setSelectedRating(null); // Reset rating state
                  } else {
                    console.error('Feedback submission failed:', result);
                    alert(`Failed to submit feedback: ${result.error || 'Unknown error'}. Please try again.`);
                  }
                } catch (error) {
                  console.error('Error submitting feedback:', error);
                  alert('Failed to submit feedback due to network error. Please check your connection and try again.');
                }
              }}>
                {/* Personal Information */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                    <User className="w-5 h-5 text-saffron-600" />
                    Personal Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-stone-700">
                        Your Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          required
                          className="w-full px-4 py-4 pl-12 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-all duration-200 bg-stone-50 focus:bg-white"
                          placeholder="Enter your full name"
                        />
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-stone-700">
                        Email Address *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full px-4 py-4 pl-12 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-all duration-200 bg-stone-50 focus:bg-white"
                          placeholder="Enter your email address"
                        />
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-stone-700">
                        Your Role/Relationship
                      </label>
                      <div className="relative">
                        <select 
                          name="role"
                          className="w-full px-4 py-4 pl-12 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-all duration-200 bg-stone-50 focus:bg-white appearance-none"
                        >
                          <option value="">Select your role</option>
                          <option value="family">👨‍👩‍👧‍👦 Family Member</option>
                          <option value="volunteer">🤝 Volunteer</option>
                          <option value="donor">❤️ Donor</option>
                          <option value="partner">🏢 Partner Organization</option>
                          <option value="healthcare">🏥 Healthcare Professional</option>
                          <option value="government">🏛️ Government Official</option>
                          <option value="community">🌍 Community Member</option>
                          <option value="other">📝 Other</option>
                        </select>
                        <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-stone-700">
                        City
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="city"
                          className="w-full px-4 py-4 pl-12 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-all duration-200 bg-stone-50 focus:bg-white"
                          placeholder="Enter your city"
                        />
                        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating Section */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                    <Star className="w-5 h-5 text-saffron-600" />
                    Rate Your Experience *
                  </h4>
                  <div className="bg-gradient-to-r from-saffron-50 to-gold-50 rounded-2xl p-6">
                    <p className="text-stone-600 text-sm mb-4">How would you rate your overall experience with Moksha Seva?</p>
                    <div className="flex items-center justify-center gap-3">
                      {[1, 2, 3, 4, 5].map((rating) => {
                        const isSelected = selectedRating === rating;
                        const isHovered = hoveredRating !== null && rating <= hoveredRating;
                        const shouldHighlight = isSelected || (hoveredRating === null && selectedRating !== null && rating <= selectedRating) || isHovered;
                        
                        return (
                          <label 
                            key={rating} 
                            className="cursor-pointer group"
                            onMouseEnter={() => setHoveredRating(rating)}
                            onMouseLeave={() => setHoveredRating(null)}
                          >
                            <input
                              type="radio"
                              name="rating"
                              value={rating}
                              required
                              checked={selectedRating === rating}
                              onChange={() => setSelectedRating(rating)}
                              className="sr-only"
                            />
                            <div className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 group-hover:bg-white/50">
                              <Star 
                                className={`w-8 h-8 transition-all duration-200 ${
                                  shouldHighlight 
                                    ? 'text-yellow-500 fill-yellow-500 scale-110' 
                                    : 'text-stone-300 hover:text-yellow-400 hover:fill-yellow-400'
                                }`} 
                              />
                              <span className={`text-xs font-medium transition-all duration-200 ${
                                shouldHighlight 
                                  ? 'text-yellow-600 font-bold' 
                                  : 'text-stone-500'
                              }`}>
                                {rating === 1 ? 'Poor' : rating === 2 ? 'Fair' : rating === 3 ? 'Good' : rating === 4 ? 'Very Good' : 'Excellent'}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    {selectedRating && (
                      <div className="mt-4 text-center">
                        <p className="text-sm text-saffron-700 font-medium">
                          You selected: {selectedRating === 1 ? 'Poor' : selectedRating === 2 ? 'Fair' : selectedRating === 3 ? 'Good' : selectedRating === 4 ? 'Very Good' : 'Excellent'} ({selectedRating}/5 stars)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Feedback Section */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-saffron-600" />
                    Your Feedback *
                  </h4>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-stone-700">
                      Share your experience with us
                    </label>
                    <textarea
                      name="feedback"
                      required
                      rows={6}
                      className="w-full px-4 py-4 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-all duration-200 bg-stone-50 focus:bg-white resize-none"
                      placeholder="Tell us about your experience with Moksha Seva. What did we do well? How can we improve? Your honest feedback helps us serve the community better..."
                    />
                    <p className="text-xs text-stone-500">Minimum 10 characters required</p>
                  </div>
                </div>

                {/* Consent Section */}
                <div className="bg-blue-50 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <input
                      type="checkbox"
                      name="consent"
                      id="consent"
                      className="w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500 mt-0.5"
                    />
                    <div>
                      <label htmlFor="consent" className="text-sm font-medium text-stone-700 cursor-pointer">
                        Permission to Use Feedback
                      </label>
                      <p className="text-xs text-stone-600 mt-1">
                        I consent to Moksha Seva using my feedback for promotional purposes, including but not limited to website testimonials, social media posts, and marketing materials. Your personal information will be handled according to our privacy policy.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-saffron-600 to-gold-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:from-saffron-700 hover:to-gold-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
                  >
                    <Heart className="w-5 h-5" />
                    Submit Your Feedback
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <p className="text-center text-xs text-stone-500 mt-3">
                    Your feedback is valuable to us and helps improve our services
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-saffron-50 border-t border-saffron-100">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Our commitment to transparency, dignity, and compassion has earned the trust of 
              families, partners, and communities across India.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "2,847+ Families Served",
              "412 Active Volunteers",
              "38 Cities Covered",
              "98% Satisfaction Rate"
            ].map((stat) => (
              <div key={stat} className="text-center">
                <div className="bg-white rounded-lg p-4 border border-saffron-100">
                  <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-stone-700 text-sm font-medium">{stat}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}