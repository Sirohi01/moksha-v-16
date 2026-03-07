import type { Metadata } from "next";
import { Container, SectionHeader } from "@/components/ui/Elements";
import { Phone, FileText, Search, Flame, Award, Clock, Users, Shield } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "How It Works" };

const steps = [
  {
    icon: Phone,
    step: "Step 1",
    title: "Report an Unclaimed Body",
    desc: "A body is reported through our 24/7 helpline, online form, by police, hospital staff, or a member of the public. Every report is logged with a unique Case ID.",
    timeline: "0–2 hours",
    actions: ["Report received via helpline/form/police", "Case ID generated instantly", "Notification sent to nearest volunteer team"],
  },
  {
    icon: Shield,
    step: "Step 2",
    title: "Police Coordination & Verification",
    desc: "Our team coordinates with the nearest police station within 2 hours of the report. Police file an FIR, and we register the case in our system.",
    timeline: "2–6 hours",
    actions: ["FIR filed with police", "Body transported to safe location", "Documentation begins"],
  },
  {
    icon: Search,
    step: "Step 3",
    title: "Identification Attempt",
    desc: "We make every effort to identify the deceased — using our database, social media outreach, Missing Persons helplines, and hospital records. Family is notified if found.",
    timeline: "24–72 hours",
    actions: ["Photo added to public database", "Social media outreach", "Hospital & missing persons cross-check", "DNA sample preserved"],
  },
  {
    icon: FileText,
    step: "Step 4",
    title: "Documentation & Legal Process",
    desc: "All necessary legal documentation is completed — death certificate application, NOC from police, case records, and next-of-kin search documentation.",
    timeline: "During 72-hour window",
    actions: ["Death certificate filed", "Police NOC obtained", "All documentation digitized", "Legal compliance verified"],
  },
  {
    icon: Flame,
    step: "Step 5",
    title: "Dignified Cremation",
    desc: "If the person remains unidentified after 72 hours (or if family requests), we conduct a full cremation with proper religious rites at an approved cremation ground.",
    timeline: "Within 72–96 hours",
    actions: ["Cremation with religious rites", "Ash immersion in sacred water body", "Volunteer team in attendance", "Video documentation for records"],
  },
  {
    icon: Award,
    step: "Step 6",
    title: "Certificate & Public Record",
    desc: "An official cremation certificate is issued. The case is published on our public Transparency Dashboard with all details — permanently accessible.",
    timeline: "Within 48 hours post-cremation",
    actions: ["Official certificate issued", "Record published on dashboard", "Case archived for 25 years", "Family can access records anytime"],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Our Process ✦</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4">How Moksha Seva Works</h1>
          <p className="text-stone-300 text-lg max-w-2xl">
            A transparent, humane, and legally compliant 6-step process — from the first report
            to a permanent public record.
          </p>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-cream-50">
        <Container size="lg">
          <div className="space-y-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;
              return (
                <div key={step.step} className="relative">
                  {/* Connector */}
                  {idx < steps.length - 1 && (
                    <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-gradient-to-b from-saffron-300 to-transparent hidden md:block" aria-hidden="true" />
                  )}

                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-14 h-14 bg-saffron-600 rounded-full flex items-center justify-center shadow-lg relative z-10">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 bg-white rounded-xl border border-cream-200 p-6 shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <span className="text-xs font-medium text-saffron-600 uppercase tracking-wide">{step.step}</span>
                          <h2 className="font-serif text-xl font-bold text-stone-800 mt-0.5">{step.title}</h2>
                        </div>
                        <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs px-3 py-1.5 rounded-full border border-amber-100">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{step.timeline}</span>
                        </div>
                      </div>
                      <p className="text-stone-600 leading-relaxed mb-4">{step.desc}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {step.actions.map((action) => (
                          <li key={action} className="flex items-center gap-2 text-sm text-stone-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-saffron-400 flex-shrink-0" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 bg-saffron-700 text-white">
        <Container size="md">
          <div className="text-center">
            <h2 className="font-serif text-2xl font-bold mb-3">Have a Case to Report?</h2>
            <p className="text-saffron-200 mb-6">
              Our team is available 24/7. Every report is taken seriously and acted upon immediately.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/report">
                <Button size="lg" className="bg-white text-saffron-700 hover:bg-cream-100">
                  Report Online
                </Button>
              </Link>
              <a href="tel:+911800123456">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-saffron-600">
                  <Phone className="w-4 h-4 mr-2" /> Call 1800-123-456
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
