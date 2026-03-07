import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader, Container, Badge } from "@/components/ui/Elements";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import {
  Flame, FileText, Users, Phone, MapPin, Heart,
  Clock, Shield, Camera, BookOpen
} from "lucide-react";

export const metadata: Metadata = { title: "Services" };

const mainServices = [
  {
    icon: Flame,
    title: "Dignified Cremation Services",
    badge: "Core Service",
    badgeVariant: "saffron" as const,
    desc: "We perform complete cremation rituals for unclaimed bodies, homeless individuals, and destitute families. Services include transportation, preparation, religious rites (per deceased's religion), and disposal of ashes in a sacred water body.",
    includes: [
      "Body transportation to cremation ground",
      "Ritual preparation and last rites",
      "Religious rites as per tradition",
      "Ash immersion ceremony",
    ],
  },
  {
    icon: FileText,
    title: "Documentation & Legal Support",
    badge: "Admin",
    badgeVariant: "stone" as const,
    desc: "Full legal documentation including official death certificates, police NOC, case registration, and post-cremation certificates — all handled by our trained documentation team.",
    includes: [
      "Death certificate (official)",
      "Police NOC coordination",
      "Case registration & body ID",
      "Post-cremation certificate",
    ],
  },
  {
    icon: Users,
    title: "Family Support & Counseling",
    badge: "Support",
    badgeVariant: "green" as const,
    desc: "For poor families who cannot afford funeral costs, we provide full support at no charge. We also assist in identifying government schemes and financial aid available.",
    includes: [
      "Free service for destitute families",
      "Grief counseling sessions",
      "Government scheme guidance",
      "Legal heir certificate help",
    ],
  },
  {
    icon: Camera,
    title: "Body Identification Services",
    badge: "Investigation",
    badgeVariant: "yellow" as const,
    desc: "We maintain a photographic and descriptive database to assist in identifying unclaimed bodies. We coordinate with hospitals, police, and social media to reunite families.",
    includes: [
      "Photographic documentation",
      "Database listing for 90 days",
      "Social media outreach",
      "DNA coordination (partner labs)",
    ],
  },
  {
    icon: BookOpen,
    title: "Awareness & Training Programs",
    badge: "Education",
    badgeVariant: "stone" as const,
    desc: "We train police officers, hospital staff, and municipal workers on protocols for handling unclaimed bodies with dignity, proper documentation, and legal compliance.",
    includes: [
      "Police department training",
      "Hospital staff workshops",
      "Municipal worker orientation",
      "NGO capacity building",
    ],
  },
  {
    icon: Shield,
    title: "Government Liaison Services",
    badge: "Compliance",
    badgeVariant: "saffron" as const,
    desc: "We act as a bridge between families and government authorities — helping navigate bureaucracy, apply for aid, and ensure legal rights are protected.",
    includes: [
      "Government scheme applications",
      "Compensation claim support",
      "Legal heir documentation",
      "Pension and welfare follow-up",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Services ✦</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4">Our Services</h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed">
            End-to-end humanitarian services — from cremation to documentation to family support —
            all at no cost to destitute individuals and families.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-cream-50">
        <Container>
          <div className="space-y-8">
            {mainServices.map((service, idx) => {
              const Icon = service.icon;
              const isEven = idx % 2 === 0;
              return (
                <Card key={service.title} variant="elevated" padding="lg">
                  <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-start`}>
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-saffron-100 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-saffron-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h2 className="font-serif text-2xl font-bold text-stone-800">{service.title}</h2>
                        <Badge variant={service.badgeVariant}>{service.badge}</Badge>
                      </div>
                      <p className="text-stone-600 leading-relaxed mb-4">{service.desc}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm text-stone-600">
                            <span className="w-1.5 h-1.5 bg-saffron-500 rounded-full flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Eligibility */}
      <section className="py-16 bg-saffron-700 text-white">
        <Container size="lg">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="font-serif text-2xl font-bold mb-3">Who Can Access Our Services?</h2>
              <div className="space-y-2">
                {[
                  "Unclaimed bodies reported by police or public",
                  "Homeless individuals with no family",
                  "Families unable to afford cremation",
                  "Bodies referred by hospitals",
                  "Cases reported by municipal authorities",
                ].map((item) => (
                  <p key={item} className="flex items-center gap-2 text-saffron-100">
                    <Heart className="w-4 h-4 text-gold-300 fill-gold-300 flex-shrink-0" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0 text-center">
              <p className="text-saffron-200 text-sm mb-3">Available 24/7</p>
              <a href="tel:+911800123456">
                <Button size="lg" className="bg-white text-saffron-700 hover:bg-cream-100">
                  <Phone className="w-4 h-4 mr-2" /> 1800-123-456
                </Button>
              </a>
              <p className="text-saffron-200 text-xs mt-3">All services are free of charge</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
