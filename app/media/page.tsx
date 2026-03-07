import type { Metadata } from "next";
import { Container, SectionHeader, Badge } from "@/components/ui/Elements";
import { Newspaper, Youtube, Radio, Download, ArrowRight } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Media & Awareness" };

const pressItems = [
  { source: "The Hindu", date: "12 Mar 2024", title: "Moksha Seva: Giving dignity to the forgotten", type: "Article" },
  { source: "NDTV", date: "5 Feb 2024", title: "NGO performs 2,800 cremations for unclaimed bodies", type: "News" },
  { source: "Times of India", date: "18 Jan 2024", title: "How volunteers are ensuring dignity in death", type: "Feature" },
  { source: "India Today", date: "2 Dec 2023", title: "The last rites revolution: Moksha Seva's mission", type: "Magazine" },
];

const resources = [
  { title: "Brochure — Moksha Seva Overview", size: "2.1 MB", format: "PDF" },
  { title: "Annual Impact Report 2023–24", size: "4.5 MB", format: "PDF" },
  { title: "Volunteer Handbook", size: "1.8 MB", format: "PDF" },
  { title: "Press Kit & Media Assets", size: "12 MB", format: "ZIP" },
];

export default function MediaPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Media Room ✦</span>
          <h1 className="font-serif text-4xl font-bold mt-3 mb-4">Media & Awareness</h1>
          <p className="text-stone-300 text-lg max-w-2xl">
            Stories, press coverage, awareness resources, and media assets for journalists,
            researchers, and partners.
          </p>
        </Container>
      </section>

      {/* Press coverage */}
      <section className="py-16 bg-white">
        <Container>
          <SectionHeader tag="Press" title="In the News" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pressItems.map((item) => (
              <a
                key={item.title}
                href="#"
                className="flex gap-4 p-5 bg-cream-50 rounded-xl border border-cream-200 hover:border-saffron-300 hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-lg border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <Newspaper className="w-6 h-6 text-stone-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="saffron">{item.source}</Badge>
                    <span className="text-stone-400 text-xs">{item.date}</span>
                  </div>
                  <p className="font-medium text-stone-800 group-hover:text-saffron-700 transition-colors leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-stone-500 mt-1">{item.type}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-saffron-500 flex-shrink-0 mt-1" />
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Awareness videos placeholder */}
      <section className="py-16 bg-cream-50">
        <Container>
          <SectionHeader tag="Videos" title="Awareness & Stories" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Our Mission & Story", duration: "4:32" },
              { title: "A Day With Our Volunteers", duration: "8:15" },
              { title: "Stories of Families We've Helped", duration: "6:47" },
            ].map((video) => (
              <div key={video.title} className="bg-stone-800 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
                <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                  <Youtube className="w-7 h-7 text-white" />
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white text-sm font-medium">{video.title}</p>
                  <p className="text-stone-300 text-xs mt-0.5">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Downloads */}
      <section className="py-16 bg-white">
        <Container size="lg">
          <SectionHeader tag="Resources" title="Download Materials" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resources.map((resource) => (
              <div
                key={resource.title}
                className="flex items-center justify-between p-4 border border-cream-200 rounded-xl hover:border-saffron-300 hover:bg-saffron-50 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-saffron-100 rounded-lg flex items-center justify-center">
                    <Download className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-800 text-sm">{resource.title}</p>
                    <p className="text-stone-400 text-xs">{resource.format} · {resource.size}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">Download</Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Press contact */}
      <section className="py-12 bg-stone-100 border-t border-stone-200">
        <Container size="md">
          <div className="text-center">
            <h3 className="font-serif text-xl font-bold text-stone-800 mb-2">Media Enquiries</h3>
            <p className="text-stone-600 text-sm mb-4">
              For press interviews, photos, or story angles, contact our communications team.
            </p>
            <a href="mailto:media@mokshaseva.org" className="text-saffron-600 font-medium hover:underline">
              media@mokshaseva.org
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
