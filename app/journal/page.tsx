"use client";
import React from "react";
import { Container } from "@/components/ui/Elements";
import { Calendar, Clock, ChevronRight, Share2, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const journalPosts = [
    {
        id: "dignity-in-dust",
        title: "Dignity in the Dust: A Midnight Response in Ghaziabad",
        excerpt: "The silence of a midnight call is often heavy with the weight of a life lived and lost in the shadows. Our Saathis reflect on the sacred duty of arrival.",
        author: "Vikram Sethi",
        date: "March 12, 2024",
        readTime: "8 min read",
        category: "Field Notes",
        image: "/gallery/gallery_peaceful_departure_1772861335733.png"
    },
    {
        id: "the-ethics-of-memory",
        title: "The Ethics of Memory: Why Every Name Matters",
        excerpt: "To be forgotten is to be lost twice. We explore the philosophical and humanitarian imperative of naming those the world has left behind.",
        author: "Dr. Ananya Roy",
        date: "March 05, 2024",
        readTime: "12 min read",
        category: "Perspectives",
        image: "/gallery/gallery_memorial_site_1772862535416.png"
    },
    {
        id: "cities-of-silence",
        title: "Cities of Silence: The Hidden Crisis of Unclaimed Souls",
        excerpt: "Data reveals a growing disconnect in urban centers. How Moksha Seva is bridge the gap between municipal records and human rituals.",
        author: "Institutional Desk",
        date: "February 28, 2024",
        readTime: "15 min read",
        category: "Research",
        image: "/gallery/gallery_volunteer_meeting_1772862633347.png"
    }
];

export default function JournalPage() {
    return (
        <main className="min-h-screen bg-[#fcfbf7]">
            {/* Editorial Header */}
            <header className="py-24 border-b border-stone-200">
                <Container>
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-[#7ab800]/10 border border-[#7ab800]/20 mb-8">
                            <p className="text-[#7ab800] font-black text-[10px] uppercase tracking-[0.4em] leading-none text-center">THE CHRONICLE OF DIGNITY</p>
                        </div>
                        <h1 className="font-serif text-5xl md:text-8xl font-black text-stone-900 leading-[0.8] mb-8 tracking-tighter">THE <span className="italic text-[#7ab800]">JOURNAL</span></h1>
                        <p className="text-stone-500 font-serif text-xl md:text-2xl italic leading-relaxed max-w-2xl mx-auto">
                            &quot;Essays, research, and field reports on the restoration of human dignity at the end of life.&quot;
                        </p>
                    </div>
                </Container>
            </header>

            {/* Featured Post */}
            <section className="py-20">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl group">
                            <Image
                                src="/gallery/gallery_peaceful_departure_1772861335733.png"
                                alt="Featured Article"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-stone-900/10" />
                        </div>
                        <div className="text-left">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="bg-[#7ab800] text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest leading-none">Editor&apos;s Pick</span>
                                <span className="text-stone-400 text-[10px] font-black uppercase tracking-widest">{journalPosts[0].date}</span>
                            </div>
                            <h2 className="font-serif text-4xl md:text-6xl font-black text-stone-900 leading-[0.9] mb-8 tracking-tighter uppercase">
                                {journalPosts[0].title}
                            </h2>
                            <p className="text-stone-500 text-lg md:text-xl font-medium leading-relaxed mb-12">
                                {journalPosts[0].excerpt}
                            </p>
                            <div className="flex items-center gap-6 mb-12 border-y border-stone-100 py-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-stone-200" />
                                    <div>
                                        <p className="text-stone-900 font-black text-[11px] uppercase tracking-widest">{journalPosts[0].author}</p>
                                        <p className="text-stone-400 text-[9px] font-black uppercase tracking-widest">Managing Editor</p>
                                    </div>
                                </div>
                                <div className="h-8 w-px bg-stone-100" />
                                <div className="text-stone-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                    <Clock size={14} /> {journalPosts[0].readTime}
                                </div>
                            </div>
                            <button className="flex items-center gap-4 bg-stone-900 text-white px-12 py-5 rounded-full font-black text-[12px] uppercase tracking-widest shadow-2xl shadow-stone-900/20 hover:bg-[#7ab800] transition-colors">
                                READ FULL ESSAY <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Post Feed */}
            <section className="py-24 bg-white border-t border-stone-100">
                <Container>
                    <div className="flex items-center justify-between mb-20">
                        <h3 className="font-serif text-3xl font-black uppercase tracking-tighter text-stone-900">LATEST ARTICLES</h3>
                        <div className="flex gap-4">
                            {["Research", "Field Notes", "Perspectives"].map(cat => (
                                <button key={cat} className="px-6 py-2 rounded-full border border-stone-100 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:border-[#7ab800] hover:text-[#7ab800] transition-all">
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {journalPosts.slice(1).map((post, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative aspect-video rounded-[3rem] overflow-hidden mb-8 shadow-xl">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute top-6 left-6">
                                        <span className="bg-white/90 backdrop-blur-md text-stone-900 text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-xl">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <p className="text-stone-400 font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-4">
                                        {post.date} <span className="w-1 h-1 rounded-full bg-stone-200" /> {post.readTime}
                                    </p>
                                    <h4 className="font-serif text-3xl font-black text-stone-900 leading-[1.1] mb-6 group-hover:text-[#7ab800] transition-colors uppercase tracking-tight">
                                        {post.title}
                                    </h4>
                                    <p className="text-stone-500 font-medium leading-relaxed mb-8 line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <button className="flex items-center gap-2 text-stone-900 font-black text-[11px] uppercase tracking-widest border-b-2 border-stone-100 pb-1 hover:border-[#7ab800] transition-all">
                                        CONTINUE READING <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Newsletter Archival */}
            <section className="py-24 bg-stone-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#7ab800]/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
                <Container>
                    <div className="max-w-4xl mx-auto text-center">
                        <BookOpen className="text-[#7ab800] mx-auto mb-10" size={64} />
                        <h2 className="font-serif text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-8">SUBSCRIBE TO THE <br /><span className="text-[#7ab800]">MISSION DISPATCH</span></h2>
                        <p className="text-stone-400 text-lg md:text-xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto">
                            Join 12,000+ readers who receive our monthly long-form essays and field reports on humanitarian dignity.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
                            <input
                                type="email"
                                placeholder="YOUR EMAIL ADDRESS"
                                className="flex-1 h-16 rounded-full px-8 bg-white/5 border border-white/10 text-[11px] font-black uppercase tracking-widest text-white outline-none focus:border-[#7ab800] transition-all"
                            />
                            <button className="h-16 bg-[#7ab800] text-white px-12 rounded-full text-[12px] font-black uppercase tracking-widest shadow-2xl shadow-[#7ab800]/20 hover:scale-105 transition-all">
                                JOIN THE CIRCLE
                            </button>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
