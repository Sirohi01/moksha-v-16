"use client";
import { useState } from "react";
import { Container, SectionHeader } from "@/components/ui/Elements";
import { InputField, SelectField } from "@/components/ui/FormFields";
import Button from "@/components/ui/Button";
import { Heart, CheckCircle, Users, Clock, MapPin } from "lucide-react";

const roles = [
  { value: "transport", label: "Transportation & Logistics" },
  { value: "documentation", label: "Documentation & Paperwork" },
  { value: "cremation_support", label: "Cremation Support" },
  { value: "family_counseling", label: "Family Counseling & Grief Support" },
  { value: "fundraising", label: "Fundraising & Donor Relations" },
  { value: "awareness", label: "Awareness & Social Media" },
  { value: "medical_support", label: "Medical Support" },
];

const availabilityOptions = [
  { value: "weekdays", label: "Weekdays (Mon–Fri)" },
  { value: "weekends", label: "Weekends (Sat–Sun)" },
  { value: "full_time", label: "Full Time" },
  { value: "on_call", label: "On Call (as needed)" },
];

export default function VolunteerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", availability: "" });

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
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
            Welcome to the Moksha Seva Family!
          </h2>
          <p className="text-stone-600 mb-6">
            Thank you for registering as a volunteer. Our coordination team will reach out to you
            within 2–3 business days.
          </p>
          <button onClick={() => setSubmitted(false)} className="text-saffron-600 text-sm underline">
            Register another volunteer
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Join Us ✦</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4">
            Become a Volunteer
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl">
            Join 412 volunteers across 38 cities. No special qualifications needed — only
            compassion and a few hours a month.
          </p>
        </Container>
      </section>

      {/* Why volunteer */}
      <section className="py-12 bg-saffron-50 border-b border-saffron-100">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: Heart, title: "Make a Difference", desc: "Directly help ensure dignified last rites for those who have none." },
              { icon: Users, title: "Join a Community", desc: "Be part of a compassionate, purpose-driven volunteer network." },
              { icon: Clock, title: "Flexible Commitment", desc: "Even a few hours a month creates real impact." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title}>
                  <Icon className="w-8 h-8 text-saffron-600 mx-auto mb-3" />
                  <h3 className="font-serif font-semibold text-stone-800 mb-1">{item.title}</h3>
                  <p className="text-stone-600 text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-cream-50">
        <Container size="md">
          <div className="bg-white rounded-2xl border border-cream-200 shadow-sm p-8">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">
              Volunteer Registration
            </h2>

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputField
                  label="Full Name"
                  placeholder="Your full name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <InputField
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <InputField
                  label="City"
                  placeholder="Your city"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>

              <SelectField
                label="Availability"
                required
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
                options={availabilityOptions}
                placeholder="Select availability..."
              />

              {/* Role checkboxes */}
              <div>
                <p className="block text-sm font-medium text-stone-700 mb-3">
                  Role Interest <span className="text-saffron-600">*</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {roles.map((role) => {
                    const selected = selectedRoles.includes(role.value);
                    return (
                      <label
                        key={role.value}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          selected
                            ? "border-saffron-400 bg-saffron-50"
                            : "border-stone-200 hover:border-saffron-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleRole(role.value)}
                          className="accent-saffron-600"
                        />
                        <span className="text-sm text-stone-700">{role.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                  onClick={handleSubmit}
                  disabled={!form.name || !form.phone || !form.city || selectedRoles.length === 0}
                >
                  <Heart className="w-4 h-4 mr-2" /> Register as Volunteer
                </Button>
                <p className="text-stone-500 text-xs text-center mt-3">
                  By registering, you agree to our volunteer code of conduct and privacy policy.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
