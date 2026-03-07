"use client";
import { useState } from "react";
import { Container, SectionHeader, Alert } from "@/components/ui/Elements";
import Button from "@/components/ui/Button";
import { InputField } from "@/components/ui/FormFields";
import { Heart, CheckCircle, ShieldCheck, Info } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const donationTiers = [
  { amount: 500, label: "One Cremation", desc: "Covers basic cremation services for one person", impact: "1 person's dignified farewell" },
  { amount: 2000, label: "Family Support Package", desc: "Cremation + documentation + family counseling", impact: "1 family fully supported" },
  { amount: 5000, label: "Full Case Management", desc: "End-to-end case from reporting to certification", impact: "Complete case handled" },
  { amount: 10000, label: "Monthly Sponsor", desc: "Fund one month of operations in a city", impact: "A city's operations for 1 month" },
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const finalAmount = customAmount ? parseInt(customAmount) : selectedAmount;

  const handleDonate = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-cream-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-saffron-600" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">
            Thank You for Your Generosity
          </h2>
          <p className="text-stone-600 mb-2">
            Your donation of <strong>{finalAmount ? formatCurrency(finalAmount) : "your amount"}</strong> has been received.
          </p>
          <p className="text-stone-500 text-sm mb-6">
            An 80G tax exemption receipt will be sent to your email within 24 hours.
          </p>
          <button onClick={() => setSubmitted(false)} className="text-saffron-600 text-sm underline">
            Make another donation
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-br from-saffron-800 to-saffron-950 text-white py-20">
        <Container>
          <span className="text-gold-300 text-sm font-medium tracking-widest uppercase">✦ Support the Mission ✦</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4">
            Donate to Moksha Seva
          </h1>
          <p className="text-saffron-200 text-lg max-w-2xl">
            ₹500 funds one complete cremation. Your contribution ensures that every soul —
            regardless of wealth or identity — receives a dignified farewell.
          </p>
        </Container>
      </section>

      {/* Trust signals */}
      <section className="py-6 bg-green-50 border-b border-green-100">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-green-800">
            {["80G Tax Exemption", "100% Transparent Fund Use", "Registered NGO", "No Platform Fee"].map((s) => (
              <span key={s} className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> {s}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-cream-50">
        <Container size="lg">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left: Amount selection */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">
                Choose Your Contribution
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {donationTiers.map((tier) => (
                  <button
                    key={tier.amount}
                    onClick={() => { setSelectedAmount(tier.amount); setCustomAmount(""); }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedAmount === tier.amount && !customAmount
                        ? "border-saffron-500 bg-saffron-50 shadow-sm"
                        : "border-cream-200 bg-white hover:border-saffron-300"
                    }`}
                    aria-pressed={selectedAmount === tier.amount && !customAmount}
                  >
                    <p className="font-serif text-xl font-bold text-saffron-600">
                      {formatCurrency(tier.amount)}
                    </p>
                    <p className="font-medium text-stone-700 text-sm mt-0.5">{tier.label}</p>
                    <p className="text-stone-500 text-xs mt-1 leading-snug">{tier.desc}</p>
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-xl border-2 border-cream-200 p-4">
                <label className="block text-sm font-medium text-stone-700 mb-2">Custom Amount (₹)</label>
                <input
                  type="number"
                  placeholder="Enter any amount"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                  className="w-full px-3 py-2.5 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  min="100"
                />
              </div>

              {finalAmount && (
                <div className="mt-4 bg-saffron-50 rounded-lg p-4 border border-saffron-100">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-saffron-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-saffron-800 text-sm font-medium">Your Impact</p>
                      <p className="text-saffron-700 text-sm">
                        {formatCurrency(finalAmount)} will fund:{" "}
                        {donationTiers.find((t) => t.amount === finalAmount)?.impact ||
                          `${Math.floor(finalAmount / 500)} cremation(s) approx.`}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Donor details */}
            <div className="bg-white rounded-2xl border border-cream-200 shadow-sm p-7">
              <h3 className="font-serif text-xl font-bold text-stone-800 mb-5">Donor Details</h3>
              <div className="space-y-4">
                <InputField
                  label="Full Name"
                  placeholder="As per PAN card (for 80G receipt)"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="Receipt will be sent here"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <InputField
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Message (optional)
                  </label>
                  <textarea
                    placeholder="A note or dedication..."
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3 py-2.5 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full mt-2"
                  loading={loading}
                  onClick={handleDonate}
                  disabled={!finalAmount || !form.name || !form.email}
                >
                  <Heart className="w-4 h-4 mr-2 fill-white" />
                  Donate {finalAmount ? formatCurrency(finalAmount) : ""}
                </Button>
                <p className="text-stone-500 text-xs text-center">
                  Secure payment · 80G receipt by email · No platform fees
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
