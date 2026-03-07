import type { Metadata } from "next";
import { Container, SectionHeader } from "@/components/ui/Elements";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Image Gallery | Moksha Seva",
    description: "A visual journey through our mission of providing dignity in departure."
};

const galleryImages = [
    {
        src: "/gallery/gallery_cremation_ceremony_1772861295131.png",
        title: "Dignified farewell ceremony",
        size: "large",
    },
    {
        src: "/gallery/gallery_volunteer_service_1772861316550.png",
        title: "Compassionate volunteers",
        size: "square",
    },
    {
        src: "/gallery/gallery_peaceful_departure_1772861335733.png",
        title: "Serene landscapes of peace",
        size: "square",
    },
    {
        src: "/gallery/gallery_community_support_1772861359875.png",
        title: "Community of support and unity",
        size: "large",
    },
];

export default function GalleryPage() {
    return (
        <>
            <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-24">
                <Container>
                    <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Visual Journey ✦</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold mt-4 mb-6 leading-tight">
                        Our Mission <br /> in Focus
                    </h1>
                    <p className="text-stone-300 text-lg max-w-2xl leading-relaxed">
                        Every image tells a story of dignity, compassion, and the unwavering commitment
                        to ensuring no soul is forgotten. A visual testament to service.
                    </p>
                </Container>
            </section>

            <section className="py-20 bg-cream-50">
                <Container size="lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {galleryImages.map((image, idx) => (
                            <div
                                key={idx}
                                className={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 cursor-zoom-in ${image.size === 'large' ? 'md:col-span-2' : ''
                                    }`}
                            >
                                <div className="aspect-[4/3] relative">
                                    <Image
                                        src={image.src}
                                        alt={image.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        <p className="text-white font-serif text-xl italic">{image.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <p className="text-stone-500 text-sm flex items-center justify-center gap-2">
                            <span className="w-8 h-px bg-stone-300"></span>
                            Capturing dignity, one moment at a time
                            <span className="w-8 h-px bg-stone-300"></span>
                        </p>
                    </div>
                </Container>
            </section>
        </>
    );
}
