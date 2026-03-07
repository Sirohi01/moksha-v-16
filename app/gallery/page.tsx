"use client";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Elements";
import Image from "next/image";
import { useState } from "react";
import { X, Maximize2, Camera, MapPin, Calendar } from "lucide-react";

// Note: In Next.js App Router, metadata must be in a Server Component or exported from one.
// Since this is a Client Component, we omit the export metadata here 
// or move the logic to a layout.

const galleryImages = [
    {
        src: "/gallery/gallery_cremation_ceremony_1772861295131.png",
        title: "Dignified farewell ceremony",
        category: "Services",
        location: "Nigambodh Ghat, Delhi",
        date: "Jan 2024",
        span: "col-span-2 row-span-2",
    },
    {
        src: "/gallery/gallery_volunteer_service_1772861316550.png",
        title: "Compassionate volunteers",
        category: "Team",
        location: "Community Center, Delhi",
        date: "Feb 2024",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/gallery_peaceful_departure_1772861335733.png",
        title: "Serene landscapes of peace",
        category: "Spirituality",
        location: "Yamuna Bank",
        date: "Mar 2024",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/gallery_ambulance_unit_1772862517482.png",
        title: "Moksha Seva Mobile Unit",
        category: "Infrastructure",
        location: "Service Station",
        date: "Feb 2024",
        span: "col-span-1 row-span-2",
    },
    {
        src: "/gallery/gallery_community_support_1772861359875.png",
        title: "Community of support and unity",
        category: "Community",
        location: "Ghaziabad Hub",
        date: "Mar 2024",
        span: "col-span-2 row-span-1",
    },
    {
        src: "/gallery/gallery_volunteer_meeting_1772862633347.png",
        title: "The Heart of Service",
        category: "Team",
        location: "Ghaziabad Office",
        date: "Dec 2024",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/gallery_memorial_site_1772862535416.png",
        title: "Sacred Memorial Space",
        category: "Spirituality",
        location: "Memorial Park",
        date: "Jan 2024",
        span: "col-span-1 row-span-1",
    },
];

export default function GalleryPage() {
    const [selectedImg, setSelectedImg] = useState<null | typeof galleryImages[0]>(null);

    return (
        <div className="bg-cream-50 min-h-screen">
            {/* --- HERO SECTION --- */}
            <section className="relative h-[70vh] flex items-center overflow-hidden bg-stone-900">
                <div className="absolute inset-0 opacity-40">
                    <Image
                        src="/gallery/gallery_peaceful_departure_1772861335733.png"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/80 to-cream-50" />

                <Container className="relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron-500/20 border border-saffron-500/30 mb-6 backdrop-blur-sm">
                        <Camera className="w-4 h-4 text-saffron-400" />
                        <span className="text-saffron-300 text-xs font-bold tracking-[0.2em] uppercase">Visual Chronicle</span>
                    </div>
                    <h1 className="font-serif text-6xl md:text-8xl text-white font-bold mb-8 leading-[0.9]">
                        Dignity <br /> <span className="text-saffron-500 italic">In Focus</span>
                    </h1>
                    <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                        A curated visual journey documenting our sacred mission—preserving the sanctity
                        of every soul&apos;s final departure through compassion and service.
                    </p>
                </Container>
            </section>

            {/* --- GALLERY GRID --- */}
            <section className="py-24 -mt-20 relative z-20">
                <Container size="xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[300px] gap-6">
                        {galleryImages.map((image, idx) => (
                            <div
                                key={idx}
                                className={`group relative overflow-hidden rounded-[2rem] shadow-2xl transition-all duration-700 hover:-translate-y-2 hover:shadow-saffron-900/10 cursor-none ${image.span}`}
                                onClick={() => setSelectedImg(image)}
                            >
                                <Image
                                    src={image.src}
                                    alt={image.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />

                                {/* Overlay Card Visibility */}
                                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Custom Cursor / Hover Icon */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white">
                                        <Maximize2 className="w-6 h-6" />
                                    </div>
                                </div>

                                {/* Bottom Content Area */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-2xl">
                                        <span className="text-saffron-400 text-[10px] font-bold uppercase tracking-widest">{image.category}</span>
                                        <h3 className="text-white font-serif text-xl mt-1 mb-3">{image.title}</h3>
                                        <div className="flex items-center justify-between text-white/60 text-[10px] uppercase font-medium">
                                            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {image.location}</span>
                                            <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {image.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer Text */}
                    <div className="mt-24 text-center">
                        <div className="inline-block w-24 h-px bg-stone-300 mb-8" />
                        <p className="font-serif italic text-stone-500 text-xl max-w-lg mx-auto leading-relaxed">
                            &ldquo;Truth, dignity, and service are the lenses through which we view every journey.&rdquo;
                        </p>
                    </div>
                </Container>
            </section>

            {/* --- LIGHTBOX MODAL --- */}
            {selectedImg && (
                <div
                    className="fixed inset-0 z-[100] bg-stone-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 transition-all duration-500"
                    onClick={() => setSelectedImg(null)}
                >
                    <button
                        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                        onClick={() => setSelectedImg(null)}
                    >
                        <X className="w-10 h-10" />
                    </button>

                    <div
                        className="relative w-full h-full max-w-6xl max-h-[85vh] overflow-hidden rounded-[2.5rem] shadow-2xl border border-white/10"
                        onClick={e => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImg.src}
                            alt={selectedImg.title}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent p-12">
                            <span className="text-saffron-500 text-xs font-bold tracking-widest uppercase mb-2 block">{selectedImg.category}</span>
                            <h2 className="text-white font-serif text-4xl md:text-5xl font-bold">{selectedImg.title}</h2>
                            <div className="flex gap-8 mt-6 text-white/40 text-sm font-medium tracking-wide uppercase">
                                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-saffron-500/50" /> {selectedImg.location}</span>
                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-saffron-500/50" /> {selectedImg.date}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
