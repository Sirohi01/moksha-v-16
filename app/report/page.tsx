"use client";
import { useState } from "react";
import { Container } from "@/components/ui/Elements";
import { InputField, TextareaField, SelectField } from "@/components/ui/FormFields";
import Button from "@/components/ui/Button";
import { Alert } from "@/components/ui/Elements";
import { AlertTriangle, Upload, Phone, CheckCircle } from "lucide-react";

export default function ReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    location: "",
    description: "",
    contactNumber: "",
    reporterName: "",
    dateTimeFound: "",
    policeStation: "",
    condition: "",
  });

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
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">Report Submitted</h2>
          <p className="text-stone-600 mb-2">
            Your report has been received. Our team will contact you within 24 hours.
          </p>
          <p className="text-stone-500 text-sm mb-6">
            Case Reference: <span className="font-mono font-bold text-saffron-600">MS-2024-{Math.floor(Math.random() * 900) + 100}</span>
          </p>
          <div className="space-y-3">
            <p className="text-stone-600 text-sm">For urgent assistance, call:</p>
            <a href="tel:+911800123456" className="block">
              <Button variant="primary" size="lg" className="w-full">
                <Phone className="w-4 h-4 mr-2" /> 1800-123-456 (24/7)
              </Button>
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="text-saffron-600 text-sm underline"
            >
              Submit another report
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-20">
        <Container>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-red-900/50 rounded-xl flex items-center justify-center border border-red-700">
              <AlertTriangle className="w-7 h-7 text-red-400" />
            </div>
            <div>
              <span className="text-saffron-400 text-sm font-medium tracking-widest uppercase">✦ Emergency Report ✦</span>
              <h1 className="font-serif text-4xl font-bold mt-2 mb-3">
                Report an Unclaimed Body
              </h1>
              <p className="text-stone-300 text-lg max-w-2xl">
                If you have found an unclaimed or unidentified body, please fill this form
                immediately. Our team responds within 24 hours.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-cream-50">
        <Container size="md">
          <Alert variant="warning" title="Important Notice" className="mb-8">
            Please also inform your nearest police station. Moksha Seva works in coordination
            with law enforcement. Do not move or disturb the body.
          </Alert>

          <div className="bg-white rounded-2xl border border-cream-200 shadow-sm p-8">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">
              Case Report Form
            </h2>

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputField
                  label="Your Name"
                  placeholder="Full name (optional)"
                  value={form.reporterName}
                  onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
                />
                <InputField
                  label="Your Contact Number"
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                />
              </div>

              <InputField
                label="Exact Location Where Body Was Found"
                placeholder="Street, landmark, area, city, state"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputField
                  label="Date & Time Found"
                  type="datetime-local"
                  required
                  value={form.dateTimeFound}
                  onChange={(e) => setForm({ ...form, dateTimeFound: e.target.value })}
                />
                <InputField
                  label="Nearest Police Station"
                  placeholder="Police station name (if known)"
                  value={form.policeStation}
                  onChange={(e) => setForm({ ...form, policeStation: e.target.value })}
                />
              </div>

              <SelectField
                label="Apparent Condition"
                required
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value })}
                options={[
                  { value: "recent", label: "Recent (less than 24 hours)" },
                  { value: "day_old", label: "1–3 days old" },
                  { value: "older", label: "More than 3 days old" },
                  { value: "unknown", label: "Unable to determine" },
                ]}
                placeholder="Select condition..."
              />

              <TextareaField
                label="Physical Description"
                placeholder="Describe clothing, physical features, visible marks or tattoos, approximate age, gender..."
                required
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                helpText="The more detail you provide, the easier identification becomes."
              />

              {/* Image upload placeholder */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Upload Photo (optional)
                </label>
                <div className="border-2 border-dashed border-stone-300 rounded-lg p-8 text-center hover:border-saffron-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                  <p className="text-stone-500 text-sm">Click to upload or drag and drop</p>
                  <p className="text-stone-400 text-xs mt-1">JPG, PNG up to 10MB</p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                  onClick={handleSubmit}
                >
                  Submit Report
                </Button>
                <p className="text-stone-500 text-xs text-center mt-3">
                  Your information is confidential and used only for case resolution.
                </p>
              </div>
            </div>
          </div>

          {/* Emergency number */}
          <div className="mt-8 bg-saffron-700 text-white rounded-xl p-6 text-center">
            <p className="font-medium mb-1">For immediate assistance:</p>
            <a href="tel:+911800123456" className="font-serif text-3xl font-bold hover:text-gold-300 transition-colors">
              1800-123-456
            </a>
            <p className="text-saffron-200 text-sm mt-1">Toll Free · 24/7 · All India</p>
          </div>
        </Container>
      </section>
    </>
  );
}
