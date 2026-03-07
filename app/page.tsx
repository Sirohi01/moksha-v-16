import Link from "next/link";
import {
  Flame, Users, MapPin, Award, Heart, ChevronRight,
  Eye, FileText, Phone, ArrowRight, Star, Shield
} from "lucide-react";
import Button from "@/components/ui/Button";
import { StatsCard, SectionHeader, Container } from "@/components/ui/Elements";
import { mockStats, mockCremationRecords } from "@/lib/mockData";
import { formatCurrency, cn } from "@/lib/utils";

const services = [
  {
    icon: Flame,
    title: "Dignified Cremation",
    desc: "Full cremation services with proper religious rites for unclaimed and destitute individuals.",
    color: "bg-saffron-100 text-saffron-700",
  },
  {
    icon: FileText,
    title: "Documentation",
    desc: "Official death certificates, case records, and legal paperwork handled end-to-end.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: Users,
    title: "Family Support",
    desc: "Grief counseling, financial guidance, and government scheme assistance for poor families.",
    color: "bg-orange-100 text-orange-700",
  },
  {
    icon: MapPin,
    title: "City Coverage",
    desc: "Active operations across 38 cities with a network of trained volunteers and partners.",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "Full public transparency — every case, every cremation, every certificate is publicly logged.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: Shield,
    title: "Legal Compliance",
    desc: "All operations follow government regulations with proper police coordination.",
    color: "bg-blue-100 text-blue-700",
  },
];

