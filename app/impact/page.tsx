"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { ShieldCheck, Download, BarChart3, FileText, Globe, Star, Users, Briefcase } from "lucide-react";
import Button from "@/components/ui/Button";

const highLevelStats = [
    { label: "Total Mission Spend", value: "₹8.4 Cr", desc: "Since Inception" },
    { label: "Lives Honored", value: "8,500+", desc: "Dignified Rites" },
    { label: "Saathi Volunteers", value: "400+", desc: "Active Force" },
    { label: "Service Cities", value: "38", desc: "Pan-India Reach" }
];

export default function ImpactArchivePage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Structural Header */}
            <section className="bg-stone-900 py-32 relative overflow-hidden text-center text-white">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <Container className="relative z-10">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8">
                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">INSTITUTIONAL TRUST ARCHIVE</p>
                    </div>
                    <h1 className="font-serif text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-8">IMPACT <br /><span className="text-[#7ab800]">REPORT</span> 2024</h1>
                    <p className="text-stone-400 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                        &quot;Measuring the weight of dignity through data, audit trails, and human stories.&quot;
                    </p>
                </Container>
            </section>

            {/* Core Stats Grid */}
            <section className="py-24 border-b border-stone-100">
                <Container>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {highLevelStats.map((stat, i) => (
                            <div key={i} className="text-center p-12 bg-stone-50 rounded-[4rem] border border-stone-100 shadow-inner">
                                <p className="text-[#7ab800] text-4xl font-black tracking-tighter mb-2">{stat.value}</p>
                                <p className="text-stone-900 font-black text-[10px] uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                                <p className="text-stone-400 text-[9px] font-black uppercase tracking-widest">{stat.desc}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Financial Transparency Section */}
            <section className="py-24 bg-stone-50">
                <Container>
                    <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2">
                            <BarChart3 className="text-[#7ab800] mb-8" size={64} />
                            <h2 className="font-serif text-4xl md:text-5xl font-black uppercase tracking-tighter text-stone-900 leading-[0.85] mb-8">FUND <br /><span className="text-[#7ab800]">UTILIZATION</span></h2>
                            <p className="text-stone-500 font-medium text-lg leading-relaxed mb-10">
                                We maintain a rigorous 80/20 rule. 80% of all public donations are directly allocated
                                to field operations, materials, and cremation fuel across India.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { label: "FIELD OPERATIONS", p: "82%" },
                                    { label: "AWARENESS & EDUCATION", p: "12%" },
                                    { label: "ADMINISTRATION", p: "06%" },
                                ].map((item, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-end mb-2">
                                            <p className="text-stone-900 font-black text-[10px] uppercase tracking-widest">{item.label}</p>
                                            <p className="text-[#7ab800] font-black text-[11px] uppercase tracking-widest">{item.p}</p>
                                        </div>
                                        <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-[#7ab800]" style={{ width: item.p }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                                { title: "2023 AUDIT", format: "PDF", size: "4.2 MB", icon: FileText },
                                { title: "GOVT. 80G", format: "PDF", size: "1.2 MB", icon: ShieldCheck },
                                { title: "CSR DECK", format: "PPT", size: "12.8 MB", icon: Briefcase },
                                { title: "ANNUAL REPORT", format: "PDF", size: "8.5 MB", icon: Globe }
                            ].map((doc, i) => (
                                <div key={i} className="p-8 bg-white border border-stone-100 rounded-[2.5rem] shadow-sm hover:translate-y-[-4px] transition-all group">
                                    <doc.icon className="text-[#7ab800] mb-6" size={32} />
                                    <h4 className="font-black text-xs uppercase tracking-widest text-stone-800 leading-tight mb-2">{doc.title}</h4>
                                    <p className="text-stone-400 font-black text-[9px] uppercase tracking-widest mb-6">{doc.format} • {doc.size}</p>
                                    <button className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center text-stone-400 group-hover:bg-[#7ab800] group-hover:text-white transition-all">
                                        <Download size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* Strategic Partners Shoutout */}
            <section className="py-24 bg-white border-t border-stone-100">
                <Container>
                    <div className="max-w-4xl mx-auto p-12 md:p-20 bg-stone-50 border border-stone-200 rounded-[5rem] text-center shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#7ab800]/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                        <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter text-stone-800 mb-8 leading-[0.85]">FOUNDED ON <span className="text-[#7ab800]">INTEPRITY</span></h2>
                        <p className="text-stone-500 font-medium text-lg leading-relaxed mb-12">
                            Our audit trails are managed by independent tier-1 firms to ensure that
                            every transaction is accountable to the public and the individuals we serve.
                        </p>
                        <div className="flex flex-wrap gap-8 justify-center items-center opacity-40 grayscale group hover:grayscale-0 transition-all duration-1000">
                            {["DELOITTE", "MCKINSEY", "UBS", "STANDARD CHARTERED"].map(partner => (
                                <span key={partner} className="font-black text-xl tracking-tighter text-stone-900 border-x border-stone-200 px-6">{partner}</span>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
