"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { Heart, Globe, ShieldCheck, Mail, Phone, ChevronRight, User, Target, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";

const saathis = [
    {
        name: "Arun Mehra",
        role: "Head of Field Operations, Delhi",
        story: "Joined during the peak of the 2021 crisis. Has since personally led over 400 responses.",
        motto: "They gave their life for the city. I give my night for their dignity.",
        image: "/gallery/gallery_volunteer_service_1772861316550.png"
    },
    {
        name: "Meera Nair",
        role: "Saathi Lead, Varanasi",
        story: "A former social worker who joined to revolutionize river immersion practices.",
        motto: "The river should be as pure as the ceremony.",
        image: "/gallery/gallery_cremation_ceremony_1772861295131.png"
    },
    {
        name: "Sami Ahmed",
        role: "Response Unit Manager, Mumbai",
        story: "Managed the first 24/7 call desk that now responds to 50+ calls monthly.",
        motto: "No call goes unanswered. No soul goes forgotten.",
        image: "/gallery/gallery_volunteer_meeting_1772862633347.png"
    }
];

export default function SaathisPage() {
    return (
        <main className="min-h-screen bg-[#f8f9f6]">
            {/* Hero Section */}
            <section className="bg-stone-900 border-b border-[#7ab800]/20 py-32 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-100">
                    <Image
                        src="/gallery/gallery_volunteer_meeting_1772862633347.png"
                        alt="The Force"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-stone-900/60" />
                </div>
                <Container className="relative z-10 text-center">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8 backdrop-blur-md">
                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">THE FORCE OF DIGNITY</p>
                    </div>
                    <h1 className="font-serif text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-8">MEET THE <br /><span className="text-[#7ab800]">SAATHIS</span></h1>
                    <p className="text-stone-300 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                        &quot;The hearts and hands behind India&apos;s largest response network for the forgotten dead.&quot;
                    </p>
                </Container>
            </section>

            {/* Force Stats */}
            <section className="py-12 bg-white border-b border-stone-100 shadow-inner">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center">
                        <div className="p-8 border-x border-stone-50">
                            <p className="text-4xl font-black tracking-tighter text-stone-900 leading-none mb-2">400+</p>
                            <p className="text-stone-400 font-black text-[10px] uppercase tracking-widest leading-none">ACTIVE VOLUNTEERS</p>
                        </div>
                        <div className="p-8 border-x border-stone-50">
                            <p className="text-[#7ab800] text-4xl font-black tracking-tighter leading-none mb-2">38</p>
                            <p className="text-stone-400 font-black text-[10px] uppercase tracking-widest leading-none">CITY COMMANDERS</p>
                        </div>
                        <div className="p-8 border-x border-stone-50">
                            <p className="text-4xl font-black tracking-tighter text-stone-900 leading-none mb-2">24/7</p>
                            <p className="text-stone-400 font-black text-[10px] uppercase tracking-widest leading-none">READINESS STATUS</p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Saathi Profiles Grid */}
            <section className="py-24">
                <Container>
                    <div className="max-w-4xl mx-auto text-center mb-20 px-4">
                        <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter text-stone-800 leading-none mb-6 italic">HUMANITY <br /><span className="not-italic text-[#7ab800]">IN ACTION</span></h2>
                        <p className="text-stone-500 text-lg font-medium max-w-2xl mx-auto">Behind every ritual is a Saathi who has chosen to serve when the rest of the world turns away.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {saathis.map((saathi, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative aspect-[3/4] rounded-[3.5rem] overflow-hidden mb-8 shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000">
                                    <Image
                                        src={saathi.image}
                                        alt={saathi.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-8 left-8 right-8">
                                        <p className="text-white font-black text-2xl tracking-tighter mb-1 uppercase leading-none">{saathi.name}</p>
                                        <p className="text-[#7ab800] font-black text-[9px] uppercase tracking-widest">{saathi.role}</p>
                                    </div>
                                </div>
                                <div className="px-8 text-center text-left">
                                    <p className="text-stone-500 font-serif italic text-lg leading-relaxed mb-6 group-hover:text-stone-900 transition-colors">
                                        &quot;{saathi.motto}&quot;
                                    </p>
                                    <p className="text-stone-400 text-xs font-medium leading-relaxed mb-8">
                                        {saathi.story}
                                    </p>
                                    <Link href="/volunteer" className="text-stone-900 font-black text-[10px] uppercase tracking-widest flex items-center gap-2 border-b border-stone-200 pb-1 w-fit mx-auto hover:border-[#7ab800] transition-all">
                                        JOIN THE FORCE <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Join Section */}
            <section className="py-24 bg-white border-t border-stone-100">
                <Container>
                    <div className="max-w-4xl mx-auto p-12 md:p-20 bg-stone-50 border border-stone-200 rounded-[5rem] text-center shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#7ab800]/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                        <h2 className="font-serif text-3xl md:text-5xl font-black uppercase tracking-tighter text-stone-800 mb-8 leading-[0.85]">BECOME A <span className="text-[#7ab800]">SAATHI</span></h2>
                        <p className="text-stone-500 font-medium text-lg leading-relaxed mb-12">
                            We are looking for dedicated volunteers in Tier 2 cities to lead our next
                            phase of expansion. Training, legal cover, and transport provieded.
                        </p>
                        <Button className="px-12 py-5 bg-[#1c1917] text-white font-black text-[13px] tracking-widest rounded-full shadow-2xl shadow-stone-900/10">APPLY TO JOIN THE FORCE</Button>
                    </div>
                </Container>
            </section>
        </main>
    );
}
