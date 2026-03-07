"use client";
import React, { useState } from "react";
import { Container } from "@/components/ui/Elements";
import { Search, ChevronRight, Mail, Phone, Heart, Users, ShieldCheck, Globe, HelpCircle, FileText, Anchor, MessageSquareMore } from "lucide-react";
import Button from "@/components/ui/Button";

const faqs = [
    {
        category: "General",
        icon: HelpCircle,
        questions: [
            { q: "How many cities are you active in?", a: "We are currently active in 38 major cities across India with a 24/7 rapid response network." },
            { q: "Is registration required for volunteers?", a: "Yes, all Saathis undergo a mandatory 7-day training and psychological vetting process." }
        ]
    },
    {
        category: "Donations",
        icon: Heart,
        questions: [
            { q: "Can I donate in memory of someone?", a: "Absolutely. Our 'Tribute' page allows you to sponsor rites in honor of a loved one's anniversary or birthday." },
            { q: "Is my donation tax exempt?", a: "Yes, all donations to Moksha Seva Trust are tax-exempt under section 80G of the Income Tax Act." }
        ]
    },
    {
        category: "Operational",
        icon: Globe,
        questions: [
            { q: "What is the average response time?", a: "Our dedicated response ambulance aims to arrive within 60-90 minutes of an emergency call." },
            { q: "Do you handle all religions?", a: "Our primary mission centers on Hindu final rites; however, we assist in connecting cases of other faiths to their respective communities." }
        ]
    }
];

export default function HelpCenterPage() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <main className="min-h-screen bg-[#fafaf9]">
            {/* Search Header */}
            <section className="bg-stone-900 border-b border-[#7ab800]/20 py-32 text-white relative overflow-hidden text-center">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <Container className="relative z-10 text-center">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8 backdrop-blur-md">
                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">HELP & SUPPORT CENTER</p>
                    </div>
                    <h1 className="font-serif text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-12 italic">HOW CAN WE <br /><span className="text-[#7ab800] not-italic">GUIDE YOU?</span></h1>

                    <div className="max-w-2xl mx-auto relative group">
                        <div className="absolute inset-0 bg-[#7ab800]/5 blur-3xl rounded-full translate-y-4 group-hover:bg-[#7ab800]/10 transition-all opacity-40" />
                        <div className="relative flex items-center bg-white rounded-full h-16 md:h-20 px-8 shadow-2xl overflow-hidden border border-stone-100">
                            <Search className="text-stone-400 mr-4" size={24} />
                            <input
                                type="text"
                                placeholder="SEARCH FOR TOPICS, GUIDELINES, OR REGISTRATION"
                                className="flex-1 h-full bg-transparent outline-none text-stone-900 font-medium text-sm md:text-base placeholder:text-stone-300"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="hidden md:block bg-[#7ab800] text-white px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl shadow-[#7ab800]/20">SEARCH</button>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Support Categories Section */}
            <section className="py-24">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                        {faqs.map((cat, i) => (
                            <div key={i} className="text-left bg-white p-12 rounded-[4rem] border border-stone-100 shadow-sm hover:translate-y-[-4px] transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7ab800]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-[#7ab800]/10 transition-colors" />
                                <div className="w-16 h-16 rounded-3xl bg-stone-50 flex items-center justify-center mb-10 group-hover:bg-[#7ab800] group-hover:text-white transition-all text-[#7ab800]">
                                    <cat.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tighter mb-8 text-stone-900 border-b border-stone-50 pb-6">{cat.category.toUpperCase()}</h3>
                                <div className="space-y-8">
                                    {cat.questions.map((q, idx) => (
                                        <div key={idx} className="cursor-pointer group/q">
                                            <p className="font-black text-[12px] uppercase tracking-widest text-[#7ab800] mb-2 leading-tight group-hover/q:translate-x-1 transition-transform">{q.q}</p>
                                            <p className="text-stone-500 text-xs leading-relaxed opacity-0 max-h-0 group-hover/q:opacity-100 group-hover/q:max-h-[100px] transition-all duration-500 overflow-hidden">
                                                {q.a}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 pt-8 border-t border-stone-50 flex items-center justify-between text-stone-400 group-hover:text-[#7ab800] font-black text-[9px] uppercase tracking-widest transition-colors">
                                    SEE ALL {cat.category.toUpperCase()} TOPICS <ChevronRight size={14} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Quick Support Message Box */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-stone-900 p-12 md:p-20 rounded-[4rem] text-white text-center flex flex-col items-center shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#7ab800]/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                            <MessageSquareMore className="text-[#7ab800] mb-8" size={64} />
                            <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.85] mb-8">CHAT WITH <br /><span className="text-[#7ab800]">SUPPORT</span></h2>
                            <p className="text-stone-400 font-medium text-lg leading-relaxed mb-10">
                                Need more personalized help? Our 24/7 volunteer desk is available
                                via WhatsApp for rapid queries.
                            </p>
                            <Button className="w-full bg-[#7ab800] text-white font-black text-[11px] tracking-widest rounded-full shadow-2xl shadow-[#7ab800]/20">START CHAT ON WHATSAPP</Button>
                        </div>

                        <div className="bg-white p-12 md:p-20 rounded-[4rem] border border-stone-200 shadow-xl flex flex-col items-center text-center group">
                            <Mail className="text-[#7ab800] mb-8 group-hover:scale-110 transition-transform" size={64} />
                            <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.85] text-stone-900 mb-8">EMAIL THE <br /><span className="text-stone-400 group-hover:text-[#7ab800] transition-colors">HELP DESK</span></h2>
                            <p className="text-stone-500 font-medium text-lg leading-relaxed mb-10">
                                For long-form issues, audit requests, or official verification queries.
                                Average response time: 4 hours.
                            </p>
                            <a href="mailto:help@mokshaseva.org" className="w-full text-center py-5 border-2 border-stone-900 rounded-full text-stone-900 font-black text-[11px] uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all">SEND AN OFFICIAL QUERY</a>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
