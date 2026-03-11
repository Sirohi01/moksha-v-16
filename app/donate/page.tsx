"use client";
import { useState } from "react";
import { Container } from "@/components/ui/Elements";
import Button from "@/components/ui/Button";
import { InputField } from "@/components/ui/FormFields";
import { Heart, CheckCircle, ShieldCheck, Info, FileText } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

const donationTiers = [
  { amount: 500, label: "One Cremation", desc: "Covers basic cremation services for one person", impact: "1 person's dignified farewell" },
  { amount: 2000, label: "Family Support Package", desc: "Cremation + documentation + family counseling", impact: "1 family fully supported" },
  { amount: 5000, label: "Full Case Management", desc: "End-to-end case from reporting to certification", impact: "Complete case handled" },
  { amount: 10000, label: "Monthly Sponsor", desc: "Fund one month of operations in a city", impact: "A city's operations for 1 month" },
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry",
  "Chandigarh", "Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep"
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    // Personal Details
    name: "",
    email: "",
    phone: "",
    alternatePhone: "",
    
    // Address Details
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    
    // PAN & Tax Details
    panNumber: "",
    aadharNumber: "",
    
    // Donation Details
    donationType: "one-time", // one-time, monthly, yearly
    donationPurpose: "general", // general, specific-campaign, memorial, tribute
    campaignName: "",
    
    // Memorial/Tribute Details
    tributeName: "",
    tributeRelation: "",
    tributeMessage: "",
    
    // Payment Details
    paymentMethod: "upi", // upi, card, netbanking, wallet
    upiId: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    walletType: "", // paytm, phonepe, googlepay
    walletNumber: "",
    
    // Additional Information
    isAnonymous: false,
    receiveUpdates: true,
    taxReceiptRequired: true,
    message: "",
    
    // Terms
    agreeToTerms: false,
    agreeToRefundPolicy: false,
  });

  const finalAmount = customAmount ? parseInt(customAmount) : selectedAmount;

  const handleDonate = async () => {
    setLoading(true);
    
    try {
      // Validate required fields
      if (!form.name || !form.email || !form.phone) {
        alert('Please fill in all required fields');
        setLoading(false);
        return;
      }

      if (!form.agreeToTerms || !form.agreeToRefundPolicy) {
        alert('Please agree to terms and refund policy');
        setLoading(false);
        return;
      }

      // Step 1: Create Razorpay order
      const orderResponse = await fetch('/api/donations/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: finalAmount }),
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        throw new Error(orderData.message || 'Failed to create order');
      }

      const { order } = orderData;

      // Step 2: Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Moksha Seva',
        description: 'Donation for Dignified Cremation Services',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            // Step 3: Verify payment
            const verifyResponse = await fetch('/api/donations/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                donationData: {
                  ...form,
                  amount: finalAmount,
                },
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              setSubmitted(true);
            } else {
              alert('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Verification error:', error);
            alert('Payment verification failed. Please contact support.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#f97316',
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Donation error:', error);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="min-h-[50vh] md:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center bg-cream-50">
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

      <section className="py-10 bg-gradient-to-b from-cream-50 to-white">
        <Container size="xl">
          <div className="max-w-6xl mx-auto space-y-5">
            
            {/* Amount Selection Section */}
            <div className="bg-white rounded-lg border border-cream-200 shadow-md p-5">
              <div className="text-center mb-4">
                <h2 className="font-serif text-xl font-bold text-stone-800 mb-1">
                  Select Donation Amount
                </h2>
                <p className="text-stone-600 text-xs">Choose a preset amount or enter your own</p>
              </div>

              {/* Preset Amounts */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {donationTiers.map((tier) => (
                  <button
                    key={tier.amount}
                    onClick={() => { setSelectedAmount(tier.amount); setCustomAmount(""); }}
                    className={`group relative p-3 rounded-lg border-2 text-center transition-all ${
                      selectedAmount === tier.amount && !customAmount
                        ? "border-saffron-600 bg-gradient-to-br from-saffron-50 to-gold-50 shadow-sm"
                        : "border-stone-200 bg-white hover:border-saffron-400"
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <p className="font-serif text-xl font-bold text-saffron-600 mb-0.5">
                        {formatCurrency(tier.amount)}
                      </p>
                      {selectedAmount === tier.amount && !customAmount && (
                        <CheckCircle className="w-4 h-4 text-saffron-600 mb-0.5" />
                      )}
                      <p className="font-semibold text-stone-800 text-xs mb-0.5">{tier.label}</p>
                      <p className="text-stone-500 text-xs leading-tight">{tier.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="max-w-md mx-auto mb-4">
                <label className="block text-xs font-semibold text-stone-700 mb-1.5 text-center">
                  Or Enter Custom Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 font-bold text-base">₹</span>
                  <input
                    type="number"
                    placeholder="Enter amount (min ₹100)"
                    value={customAmount}
                    onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                    className="w-full pl-8 pr-3 py-2.5 border-2 border-stone-300 rounded-lg text-center text-base font-bold focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500"
                    min="100"
                  />
                </div>
              </div>

              {/* Impact Display */}
              {finalAmount && (
                <div className="max-w-md mx-auto bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Heart className="w-4 h-4 text-white fill-white" />
                    </div>
                    <div>
                      <p className="text-green-900 font-bold text-xs mb-0.5">Your Impact</p>
                      <p className="text-green-800 text-xs leading-snug">
                        {formatCurrency(finalAmount)} will help:{" "}
                        <span className="font-semibold">
                          {donationTiers.find((t) => t.amount === finalAmount)?.impact ||
                            `${Math.floor(finalAmount / 500)} cremation service${Math.floor(finalAmount / 500) > 1 ? 's' : ''}`}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-4">
              <h3 className="font-bold text-stone-800 text-sm mb-3 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Why Donate to Moksha Seva?
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  { icon: "✓", text: "80G Tax Exemption" },
                  { icon: "✓", text: "100% Transparent" },
                  { icon: "✓", text: "Govt. Registered" },
                  { icon: "✓", text: "No Fees" },
                  { icon: "✓", text: "Instant Receipt" },
                  { icon: "✓", text: "Secure Payment" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded-md">
                    <span className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {item.icon}
                    </span>
                    <span className="text-stone-700 text-xs font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Donation Form */}
            <div className="bg-white rounded-lg border border-cream-200 shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-saffron-600 to-orange-600 text-white p-5 text-center">
                <h3 className="font-serif text-xl font-bold mb-1">Complete Your Donation</h3>
                <p className="text-saffron-100 text-xs">Fill in your details • Fields marked with * are required</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-6">
                
                    {/* Personal Details */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold text-stone-800 mb-4 pb-2 border-b-2 border-stone-200 flex items-center gap-2">
                          <span className="w-7 h-7 bg-saffron-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                          Personal Information
                        </h4>
                        <div className="space-y-4">
                          <InputField
                            label="Full Name"
                            placeholder="As per PAN card"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                          />
                          <InputField
                            label="Email"
                            type="email"
                            placeholder="your@email.com"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                          />
                          <InputField
                            label="Phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Address Details */}
                      <div>
                        <h4 className="font-bold text-stone-800 mb-4 pb-2 border-b-2 border-stone-200 flex items-center gap-2">
                          <span className="w-7 h-7 bg-saffron-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                          Address
                        </h4>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-2">
                              Complete Address <span className="text-red-500">*</span>
                            </label>
                            <textarea
                              placeholder="House/Flat No., Building, Street"
                              rows={2}
                              required
                              value={form.address}
                              onChange={(e) => setForm({ ...form, address: e.target.value })}
                              className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <InputField
                              label="City"
                              placeholder="Mumbai"
                              required
                              value={form.city}
                              onChange={(e) => setForm({ ...form, city: e.target.value })}
                            />
                            <InputField
                              label="PIN Code"
                              placeholder="400001"
                              required
                              maxLength={6}
                              value={form.pincode}
                              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-2">
                              State <span className="text-red-500">*</span>
                            </label>
                            <select
                              required
                              value={form.state}
                              onChange={(e) => setForm({ ...form, state: e.target.value })}
                              className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 bg-white"
                            >
                              <option value="">Select State</option>
                              {indianStates.map((state) => (
                                <option key={state} value={state}>{state}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Tax Details */}
                    <div>
                      <h4 className="font-bold text-stone-800 mb-4 pb-2 border-b-2 border-stone-200 flex items-center gap-2">
                        <span className="w-7 h-7 bg-saffron-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                        Tax Details (Optional)
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <InputField
                          label="PAN Number"
                          placeholder="ABCDE1234F"
                          maxLength={10}
                          value={form.panNumber}
                          onChange={(e) => setForm({ ...form, panNumber: e.target.value.toUpperCase() })}
                        />
                        <InputField
                          label="Aadhar Number"
                          placeholder="1234 5678 9012"
                          maxLength={12}
                          value={form.aadharNumber}
                          onChange={(e) => setForm({ ...form, aadharNumber: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Donation Preferences */}
                    <div>
                      <h4 className="font-bold text-stone-800 mb-4 pb-2 border-b-2 border-stone-200 flex items-center gap-2">
                        <span className="w-7 h-7 bg-saffron-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                        Donation Preferences
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-stone-700 mb-2">
                            Frequency <span className="text-red-500">*</span>
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { value: "one-time", label: "One Time" },
                              { value: "monthly", label: "Monthly" },
                              { value: "yearly", label: "Yearly" }
                            ].map((type) => (
                              <button
                                key={type.value}
                                type="button"
                                onClick={() => setForm({ ...form, donationType: type.value })}
                                className={`px-4 py-3 rounded-lg border-2 text-sm font-semibold transition-all ${
                                  form.donationType === type.value
                                    ? "border-saffron-600 bg-saffron-600 text-white shadow-md"
                                    : "border-stone-300 bg-white text-stone-700 hover:border-saffron-400"
                                }`}
                              >
                                {type.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-stone-700 mb-2">
                            Purpose <span className="text-red-500">*</span>
                          </label>
                          <select
                            required
                            value={form.donationPurpose}
                            onChange={(e) => setForm({ ...form, donationPurpose: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 bg-white font-medium"
                          >
                            <option value="general">General Fund</option>
                            <option value="specific-campaign">Specific Campaign</option>
                            <option value="memorial">In Memory Of</option>
                            <option value="tribute">In Honor Of</option>
                            <option value="ambulance">Ambulance Service</option>
                            <option value="cremation">Cremation Services</option>
                          </select>
                        </div>

                        {(form.donationPurpose === "memorial" || form.donationPurpose === "tribute") && (
                          <div className="space-y-3 bg-amber-50 p-4 rounded-lg border-2 border-amber-200">
                            <InputField
                              label={form.donationPurpose === "memorial" ? "In Memory Of" : "In Honor Of"}
                              placeholder="Name"
                              value={form.tributeName}
                              onChange={(e) => setForm({ ...form, tributeName: e.target.value })}
                            />
                            <div>
                              <label className="block text-sm font-semibold text-stone-700 mb-2">Message</label>
                              <textarea
                                placeholder="Your message..."
                                rows={2}
                                value={form.tributeMessage}
                                onChange={(e) => setForm({ ...form, tributeMessage: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                {/* Payment Method */}
                <div>
                  <h4 className="font-bold text-stone-800 mb-4 pb-2 border-b-2 border-stone-200 flex items-center gap-2">
                    <span className="w-7 h-7 bg-saffron-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
                    Payment Method
                  </h4>
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {[
                      { value: "upi", label: "UPI" },
                      { value: "card", label: "Card" },
                      { value: "netbanking", label: "Net Banking" },
                      { value: "wallet", label: "Wallet" }
                    ].map((method) => (
                      <button
                        key={method.value}
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: method.value })}
                        className={`px-3 py-3 rounded-lg border-2 text-sm font-bold transition-all ${
                          form.paymentMethod === method.value
                            ? "border-saffron-600 bg-saffron-600 text-white shadow-lg scale-105"
                            : "border-stone-300 bg-white text-stone-700 hover:border-saffron-400 hover:shadow-md"
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>

                  {/* UPI Details */}
                  {form.paymentMethod === "upi" && (
                    <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200 space-y-3">
                      <InputField
                        label="UPI ID"
                        placeholder="yourname@upi"
                        required
                        value={form.upiId}
                        onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                      />
                      <p className="text-xs text-blue-700 font-medium">Enter your UPI ID (e.g., 9876543210@paytm, name@oksbi)</p>
                    </div>
                  )}

                  {/* Card Details */}
                  {form.paymentMethod === "card" && (
                    <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200 space-y-3">
                      <InputField
                        label="Card Number"
                        placeholder="1234 5678 9012 3456"
                        required
                        maxLength={19}
                        value={form.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\s/g, '');
                          const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                          setForm({ ...form, cardNumber: formatted });
                        }}
                      />
                      <InputField
                        label="Cardholder Name"
                        placeholder="Name on card"
                        required
                        value={form.cardName}
                        onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <InputField
                          label="Expiry Date"
                          placeholder="MM/YY"
                          required
                          maxLength={5}
                          value={form.cardExpiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '');
                            if (value.length >= 2) {
                              value = value.slice(0, 2) + '/' + value.slice(2, 4);
                            }
                            setForm({ ...form, cardExpiry: value });
                          }}
                        />
                        <InputField
                          label="CVV"
                          placeholder="123"
                          required
                          maxLength={3}
                          type="password"
                          value={form.cardCvv}
                          onChange={(e) => setForm({ ...form, cardCvv: e.target.value.replace(/\D/g, '') })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Net Banking Details */}
                  {form.paymentMethod === "netbanking" && (
                    <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200 space-y-3">
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          Select Bank <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={form.bankName}
                          onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 bg-white font-medium"
                        >
                          <option value="">Choose your bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                          <option value="pnb">Punjab National Bank</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                          <option value="bob">Bank of Baroda</option>
                          <option value="canara">Canara Bank</option>
                          <option value="union">Union Bank</option>
                          <option value="idbi">IDBI Bank</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <p className="text-xs text-green-700 font-medium">You will be redirected to your bank&apos;s secure login page</p>
                    </div>
                  )}

                  {/* Wallet Details */}
                  {form.paymentMethod === "wallet" && (
                    <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200 space-y-3">
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          Select Wallet <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: "paytm", label: "Paytm" },
                            { value: "phonepe", label: "PhonePe" },
                            { value: "googlepay", label: "Google Pay" }
                          ].map((wallet) => (
                            <button
                              key={wallet.value}
                              type="button"
                              onClick={() => setForm({ ...form, walletType: wallet.value })}
                              className={`px-3 py-2 rounded-lg border-2 text-xs font-semibold transition-all ${
                                form.walletType === wallet.value
                                  ? "border-orange-600 bg-orange-600 text-white"
                                  : "border-stone-300 bg-white text-stone-700 hover:border-orange-400"
                              }`}
                            >
                              {wallet.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <InputField
                        label="Mobile Number"
                        placeholder="+91 98765 43210"
                        required
                        value={form.walletNumber}
                        onChange={(e) => setForm({ ...form, walletNumber: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                {/* Additional Preferences & Terms */}
                <div className="space-y-4 pt-4 border-t-2 border-stone-200">
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.isAnonymous}
                        onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked })}
                        className="mt-1 w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500"
                      />
                      <span className="text-sm text-stone-700 font-medium group-hover:text-stone-900">Make my donation anonymous</span>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.receiveUpdates}
                        onChange={(e) => setForm({ ...form, receiveUpdates: e.target.checked })}
                        className="mt-1 w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500"
                      />
                      <span className="text-sm text-stone-700 font-medium group-hover:text-stone-900">Send me updates about our work</span>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.taxReceiptRequired}
                        onChange={(e) => setForm({ ...form, taxReceiptRequired: e.target.checked })}
                        className="mt-1 w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500"
                      />
                      <span className="text-sm text-stone-700 font-medium group-hover:text-stone-900">I need 80G tax receipt</span>
                    </label>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-stone-200">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.agreeToTerms}
                        onChange={(e) => setForm({ ...form, agreeToTerms: e.target.checked })}
                        className="mt-1 w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500"
                        required
                      />
                      <span className="text-sm text-stone-700 font-medium">
                        I agree to the <Link href="/legal/terms" className="text-saffron-600 underline font-bold hover:text-saffron-700">Terms & Conditions</Link> <span className="text-red-500">*</span>
                      </span>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.agreeToRefundPolicy}
                        onChange={(e) => setForm({ ...form, agreeToRefundPolicy: e.target.checked })}
                        className="mt-1 w-5 h-5 text-saffron-600 border-2 border-stone-300 rounded focus:ring-saffron-500"
                        required
                      />
                      <span className="text-sm text-stone-700 font-medium">
                        I have read the <Link href="/donate/refund-policy" className="text-saffron-600 underline font-bold hover:text-saffron-700">Refund Policy</Link> <span className="text-red-500">*</span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full text-lg py-4 bg-gradient-to-r from-saffron-600 to-orange-600 hover:from-saffron-700 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all"
                    loading={loading}
                    onClick={handleDonate}
                    disabled={
                      !finalAmount || 
                      !form.name || 
                      !form.email || 
                      !form.phone ||
                      !form.address ||
                      !form.city ||
                      !form.state ||
                      !form.pincode ||
                      !form.agreeToTerms ||
                      !form.agreeToRefundPolicy
                    }
                  >
                    <Heart className="w-5 h-5 mr-2 fill-white" />
                    Donate {finalAmount ? formatCurrency(finalAmount) : "Now"}
                  </Button>
                  
                  <div className="flex items-center justify-center gap-2 text-stone-500 text-xs mt-4">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span className="font-medium">Secure Payment • 80G Receipt • No Fees</span>
                  </div>

                  <Link 
                    href="/donate/refund-policy"
                    className="flex items-center justify-center gap-1 text-saffron-600 text-xs hover:underline mt-3 font-medium"
                  >
                    <FileText className="w-3 h-3" />
                    View Refund & Cancellation Policy
                  </Link>
                </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
