"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { Shield, FileText, Lock, Eye, ChevronRight, Scale, Gavel, ClipboardCheck, Mail, Phone } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const legalLinks = [
    { title: "Privacy Policy", icon: Lock, href: "/privacy", desc: "How we collect, use, and protect your personal data." },
    { title: "Terms of Service", icon: FileText, href: "#", desc: "The legal framework for using our platforms and services." },
    { title: "Cookie Policy", icon: Eye, href: "#", desc: "Details on our use of cookies and tracking technologies." },
    { title: "Donor Bill of Rights", icon: Scale, href: "#", desc: "Our ethical commitment to donor transparency and rights." },
    { title: "Grievance Redressal", icon: Gavel, href: "#", desc: "The official protocol for making legal or operational complaints." },
    { title: "80G Compliance", icon: ClipboardCheck, href: "/compliance", desc: "Official verification for Indian tax exemptions." }
];

export default function LegalCenterPage() {
    return (
        <main className="min-h-screen bg-[#fafaf9]">
            {/* Structural Header */}
            <section className="bg-stone-900 border-b border-[#7ab800]/20 py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <Container className="relative z-10 text-center">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8 backdrop-blur-md">
                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">GOVERNANCE & TRUST</p>
                    </div>
                    <h1 className="font-serif text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-8">LEGAL <br /><span className="text-[#7ab800]">CENTER</span></h1>
                    <p className="text-stone-400 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                        &quot;The foundation of our mission is absolute accountability to the law and the public interest.&quot;
                    </p>
                </Container>
            </section>

            {/* Links Grid */}
            <section className="py-24">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {legalLinks.map((link, i) => (
                            <Link key={i} href={link.href} className="flex flex-col p-10 bg-white border border-stone-100 rounded-[3rem] shadow-sm hover:border-[#7ab800] hover:translate-y-[-4px] transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7ab800]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-[#7ab800]/10 transition-colors" />
                                <div className="w-14 h-14 rounded-2xl bg-stone-50 flex items-center justify-center mb-8 border border-stone-50 group-hover:bg-[#7ab800] group-hover:text-white transition-all">
                                    <link.icon className="text-[#7ab800] group-hover:text-white transition-colors" size={24} />
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-tighter mb-4 text-stone-900">{link.title}</h3>
                                <p className="text-stone-500 text-sm leading-relaxed mb-10 overflow-hidden line-clamp-2">
                                    {link.desc}
                                </p>
                                <button className="mt-auto w-full flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#7ab800] border-t border-stone-50 pt-6">
                                    VIEW DOCUMENT <ChevronRight size={14} />
                                </button>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Compliance Message */}
            <section className="py-24 bg-stone-100">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="text-left">
                            <Shield className="text-[#7ab800] mb-8" size={64} />
                            <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter text-stone-800 leading-[0.9] mb-8">SECURE <br /><span className="text-[#7ab800]">COMPLIANT</span> OPERATION</h2>
                            <p className="text-stone-500 font-medium text-lg leading-relaxed mb-10">
                                Moksha Seva is a registered Trust in India. We comply with all FCRA, 12A, and
                                80G regulations as required by the Ministry of Home Affairs and
                                the Income Tax Department.
                            </p>
                            <div className="grid grid-cols-2 gap-4 mb-10">
                                <div className="p-6 bg-white rounded-2xl border border-stone-200">
                                    <p className="text-[#7ab800] font-black text-3xl tracking-tighter mb-1">80G</p>
                                    <p className="text-stone-400 font-black text-[9px] uppercase tracking-widest">Govt. Tax Ready</p>
                                </div>
                                <div className="p-6 bg-white rounded-2xl border border-stone-200">
                                    <p className="text-[#7ab800] font-black text-3xl tracking-tighter mb-1">100%</p>
                                    <p className="text-stone-400 font-black text-[9px] uppercase tracking-widest">Audit Cleared</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-12 bg-white rounded-[4rem] border border-stone-200 shadow-2xl relative overflow-hidden group">
                            <h3 className="text-xl font-black uppercase tracking-tighter text-stone-900 mb-6">NODAL OFFICER FOR LEGAL</h3>
                            <p className="text-stone-500 font-medium mb-10">
                                Any legal inquiries or governmental notices should be directed to our Nodal Officer for Trust Operations.
                            </p>
                            <div className="flex flex-col gap-4">
                                <a href="mailto:legal@mokshaseva.org" className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-stone-100 hover:bg-[#7ab800] hover:text-white transition-all group/mail">
                                    <Mail className="text-[#7ab800] group-hover/mail:text-white" size={20} />
                                    <p className="font-mono text-[11px] font-black uppercase tracking-widest">legal@mokshaseva.org</p>
                                </a>
                                <div className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-stone-100">
                                    <Phone className="text-[#7ab800]" size={20} />
                                    <p className="font-mono text-[11px] font-black uppercase tracking-widest">+91 1800-Legal-MS</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
