import React, { useState } from "react";
import { Check, Send, Award, ShieldCheck, DollarSign, Clock } from "lucide-react";
import { WholesaleQuoteRequest } from "../types";

interface WholesaleFormProps {
  onSubmitSuccess: (quote: WholesaleQuoteRequest) => void;
}

export default function WholesaleForm({ onSubmitSuccess }: WholesaleFormProps) {
  const [formData, setFormData] = useState({
    businessName: "",
    contactPerson: "",
    phone: "",
    email: "",
    location: "",
    businessType: "Salon",
    productsInterested: [] as string[],
    expectedVolume: "Under $1,000",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const businessTypes = ["Beauty Shop", "Salon", "Spa", "Supermarket", "Online Seller", "Other"];
  const productCategories = ["Makeup", "Skincare", "Hair Care", "Fragrance", "Body Care", "Beauty Tools"];
  const volumes = ["Under $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "$10,000+"];

  const handleCategoryToggle = (category: string) => {
    setFormData(prev => {
      const current = [...prev.productsInterested];
      const index = current.indexOf(category);
      if (index > -1) {
        current.splice(index, 1);
      } else {
        current.push(category);
      }
      return { ...prev, productsInterested: current };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessName || !formData.contactPerson || !formData.email || !formData.phone) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      const request: WholesaleQuoteRequest = {
        id: "WSQ-" + Math.floor(Math.random() * 90000 + 10000),
        businessName: formData.businessName,
        contactPerson: formData.contactPerson,
        phone: formData.phone,
        email: formData.email,
        location: formData.location,
        businessType: formData.businessType,
        productsInterested: formData.productsInterested,
        expectedVolume: formData.expectedVolume,
        message: formData.message,
        status: "Pending",
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      };

      onSubmitSuccess(request);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="bg-white border-2 border-[#D4AF37] p-8 text-center max-w-xl mx-auto my-12 animate-fadeIn">
        <div className="w-16 h-16 bg-[#FAF7F2] rounded-full border border-[#D4AF37] flex items-center justify-center mx-auto mb-6">
          <Check className="h-8 w-8 text-[#D4AF37]" />
        </div>
        <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] block mb-2">Registration Received</span>
        <h3 className="text-2xl font-serif mb-4 font-medium">Thank You for Your Partnership Inquire</h3>
        <p className="text-sm text-[#6B6661] leading-relaxed mb-6">
          Your wholesale registration form has been received and flagged for priority review. A dedicated Account Manager will review your details and contact you via email & phone with your customized wholesale pricing sheet within 2-4 business hours.
        </p>
        <div className="bg-[#FAF7F2] border border-[#EAE6DF] p-4 text-left rounded-sm mb-6 font-mono text-[11px] text-[#2D2926] space-y-1.5">
          <div><span className="font-bold text-[#6B6661]">Business:</span> {formData.businessName}</div>
          <div><span className="font-bold text-[#6B6661]">Representative:</span> {formData.contactPerson}</div>
          <div><span className="font-bold text-[#6B6661]">Assigned Status:</span> <span className="text-[#D4AF37] font-bold">Priority Pending Review</span></div>
          <div><span className="font-bold text-[#6B6661]">Contact Channels:</span> {formData.phone} | {formData.email}</div>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="bg-black text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors cursor-pointer"
        >
          Submit Another Inquire
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] border border-[#EAE6DF] p-6 sm:p-10 max-w-3xl mx-auto relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full border border-[#D4AF37]/10 -translate-y-1/2 translate-x-1/2 flex items-center justify-center"></div>
      
      <div className="mb-8">
        <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Direct Bulk Application</span>
        <h3 className="text-2xl font-serif font-medium">Wholesale Registration Form</h3>
        <p className="text-xs text-[#6B6661] mt-1 leading-relaxed">
          Unlock wholesale prices directly. Complete this quick application, and gain access to authentic global cosmetics up to 45% off retail.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Company & Rep */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
              Business / Shop Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sterling Beauty Boutique"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
              Contact Person *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Amanda Sterling"
              value={formData.contactPerson}
              onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black"
            />
          </div>
        </div>

        {/* Row 2: Phone & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. +1 (555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. purchase@sterlingbeauty.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black"
            />
          </div>
        </div>

        {/* Row 3: Location */}
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
            Business Location / Shipping Address *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. 104 Prestige Way, Manhattan, NY 10012"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black"
          />
        </div>

        {/* Row 4: Business Type (Select pills) */}
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-3">
            Business Type
          </label>
          <div className="flex flex-wrap gap-2">
            {businessTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, businessType: type })}
                className={`text-[10px] font-bold uppercase tracking-wider px-4 py-2 border rounded-full transition-colors cursor-pointer ${
                  formData.businessType === type
                    ? "bg-[#2D2926] text-[#FCFBF8] border-[#2D2926]"
                    : "bg-white text-[#6B6661] border-[#EAE6DF] hover:border-[#D4AF37]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Row 5: Products Interested In (Multiple checkbox pills) */}
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-3">
            Brands / Categories of Interest
          </label>
          <div className="flex flex-wrap gap-2">
            {productCategories.map((category) => {
              const selected = formData.productsInterested.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryToggle(category)}
                  className={`text-[10px] font-bold uppercase tracking-wider px-4 py-2 border rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                    selected
                      ? "bg-[#D4AF37] text-white border-[#D4AF37]"
                      : "bg-white text-[#6B6661] border-[#EAE6DF] hover:border-[#D4AF37]"
                  }`}
                >
                  {selected && <Check className="h-3 w-3" />}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 6: Expected Monthly Volume */}
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-3">
            Expected Monthly Buying Volume (USD)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {volumes.map((vol) => (
              <button
                key={vol}
                type="button"
                onClick={() => setFormData({ ...formData, expectedVolume: vol })}
                className={`text-[10px] font-bold uppercase tracking-wider p-3 border text-center rounded-sm transition-colors cursor-pointer ${
                  formData.expectedVolume === vol
                    ? "bg-black text-white border-black"
                    : "bg-white text-[#6B6661] border-[#EAE6DF] hover:border-[#D4AF37]"
                }`}
              >
                {vol}
              </button>
            ))}
          </div>
        </div>

        {/* Row 7: Additional Notes */}
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
            Additional Requirements or Specific Brands Needed
          </label>
          <textarea
            rows={4}
            placeholder="e.g. We require bi-weekly supply of CeraVe cleansers (approx 200 units) and Maybelline foundation assortments..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-white text-xs border border-[#EAE6DF] rounded-sm px-4 py-3 focus:outline-none focus:border-[#D4AF37] text-black resize-none"
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black hover:bg-[#D4AF37] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Clock className="h-4 w-4 animate-spin text-[#D4AF37]" />
              Processing Priority Account...
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              Submit Wholesale Application
            </>
          )}
        </button>
      </form>
    </div>
  );
}