const howItWorks = [
  { step: "01", title: "Report", desc: "Anyone reports an unclaimed body through our platform, helpline, or via police/hospital." },
  { step: "02", title: "Verify", desc: "Our team coordinates with authorities within 24 hours to verify and document the case." },
  { step: "03", title: "Identify", desc: "We attempt to identify the person through our database, social media, and authorities." },
  { step: "04", title: "Cremate", desc: "If identification fails within 72 hours, dignified cremation is conducted with full rites." },
  { step: "05", title: "Certify", desc: "An official cremation certificate is issued and published on our public dashboard." },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-white min-h-[95vh] flex items-center">
        {/* Modern geometric background */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-white to-saffron-50" aria-hidden="true" />

        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-saffron-100/40 via-orange-50/30 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-amber-100/30 to-transparent rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" aria-hidden="true" />

        {/* Elegant pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ea580c' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} aria-hidden="true" />

        {/* Sacred Om symbol - elegant placement */}
        <div className="absolute top-1/4 right-[10%] opacity-[0.04] text-[200px] font-serif select-none pointer-events-none" aria-hidden="true">
          ॐ
        </div>

        <Container className="relative py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="max-w-2xl">
              {/* Trust badge */}
              <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-saffron-50 to-orange-50 border border-saffron-200 rounded-full px-4 py-2 mb-6 shadow-sm">
                <Shield className="w-4 h-4 text-saffron-600" />
                <span className="text-saffron-800 text-sm font-semibold">
                  Registered NGO · 12A & 80G Certified
                </span>
              </div>

              {/* Main heading */}
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 leading-[1.1] mb-6">
                Every Soul Deserves{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-saffron-600">Dignity</span>
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-saffron-200/60 -rotate-1" aria-hidden="true" />
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-stone-600 text-xl md:text-2xl leading-relaxed mb-8 font-light">
                Providing respectful cremation services for unclaimed bodies and families in need — bringing dignity to every final journey.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/donate">
                  <Button size="lg" className="bg-saffron-600 hover:bg-saffron-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8">
                    <Heart className="w-5 h-5 mr-2" /> Support Our Mission
                  </Button>
                </Link>
                <Link href="/report">
                  <Button size="lg" variant="outline" className="border-2 border-stone-300 text-stone-700 hover:bg-stone-50 transition-all duration-300">
                    Report a Case <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Quick contact */}
              <div className="flex items-center gap-3 text-stone-600">
                <Phone className="w-5 h-5 text-saffron-600" />
                <span className="text-sm">24/7 Helpline:</span>
                <a href="tel:+911800123456" className="text-lg font-semibold text-saffron-600 hover:text-saffron-700 transition-colors">
                  1800-123-456
                </a>
              </div>
            </div>

            {/* Right side - Decorative illustration area with slow rotation */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-[600px] flex items-center justify-center">
                {/* Large circle with gradient - rotating background */}
                <div className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-br from-saffron-100/50 to-orange-100/50 blur-xl animate-spin-slow" aria-hidden="true" />

                {/* Orbiting container for stats cards */}
                <div className="absolute inset-0 animate-spin-slow">
                  {/* Total Cremations */}
                  <div className="absolute top-[10%] right-[10%] animate-spin-slow-reverse">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl border border-stone-100 max-w-[180px] hover:scale-110 transition-transform duration-300">
                      <div className="w-12 h-12 bg-saffron-50 rounded-full flex items-center justify-center mb-3">
                        <Flame className="w-6 h-6 text-saffron-600" />
                      </div>
                      <p className="text-3xl font-bold font-serif text-stone-900">{mockStats.totalCremations.toLocaleString()}+</p>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mt-1">Cremations</p>
                      <div className="mt-2 h-1 w-8 bg-saffron-400 rounded-full" />
                    </div>
                  </div>

                  {/* Cities Covered */}
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 animate-spin-slow-reverse">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl border border-stone-100 max-w-[180px] hover:scale-110 transition-transform duration-300">
                      <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-3">
                        <MapPin className="w-6 h-6 text-orange-600" />
                      </div>
                      <p className="text-3xl font-bold font-serif text-stone-900">{mockStats.citiesCovered}</p>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mt-1">Cities Covered</p>
                    </div>
                  </div>

                  {/* Active Volunteers */}
                  <div className="absolute bottom-[10%] right-[20%] animate-spin-slow-reverse">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl border border-stone-100 max-w-[180px] hover:scale-110 transition-transform duration-300">
                      <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mb-3">
                        <Users className="w-6 h-6 text-amber-600" />
                      </div>
                      <p className="text-3xl font-bold font-serif text-stone-900">{mockStats.activeVolunteers}+</p>
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mt-1">Volunteers</p>
                    </div>
                  </div>
                </div>

                {/* Central Om symbol - static center */}
                <div className="relative z-10 text-[120px] opacity-10 font-serif select-none pointer-events-none text-saffron-900" aria-hidden="true">
                  ॐ
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom wave transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent pointer-events-none" aria-hidden="true" />
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 bg-cream-50 bg-texture">
        <Container>
          <SectionHeader
            tag="Our Services"
            title="Comprehensive Humanitarian Services"
            subtitle="From reporting to the final certificate — we manage every step with care, transparency and dignity."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="bg-white rounded-xl p-6 border border-cream-200 hover:shadow-md transition-shadow duration-300 group"
                >
                  <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-4 ${s.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-stone-800 mb-2">{s.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── IMPACT STATS ── */}
      <section className="py-24 relative overflow-hidden bg-stone-900 border-y border-stone-800">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] opacity-[0.03] text-white font-serif select-none pointer-events-none" aria-hidden="true">
            ॐ
          </div>
        </div>

        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saffron-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-600/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

        <Container className="relative z-10">
          <SectionHeader
            tag="Our Impact"
            title="Numbers That Reflect Our Commitment"
            subtitle="Every number represents a real soul who was treated with the highest dignity and respect."
            className="text-white"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: "Cremations", value: mockStats.totalCremations.toLocaleString() + "+", icon: Flame, color: "text-saffron-500" },
              { label: "Active Cases", value: mockStats.activeCases.toString(), icon: FileText, color: "text-amber-500" },
              { label: "Volunteers", value: mockStats.activeVolunteers + "+", icon: Users, color: "text-orange-500" },
              { label: "Cities", value: mockStats.citiesCovered.toString(), icon: MapPin, color: "text-yellow-500" },
              { label: "Families Helped", value: mockStats.familiesHelped.toLocaleString() + "+", icon: Heart, color: "text-red-500" },
              { label: "Donations", value: "₹42.5L+", icon: Award, color: "text-gold-500" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="group relative flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:-translate-y-1 hover:border-saffron-500/50"
                >
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300", s.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-serif text-3xl font-bold bg-white/10 bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent mb-1">
                    {s.value}
                  </p>
                  <p className="text-stone-400 text-xs font-medium uppercase tracking-widest">{s.label}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeader
            tag="Process"
            title="How Moksha Seva Works"
            subtitle="A transparent, compassionate 5-step process from report to certification."
          />
          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-saffron-200 via-saffron-400 to-saffron-200" aria-hidden="true" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
              {howItWorks.map((step, i) => (
                <div key={step.step} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-saffron-600 text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-lg ring-4 ring-cream-100">
                    {step.step}
                  </div>
                  <h3 className="font-serif text-base font-semibold text-stone-800 mb-2">{step.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/how-it-works">
              <Button variant="outline">See Full Process</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* ── TRANSPARENCY PREVIEW ── */}
      <section className="py-20 bg-cream-50">
        <Container>
          <SectionHeader
            tag="Transparency"
            title="Public Cremation Records"
            subtitle="We maintain a fully public record of every case. Accountability is at our core."
          />
          <div className="overflow-x-auto rounded-xl border border-cream-200 bg-white shadow-sm">
            <table className="w-full text-sm" aria-label="Recent cremation records">
              <thead>
                <tr className="bg-saffron-50 border-b border-cream-200">
                  {["Body ID", "Location Found", "Date Found", "Cremation Date", "Certificate"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-stone-600 uppercase tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockCremationRecords.slice(0, 4).map((rec, idx) => (
                  <tr key={rec.id} className={idx % 2 === 0 ? "bg-white" : "bg-cream-50"}>
                    <td className="px-4 py-3 font-mono text-xs text-saffron-700 font-semibold">{rec.bodyId}</td>
                    <td className="px-4 py-3 text-stone-600">{rec.locationFound}</td>
                    <td className="px-4 py-3 text-stone-600">{rec.dateFound}</td>
                    <td className="px-4 py-3 text-stone-600">{rec.cremationDate}</td>
                    <td className="px-4 py-3">
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                        ✓ Issued
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-6">
            <Link href="/transparency">
              <Button variant="primary">
                View Full Dashboard <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* ── VOLUNTEER CTA ── */}
      <section className="py-16 bg-stone-800">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                Join Our Volunteer Network
              </h2>
              <p className="text-stone-400 max-w-xl">
                We have 412 active volunteers across India. Join us in making a real difference —
                no special skills required, just compassion.
              </p>
            </div>
            <Link href="/volunteer" className="flex-shrink-0">
              <Button size="lg" className="bg-saffron-500 hover:bg-saffron-600 text-white">
                Register as Volunteer <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* ── DONATE CTA ── */}
      <section className="py-20 bg-gradient-to-b from-cream-50 to-cream-100">
        <Container size="lg">
          <div className="text-center mb-10">
            <SectionHeader
              tag="Donate"
              title="Your Contribution Funds Dignity"
              subtitle="₹500 can fund one complete cremation. Every rupee goes directly to the cause."
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { amount: 500, label: "One Cremation", desc: "Covers basic cremation for one person" },
              { amount: 2000, label: "Family Support", desc: "Cremation + documentation + family help" },
              { amount: 5000, label: "Full Case Support", desc: "End-to-end case management" },
              { amount: null, label: "Custom Amount", desc: "Any amount makes a difference" },
            ].map((d) => (
              <Link key={d.label} href="/donate">
                <div className="bg-white border-2 border-cream-200 hover:border-saffron-400 rounded-xl p-5 text-center cursor-pointer transition-all duration-200 hover:shadow-md group">
                  {d.amount ? (
                    <p className="font-serif text-2xl font-bold text-saffron-600 mb-1">
                      {formatCurrency(d.amount)}
                    </p>
                  ) : (
                    <p className="font-serif text-2xl font-bold text-saffron-600 mb-1">₹ ···</p>
                  )}
                  <p className="font-medium text-stone-700 text-sm mb-1">{d.label}</p>
                  <p className="text-stone-500 text-xs leading-relaxed">{d.desc}</p>
                  <div className="mt-3 text-xs text-saffron-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Donate →
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-center text-stone-500 text-sm mt-6">
            80G Tax benefit available · Transparent fund utilization · Monthly impact reports
          </p>
        </Container>
      </section>
    </>
  );
}
