"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { Globe, ShieldCheck, Mail, Phone, ChevronRight, LayoutGrid, Globe2, Building2 } from "lucide-react";
import Button from "@/components/ui/Button";

const partners = [
    { name: "Global Giving", type: "Civic Partner", location: "New York", since: "2021" },
    { name: "Tata Trusts", type: "Institutional Patron", location: "Mumbai", since: "2022" },
    { name: "UNDP India", type: "Policy Advisor", location: "Delhi", since: "2023" },
    { name: "GiveIndia", type: "Platform Partner", location: "Bangalore", since: "2020" }
];

export default function PartnersPage() {
    return (
        <main className="min-h-screen bg-[#fcfcfc]">
            {/* Structural Header */}
            <section className="bg-stone-900 border-b border-[#7ab800]/20 py-32 text-white relative overflow-hidden text-center">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <Container className="relative z-10 text-center">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8 backdrop-blur-md">
                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">STRATEGIC ALLIANCES</p>
                    </div>
                    <h1 className="font-serif text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-8">MISSION <br /><span className="text-[#7ab800]">PARTNERS</span></h1>
                    <p className="text-stone-300 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                        &quot;The force of dignity is global. We collaborate with the world&apos;s leading humanitarian institutions to scale response and impact.&quot;
                    </p>
                </Container>
            </section>

            {/* Logo Grid Section */}
            <section className="py-24 border-b border-stone-100 bg-white">
                <Container>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center items-center opacity-40 grayscale group hover:grayscale-0 transition-all duration-1000">
                        {partners.map(p => (
                            <div key={p.name} className="p-12 border-x border-stone-100 flex flex-col items-center">
                                <p className="font-black text-2xl tracking-tighter text-stone-900 border-b-2 border-transparent group-hover:border-[#7ab800] transition-all">{p.name}</p>
                                <p className="text-stone-400 font-black text-[8px] uppercase tracking-[0.3em] mt-4">{p.type}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Partner Types Grid */}
            <section className="py-24">
                <Container>
                    <div className="max-w-4xl mx-auto text-center mb-20 px-4">
                        <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter text-stone-800 leading-none mb-6">ALLIANCE <br /><span className="text-[#7ab800]">CATEGORIES</span></h2>
                        <p className="text-stone-500 text-lg font-medium max-w-2xl mx-auto">We categorize our partnerships based on direct mission impact, policy innovation, and institutional patronage.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Global Patrons", desc: "Foundations providing high-level financial backing to scale city operations and ambulance units.", icon: World },
                            { name: "Field Affiliates", desc: "Local NGOs and community leaders who act as rapid response partners in Tier 3 areas.", icon: Local },
                            { name: "Policy Partners", desc: "Government and legal think tanks assisting us in municipal record verification and legal rites.", icon: Legal }
                        ].map((cat, i) => (
                            <div key={i} className="bg-white p-12 rounded-[4rem] border border-stone-100 shadow-sm hover:translate-y-[-4px] transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7ab800]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-[#7ab800]/10 transition-colors" />
                                <div className="w-16 h-16 rounded-3xl bg-stone-50 flex items-center justify-center mb-10 group-hover:bg-[#7ab800]/10 transition-colors text-[#7ab800]">
                                    <Building2 size={32} />
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-stone-800 leading-none">{cat.name}</h3>
                                <p className="text-stone-500 font-medium text-sm leading-relaxed mb-10">
                                    {cat.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Partnership CTA */}
            <section className="py-24 bg-stone-50 border-t border-stone-100">
                <Container>
                    <div className="max-w-4xl mx-auto p-12 md:p-20 bg-stone-900 rounded-[5rem] text-white text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7ab800]/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
                        <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.85] mb-8 italic">BUILD THE <br /><span className="not-italic text-[#7ab800]">CIRCLE OF DIGNITY</span></h2>
                        <p className="text-stone-400 font-medium text-lg leading-relaxed mb-12">
                            Is your foundation or company looking to make a multi-generational impact in
                            the humanitarian space? Let&apos;s talk about strategic alignment.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Button className="px-12 py-5 bg-[#7ab800] text-white font-black text-[13px] tracking-widest rounded-full shadow-2xl shadow-[#7ab800]/20">REQUEST MISSION DECK</Button>
                            <Button className="px-12 py-5 bg-white text-stone-900 font-black text-[13px] tracking-widest rounded-full">CONTACT GLOBAL DESK</Button>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}

// Dummy icon components since I used placeholder names in categories
function World() { return <Globe2 size={32} /> }
function Local() { return <LayoutGrid size={32} /> }
function Legal() { return <ShieldCheck size={32} /> }
