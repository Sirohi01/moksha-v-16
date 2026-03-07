import type { Metadata } from "next";
import { Container, SectionHeader, Badge } from "@/components/ui/Elements";
import { Card } from "@/components/ui/Card";
import { mockSchemes } from "@/lib/mockData";
import { BookOpen, ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Government Schemes" };

export default function SchemesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Resources ✦</span>
          <h1 className="font-serif text-4xl font-bold mt-3 mb-4">Government Schemes</h1>
          <p className="text-stone-300 text-lg max-w-2xl">
            Discover government welfare schemes available for destitute families, funeral assistance,
            and financial aid. We help you navigate and apply.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-cream-50">
        <Container>
          <div className="mb-8 bg-blue-50 border border-blue-200 rounded-xl p-5">
            <p className="text-blue-800 text-sm">
              <strong>Need help applying?</strong> Moksha Seva&apos;s volunteers assist families in
              navigating government processes. Contact us at{" "}
              <a href="tel:+911800123456" className="underline font-medium">1800-123-456</a>.
            </p>
          </div>

          <div className="grid gap-6">
            {mockSchemes.map((scheme) => (
              <Card key={scheme.id} variant="elevated" padding="lg">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-saffron-100 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-saffron-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start gap-3 mb-3">
                      <h2 className="font-serif text-xl font-bold text-stone-800">{scheme.name}</h2>
                      <Badge variant="stone">{scheme.state}</Badge>
                    </div>
                    <p className="text-saffron-700 text-sm font-medium mb-2">{scheme.authority}</p>
                    <p className="text-stone-600 leading-relaxed mb-4">{scheme.description}</p>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Eligibility</p>
                        <p className="text-stone-700 text-sm">{scheme.eligibility}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Benefits</p>
                        <p className="text-stone-700 text-sm font-medium text-saffron-700">{scheme.benefits}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">How to Apply</p>
                        <p className="text-stone-700 text-sm">{scheme.applicationProcess}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Help CTA */}
          <div className="mt-10 text-center bg-saffron-700 text-white rounded-2xl p-8">
            <h3 className="font-serif text-xl font-bold mb-2">Need Help Applying for a Scheme?</h3>
            <p className="text-saffron-200 mb-5">
              Our trained volunteers will guide you through the application process for free.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-saffron-700 hover:bg-cream-100">
                Get Free Assistance <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
