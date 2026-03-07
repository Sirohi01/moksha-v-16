"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { BookOpen, ShieldCheck, Mail, Phone, ChevronRight, Scale, Gavel, HelpCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function SchemesPage() {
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

                  <button className="flex items-center gap-4 mt-12 text-[10px] font-black uppercase tracking-widest text-[#7ab800] hover:text-[#5b8a00] transition-colors">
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
    </main>
  );
}
