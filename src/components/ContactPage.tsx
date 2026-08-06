import React, { useState } from "react";
import { Send, Check, Phone, Mail, MapPin } from "lucide-react";
import { saveInquiry } from "../lib/firebase";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "general",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const companiesList = [
    { id: "general", label: "General Inquiry / Corporate Holding" },
    { id: "digital", label: "Tricord Digital (Websites & Tech)" },
    { id: "care", label: "Tricord Care (Compassionate Support)" },
    { id: "electrical", label: "Tricord Electrical (Contracting)" },
    { id: "services", label: "Tricord Services (Business Support)" },
    { id: "funds", label: "Tricord Funds (Investment Stewardship)" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await saveInquiry({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: companiesList.find((c) => c.id === formData.company)?.label || formData.company,
        message: formData.message,
      });
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 100, behavior: "smooth" });
    } catch (error) {
      console.error("Failed to save inquiry to Firebase:", error);
      setIsSubmitting(false);
      setErrors((prev) => ({ ...prev, message: "Failed to send message. Please try again." }));
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      company: "general",
      message: "",
    });
    setIsSuccess(false);
  };

  return (
    <div className="py-10 md:py-16 px-6 max-w-6xl mx-auto text-left bg-[#FAF7F2]" id="contact-page">
      
      {/* Header Section */}
      <div className="text-center max-w-2xl mx-auto mb-12" id="contact-headline">
        <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono block mb-3">
          Contact Us
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#181512] leading-tight mb-3">
          We would be glad to hear from you.
        </h1>
        <p className="text-[#8c7e73] text-sm sm:text-base leading-relaxed">
          Reach our team directly, or use the form below and we will connect you with the right company.
        </p>
      </div>

      {/* Two Columns Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20" id="contact-grid">
        
        {/* Left Card: Direct Contact Details */}
        <div className="lg:col-span-5 bg-[#F8F5EE] border border-[#e6dec9] rounded-3xl p-8 flex flex-col gap-8 shadow-xs" id="contact-details">
          
          {/* Visit Us */}
          <div className="flex flex-col gap-1.5" id="detail-visit">
            <span className="text-[10px] font-bold tracking-wider text-[#df7e44] uppercase font-mono flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Visit Us
            </span>
            <h3 className="font-serif text-lg font-bold text-[#181512]">
              Tricord Agency
            </h3>
            <p className="text-xs sm:text-sm text-[#50453c] leading-relaxed">
              16921 Joe Barbee Dr Unit A<br />
              Round Rock, TX 78664
            </p>
          </div>

          {/* Call Us */}
          <div className="flex flex-col gap-1.5" id="detail-call">
            <span className="text-[10px] font-bold tracking-wider text-[#df7e44] uppercase font-mono flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Call Us
            </span>
            <h3 className="font-serif text-lg font-bold text-[#181512]">
              +1 (512) 555-0196
            </h3>
            <p className="text-xs text-[#8c7e73]">
              Monday – Friday, 8:00 AM – 6:00 PM (CST)
            </p>
          </div>

          {/* Email Us */}
          <div className="flex flex-col gap-1.5" id="detail-email">
            <span className="text-[10px] font-bold tracking-wider text-[#df7e44] uppercase font-mono flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Email Us
            </span>
            <a href="mailto:hello@tricord.co" className="font-serif text-lg font-bold text-[#181512] hover:text-[#df7e44] transition-colors">
              hello@tricord.co
            </a>
            <p className="text-xs text-[#8c7e73]">
              We respond within one business day.
            </p>
          </div>

          {/* Routing guide */}
          <div className="border-t border-[#e6dec9]/60 pt-6 mt-2 bg-white/60 p-4 rounded-2xl border" id="detail-routing-guide">
            <span className="text-[10px] font-bold tracking-wider text-[#df7e44] uppercase font-mono block mb-1">
              Looking for a Specific Company?
            </span>
            <p className="text-xs text-[#50453c] leading-normal">
              Select your company of interest in the dropdown menu to route your message directly to that executive team.
            </p>
          </div>

        </div>

        {/* Right Card: Interactive Form */}
        <div className="lg:col-span-7 bg-[#F8F5EE] border border-[#e6dec9] rounded-3xl p-8 sm:p-10 shadow-xs relative" id="contact-form-card">
          
          {isSuccess ? (
            <div className="py-12 text-center flex flex-col items-center gap-4 animate-fade-in" id="contact-success-state">
              <div className="w-12 h-12 rounded-full bg-[#df7e44]/15 border border-[#df7e44]/30 flex items-center justify-center text-[#df7e44]">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#181512]">
                Thank you for your message!
              </h2>
              <p className="text-xs sm:text-sm text-[#8c7e73] max-w-md">
                We have received your inquiry and routed it to the appropriate team. Someone from our staff will reach out to you shortly.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full shadow-sm cursor-pointer"
                id="send-another-btn"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" id="contact-form">
              <h2 className="font-serif text-xl font-bold text-[#181512] mb-1">
                Send a Message
              </h2>

              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#181512]" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Jane Doe"
                  className={`px-4 py-3 rounded-full bg-white border text-xs sm:text-sm text-[#181512] outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all ${
                    errors.fullName ? "border-red-500" : "border-[#e6dec9]"
                  }`}
                />
                {errors.fullName && (
                  <span className="text-[10px] text-red-600 font-medium">{errors.fullName}</span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#181512]" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="(512) 000-0000"
                  className="px-4 py-3 rounded-full bg-white border border-[#e6dec9] text-xs sm:text-sm text-[#181512] outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#181512]" htmlFor="email">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="jane@example.com"
                  className={`px-4 py-3 rounded-full bg-white border text-xs sm:text-sm text-[#181512] outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all ${
                    errors.email ? "border-red-500" : "border-[#e6dec9]"
                  }`}
                />
                {errors.email && (
                  <span className="text-[10px] text-red-600 font-medium">{errors.email}</span>
                )}
              </div>

              {/* Preferred Company */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#181512]" htmlFor="company">
                  Preferred Company
                </label>
                <select
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="px-4 py-3 rounded-full bg-white border border-[#e6dec9] text-xs sm:text-sm text-[#181512] outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all"
                >
                  {companiesList.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#181512]" htmlFor="message">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us how we can help you."
                  className={`px-4 py-3 rounded-2xl bg-white border text-xs sm:text-sm text-[#181512] outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all resize-none ${
                    errors.message ? "border-red-500" : "border-[#e6dec9]"
                  }`}
                />
                {errors.message && (
                  <span className="text-[10px] text-red-600 font-medium">{errors.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-200 shadow-sm cursor-pointer flex items-center justify-center gap-2 mt-2"
                id="form-submit-btn"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
