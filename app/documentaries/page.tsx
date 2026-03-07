"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { Video, Mail, Phone, ChevronRight, Play, Clock, Heart, Award } from "lucide-react";
import Button from "@/components/ui/Button";

export default function DocumentariesPage() {
    const films = [
        { title: "One Last Rite", duration: "18:00", type: "Main Feature", year: "2024", desc: "A cinematic deep-dive into the founding philosophy of Moksha Seva and the people who make it possible.", image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2000&auto=format&fit=crop" },
        { title: "The City of Shadows", duration: "12:45", type: "City Series", year: "2023", desc: "Exploring the life and death of those in the busiest hubs of Mumbai, and how our teams respond in the urban chaos.", image: "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?q=80&w=2000&auto=format&fit=crop" },
        { title: "Ganga's Quiet Tears", duration: "15:30", type: "Regional Story", year: "2023", desc: "A spiritual exploration of final rites in Varanasi and the transition from identified to unidentified cases.", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop" },
    ];

    return (
        <main className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="bg-stone-900 text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
                <Container>
                    <div className="max-w-3xl text-left">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-6">
                            <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none">CINEMATIC SERIES</p>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.85] mb-8">HUMAN <br /><span className="text-[#7ab800]">DOCUMENTARIES</span></h1>
                        <p className="text-stone-400 text-lg md:text-xl font-medium leading-relaxed">
                            We capture the raw, emotional, and powerful moments of our mission through
                            cinematic storytelling. Watch the truth of dignity in departure.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Main Films Grid */}
            <section className="py-20">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {films.map((film, i) => (
                            <div key={i} className="bg-white rounded-[3rem] border border-stone-100 shadow-sm hover:translate-y-[-4px] transition-all group overflow-hidden relative text-left flex flex-col">
                                <div className="aspect-[4/5] relative">
                                    <img src={film.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={film.title} />
                                    <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/10 transition-colors" />
                                    <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                                        <Clock size={12} /> {film.duration}
                                    </div>
                                    <button className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#7ab800] flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-all opacity-0 group-hover:opacity-100">
                                        <Play className="fill-white ml-1" size={24} />
                                    </button>
                                    <div className="absolute top-6 left-6 flex gap-2">
                                        <div className="bg-[#7ab800] text-white px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest shadow-lg">New Release</div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.3em]">✦ {film.type}</p>
                                        <p className="text-stone-400 font-black text-[10px] uppercase tracking-widest">{film.year}</p>
                                    </div>
                                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-stone-800 leading-tight">{film.title}</h3>
                                    <p className="text-stone-500 font-medium text-sm leading-relaxed mb-8">
                                        {film.desc}
                                    </p>
                                    <button className="w-full py-4 border border-stone-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#7ab800] hover:bg-[#7ab800] hover:text-white transition-all">WATCH FILM</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Awards / Recognition */}
            <section className="py-24 bg-stone-900 text-white">
                <Container>
                    <div className="text-center mb-16">
                        <Award className="text-[#7ab800] mx-auto mb-8" size={64} />
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.85] mb-8">FESTIVAL <span className="text-[#7ab800]">SELECTIONS</span></h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center"><p className="font-black text-xs uppercase text-center tracking-widest">Sundance<br />Official</p></div>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center"><p className="font-black text-xs uppercase text-center tracking-widest">Cannes<br />Impact</p></div>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center"><p className="font-black text-xs uppercase text-center tracking-widest">Human<br />Rights</p></div>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center"><p className="font-black text-xs uppercase text-center tracking-widest">Docs<br />World</p></div>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
