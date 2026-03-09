"use client";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Elements";
import Image from "next/image";
import { useState } from "react";
import { X, Maximize2, Camera, MapPin, Calendar } from "lucide-react";
const galleryImages = [
    {
        src: "/gallery/gallery_cremation_ceremony_1772861295131.png",
        title: "Dignified Farewell Ceremony",
        category: "Services",
        location: "Nigambodh Ghat, Delhi",
        date: "Jan 2024",
        span: "col-span-2 row-span-2",
    },
    {
        src: "/gallery/gallery_volunteer_service_1772861316550.png",
        title: "Compassionate Volunteers",
        category: "Team",
        location: "Community Center, Delhi",
        date: "Feb 2024",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/gallery_peaceful_departure_1772861335733.png",
        title: "Serene Landscapes of Peace",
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
        title: "Community of Support",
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
        date: "Dec 2023",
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
    {
        src: "/gallery/hero_ambulance.png",
        title: "Emergency Response Vehicle",
        category: "Infrastructure",
        location: "Delhi NCR",
        date: "Nov 2023",
        span: "col-span-2 row-span-1",
    },
    {
        src: "/gallery/hero_mission_1.png",
        title: "Our Mission in Action",
        category: "Services",
        location: "Multiple Cities",
        date: "2023",
        span: "col-span-1 row-span-2",
    },
    {
        src: "/gallery/hero_moksha_1.png",
        title: "Moksha Seva Team",
        category: "Team",
        location: "Head Office",
        date: "Oct 2023",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/image1.png",
        title: "Serving with Dignity",
        category: "Services",
        location: "Varanasi",
        date: "Sep 2023",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/image2.png",
        title: "Community Outreach",
        category: "Community",
        location: "Mumbai",
        date: "Aug 2023",
        span: "col-span-2 row-span-1",
    },
    {
        src: "/gallery/image3.png",
        title: "Volunteer Training",
        category: "Team",
        location: "Bangalore",
        date: "Jul 2023",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/image4.png",
        title: "Sacred Rituals",
        category: "Spirituality",
        location: "Haridwar",
        date: "Jun 2023",
        span: "col-span-1 row-span-2",
    },
    {
        src: "/gallery/image5.png",
        title: "Support Network",
        category: "Community",
        location: "Pune",
        date: "May 2023",
        span: "col-span-1 row-span-1",
    },
    {
        src: "/gallery/image6.png",
        title: "Compassionate Care",
        category: "Services",
        location: "Kolkata",
        date: "Apr 2023",
        span: "col-span-1 row-span-1",
    },
];

export default function GalleryPage() {
    const [selectedImg, setSelectedImg] = useState<null | typeof galleryImages[0]>(null);

    return (
        <div className="bg-cream-50 min-h-screen">
            {/* --- HERO SECTION --- */}
            <section className="relative h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-saffron-950">
                <div className="absolute inset-0 opacity-30">
                    <Image
                        src="/gallery/hero_mission_1.png"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/85 to-cream-50" />

                <Container className="relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron-500/20 border border-saffron-500/30 mb-8 backdrop-blur-sm">
                        <Camera className="w-4 h-4 text-saffron-400" />
                        <span className="text-saffron-300 text-xs font-bold tracking-[0.25em] uppercase">Visual Chronicle</span>
                    </div>
                    <h1 className="font-serif text-6xl md:text-8xl text-white font-bold mb-6 leading-[0.9]">
                        Moments of <br /> <span className="text-saffron-400">Dignity</span>
                    </h1>
                    <p className="text-stone-300 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
                        A visual journey documenting our sacred mission—preserving the sanctity
                        of every soul&apos;s final departure through compassion and service.
                    </p>
                </Container>
            </section>

            {/* --- GALLERY GRID --- */}
            <section className="py-24 -mt-24 relative z-20">
                <Container size="xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[280px] gap-5">
                        {galleryImages.map((image, idx) => (
                            <div
                                key={idx}
                                className={`group relative overflow-hidden rounded-3xl shadow-xl transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-saffron-900/20 cursor-pointer ${image.span}`}
                                onClick={() => setSelectedImg(image)}
                            >
                                <Image
                                    src={image.src}
                                    alt={image.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Hover Icon */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/40 text-white">
                                        <Maximize2 className="w-7 h-7" />
                                    </div>
                                </div>

                                {/* Bottom Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-2xl">
                                        <span className="text-saffron-400 text-[10px] font-bold uppercase tracking-widest block mb-1">{image.category}</span>
                                        <h3 className="text-white font-serif text-lg font-semibold mb-3 leading-tight">{image.title}</h3>
                                        <div className="flex items-center justify-between text-white/70 text-[10px] uppercase font-medium">
                                            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {image.location}</span>
                                            <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {image.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer Quote */}
                    <div className="mt-28 text-center">
                        <div className="inline-block w-32 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent mb-10" />
                        <p className="font-serif italic text-stone-600 text-2xl max-w-2xl mx-auto leading-relaxed">
                            &ldquo;Every photograph tells a story of compassion, dignity, and the sacred bond between humanity and service.&rdquo;
                        </p>
                        <p className="text-stone-400 text-sm mt-4 uppercase tracking-widest">— Moksha Seva</p>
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
