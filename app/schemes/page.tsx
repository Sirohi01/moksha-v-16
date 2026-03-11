"use client";
import React, { useState } from "react";
import { Container } from "@/components/ui/Elements";
import { BookOpen, ShieldCheck, Mail, Phone, ChevronRight, Scale, Gavel, HelpCircle, X, User, FileText } from "lucide-react";
import Button from "@/components/ui/Button";

export default function SchemesPage() {
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    schemeName: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/scheme-requests/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        console.error('Failed to submit scheme request:', data.message);
        // You could add error handling here
      }
    } catch (error) {
      console.error('Error submitting scheme request:', error);
      // You could add error handling here
    }
  };

  const openForm = (schemeTitle: string) => {
    setSelectedScheme(schemeTitle);
    setForm({ ...form, schemeName: schemeTitle });
    setSubmitted(false);
  };

  const closeForm = () => {
    setSelectedScheme(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      schemeName: "",
      message: ""
    });
    setSubmitted(false);
  };

  const schemes = [
    {
      title: "Family Pension Scheme",
      authority: "Govt. of India",
      eligibility: "Widows/Dependents of deceased daily wagers.",
      benefits: "Monthly financial aid + health coverage.",
      status: "Active",
      desc: "A central scheme designed to provide immediate survival support to families who have lost their primary breadwinner."
    },
    {
      title: "Antyodaya Anna Yojana",
      authority: "Ministry of Consumer Affairs",
      eligibility: "BPL (Below Poverty Line) individuals.",
      benefits: "Subsidized food grain support.",
      status: "Verified",
      desc: "For the poorest of the poor, ensuring that even after a family tragedy, no one goes hungry."
    },
    {
      title: "State Funeral Assistance",
      authority: "UP / Haryana / Delhi Govt",
      eligibility: "Destitute individuals with no family.",
      benefits: "₹2,000 - ₹5,000 for final rites.",
      status: "Critical",
      desc: "Regional schemes that provide financial reimbursement for cremation costs to NGOs or nearby kin."
    }
  ];

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="bg-stone-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <Container>
          <div className="max-w-3xl text-left">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-6">
              <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">RESOURCES & SUPPORT</p>
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.85] mb-8">GOVERNMENT <br /><span className="text-[#7ab800]">SCHEMES</span></h1>
            <p className="text-stone-400 text-lg md:text-xl font-medium leading-relaxed">
              We help destitute families and individuals navigate the complex world of
              government welfare, ensuring they get the aid they are entitled to.
            </p>
          </div>
        </Container>
      </section>

      {/* Schemes Grid */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12">
            {schemes.map((scheme, i) => (
              <div key={i} className="bg-white p-10 md:p-16 rounded-[4rem] border border-stone-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all group overflow-hidden relative text-left flex flex-col lg:flex-row gap-12">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7ab800]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-[#7ab800]/10 transition-colors" />

                <div className="lg:w-1/3">
                  <div className="w-16 h-16 rounded-3xl bg-stone-50 flex items-center justify-center mb-10 group-hover:bg-[#7ab800]/10 transition-colors text-[#7ab800]">
                    <BookOpen size={32} />
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 text-stone-800 leading-none">{scheme.title}</h3>
                  <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-widest mb-6">{scheme.authority}</p>
                  <div className="inline-block px-4 py-1 rounded-full bg-stone-50 border border-stone-100 text-[10px] font-black uppercase tracking-widest text-stone-400">
                    Status: {scheme.status}
                  </div>
                </div>

                <div className="lg:w-2/3 flex flex-col justify-between">
                  <p className="text-stone-500 font-medium text-lg leading-relaxed mb-10">
                    {scheme.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-stone-50 pt-10">
                    <div>
                      <p className="text-stone-400 font-black text-[9px] uppercase tracking-widest mb-2 leading-none">Who can apply?</p>
                      <p className="text-stone-800 font-black text-xs uppercase tracking-widest">{scheme.eligibility}</p>
                    </div>
                    <div>
                      <p className="text-stone-400 font-black text-[9px] uppercase tracking-widest mb-2 leading-none">Key Benefits</p>
                      <p className="text-[#7ab800] font-black text-xs uppercase tracking-widest">{scheme.benefits}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => openForm(scheme.title)}
                    className="flex items-center gap-4 mt-12 text-[10px] font-black uppercase tracking-widest text-[#7ab800] hover:text-[#5b8a00] transition-colors"
                  >
                    Request Assistance for this Scheme <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Help Section */}
      <section className="py-24 bg-white border-t border-stone-100">
        <Container>
          <div className="max-w-5xl mx-auto bg-stone-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden group">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#7ab800]/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-800/50 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-20">
              <div className="lg:w-3/5">
                <div className="w-14 h-14 rounded-2xl bg-[#7ab800] flex items-center justify-center mb-10 shadow-[0_0_30px_rgba(122,184,0,0.3)] group-hover:scale-110 transition-transform duration-500">
                  <HelpCircle size={28} className="text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                  NEED HELP <br />
                  <span className="text-[#7ab800]">FOR APPLYING?</span>
                </h2>
                <p className="text-stone-400 font-medium text-lg leading-relaxed max-w-xl">
                  Dealing with government paperwork can be overwhelming during a crisis.
                  Our trained volunteers will help you navigate the entire process, 100% free.
                </p>
              </div>

              <div className="lg:w-2/5 w-full">
                <div className="space-y-10">
                  {/* Call Action */}
                  <a href="tel:+911800123456" className="flex items-center gap-6 group/link">
                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover/link:border-[#7ab800] group-hover/link:bg-[#7ab800]/5 transition-all">
                      <Phone className="text-stone-500 group-hover/link:text-[#7ab800] transition-colors" size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-500 mb-1">CALL US</p>
                      <p className="text-2xl font-black tracking-tighter text-white group-hover/link:text-[#7ab800] transition-colors leading-none">1800-123-456</p>
                    </div>
                  </a>

                  {/* Email Action */}
                  <a href="mailto:schemes@mokshaseva.org" className="flex items-center gap-6 group/link">
                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover/link:border-[#7ab800] group-hover/link:bg-[#7ab800]/5 transition-all">
                      <Mail className="text-stone-500 group-hover/link:text-[#7ab800] transition-colors" size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-500 mb-1">EMAIL SUPPORT</p>
                      <p className="text-xl font-black tracking-tighter text-white group-hover/link:text-[#7ab800] transition-colors leading-none">schemes@mokshaseva.org</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Form Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] flex items-center justify-center p-4" onClick={closeForm}>
          <div className="bg-white rounded-[3rem] max-w-2xl w-full max-h-[85vh] shadow-2xl relative flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Close Button - Fixed at top */}
            <button
              onClick={closeForm}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-all z-20 shadow-lg"
            >
              <X size={20} className="text-stone-600" />
            </button>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              {submitted ? (
              // Success State
              <div className="p-12 md:p-16 text-center">
                <div className="w-24 h-24 rounded-full bg-[#7ab800] flex items-center justify-center mx-auto mb-8">
                  <ShieldCheck className="text-white" size={48} />
                </div>
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-stone-900 mb-6 leading-none">REQUEST RECEIVED!</h2>
                <p className="text-stone-600 font-medium text-lg leading-relaxed mb-8">
                  Thank you for reaching out. Our schemes assistance team will contact you within 24 hours to help you with the application process.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button onClick={closeForm} className="bg-stone-900 text-white px-10 py-5 font-black uppercase tracking-widest">
                    CLOSE
                  </Button>
                  <button 
                    onClick={() => setSubmitted(false)} 
                    className="bg-white border-2 border-stone-200 text-stone-900 px-10 py-5 rounded-full font-black uppercase tracking-widest text-[12px] hover:border-[#7ab800] transition-all"
                  >
                    SUBMIT ANOTHER REQUEST
                  </button>
                </div>
              </div>
            ) : (
              // Form State
              <div className="p-8 md:p-12">
                <div className="mb-8">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-4">
                    <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">SCHEME ASSISTANCE</p>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-stone-900 mb-4 leading-none">
                    REQUEST HELP FOR<br />
                    <span className="text-[#7ab800]">{selectedScheme}</span>
                  </h2>
                  <p className="text-stone-500 font-medium leading-relaxed">
                    Fill in your details and our team will guide you through the entire application process.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-stone-700 font-black text-[10px] uppercase tracking-widest mb-2">FULL NAME *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-[#7ab800] focus:ring-4 focus:ring-[#7ab800]/10 outline-none transition-all font-medium"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-stone-700 font-black text-[10px] uppercase tracking-widest mb-2">EMAIL ADDRESS *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-[#7ab800] focus:ring-4 focus:ring-[#7ab800]/10 outline-none transition-all font-medium"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-700 font-black text-[10px] uppercase tracking-widest mb-2">PHONE NUMBER *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-[#7ab800] focus:ring-4 focus:ring-[#7ab800]/10 outline-none transition-all font-medium"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-black text-[10px] uppercase tracking-widest mb-2">FULL ADDRESS *</label>
                    <textarea
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      rows={3}
                      className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-[#7ab800] focus:ring-4 focus:ring-[#7ab800]/10 outline-none transition-all font-medium resize-none"
                      placeholder="Complete address with city and state"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-black text-[10px] uppercase tracking-widest mb-2">ADDITIONAL DETAILS (OPTIONAL)</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-[#7ab800] focus:ring-4 focus:ring-[#7ab800]/10 outline-none transition-all font-medium resize-none"
                      placeholder="Any specific questions or urgent requirements..."
                    />
                  </div>

                  <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
                    <p className="text-amber-800 text-sm font-medium leading-relaxed">
                      <strong className="font-black">Note:</strong> Our team will contact you within 24 hours to verify your eligibility and guide you through the documentation process. All assistance is completely free.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#7ab800] hover:bg-[#5b8a00] text-white py-5 font-black uppercase tracking-widest shadow-xl"
                  >
                    SUBMIT REQUEST
                  </Button>

                  <p className="text-stone-400 text-[10px] text-center uppercase tracking-widest leading-relaxed">
                    Your information is confidential and will only be used for scheme assistance.
                  </p>
                </form>
              </div>
            )}
            </div>
          </div>
        </div>
      )}

      {/* Custom Scrollbar Styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          margin: 1.5rem 0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d6d3d1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a29e;
        }
      `}</style>
    </main>
  );
}
