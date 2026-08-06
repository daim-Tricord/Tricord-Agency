import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  MapPin, 
  FileText, 
  Sprout, 
  Check, 
  ArrowRight, 
  Phone, 
  Mail, 
  Building2, 
  Send,
  BookOpen
} from "lucide-react";
import InstitutionalCtaBanner from "./InstitutionalCtaBanner";
import FaqSection from "./FaqSection";

function OrbitalEcosystemMap() {
  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[520px] aspect-square mx-auto flex items-center justify-center p-4">
      {/* Outer Glow & Card Container */}
      <div className="absolute inset-0 bg-[#FAF4E8]/80 rounded-[2.5rem] border border-[#e6dec9] shadow-sm pointer-events-none" />

      {/* SVG Connecting Lines & Rings */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
      >
        {/* Outer Orbital Orbit Ring */}
        <circle
          cx="250"
          cy="250"
          r="160"
          fill="none"
          stroke="#DF7E44"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity="0.35"
        />

        {/* Inner Pulse Ring */}
        <circle
          cx="250"
          cy="250"
          r="105"
          fill="none"
          stroke="#182130"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.25"
        />

        {/* 7 Radiating Spokes with animated pathLength */}
        {/* Spoke 1: Digital (Top) */}
        <motion.line
          x1="250"
          y1="250"
          x2="250"
          y2="90"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        />

        {/* Spoke 2: Care (Top Right) */}
        <motion.line
          x1="250"
          y1="250"
          x2="375"
          y2="150"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        />

        {/* Spoke 3: Care Travel (Right) */}
        <motion.line
          x1="250"
          y1="250"
          x2="406"
          y2="286"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        />

        {/* Spoke 4: Insurance (Bottom Right) */}
        <motion.line
          x1="250"
          y1="250"
          x2="319"
          y2="394"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        />

        {/* Spoke 5: Electrical (Bottom Left) */}
        <motion.line
          x1="250"
          y1="250"
          x2="181"
          y2="394"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        />

        {/* Spoke 6: Services (Left) */}
        <motion.line
          x1="250"
          y1="250"
          x2="94"
          y2="286"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        />

        {/* Spoke 7: Funds (Top Left) */}
        <motion.line
          x1="250"
          y1="250"
          x2="125"
          y2="150"
          stroke="#DF7E44"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        />
      </svg>

      {/* CENTER HUB - TRICORD AGENCY */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#182130] text-[#FAF7F2] border-4 border-[#DF7E44] flex flex-col items-center justify-center p-2 sm:p-3 text-center shadow-2xl relative"
        >
          {/* Subtle radiating aura ring */}
          <div className="absolute -inset-1.5 rounded-full border border-[#DF7E44]/40 animate-ping pointer-events-none" />
          
          <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-widest uppercase text-[#DF7E44] mb-0.5">
            PARENT AGENCY
          </span>
          <span className="font-serif text-xs sm:text-base font-bold text-[#FAF7F2] leading-tight">
            Tricord<br />Agency
          </span>
        </motion.div>
      </div>

      {/* 7 OUTER COMPANY CIRCLES - ANCHOR LINKS */}

      {/* TRICORD DIGITAL - TOP */}
      {/* PASTE_DIGITAL_URL_HERE */}
      <a
        href="<!-- PASTE_DIGITAL_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[18%] left-[50%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Digital"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1.5 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11.5px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Digital
          </span>
        </div>
      </a>

      {/* TRICORD CARE - TOP RIGHT */}
      {/* PASTE_CARE_URL_HERE */}
      <a
        href="<!-- PASTE_CARE_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[30%] left-[75%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Care"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1.5 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11.5px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Care
          </span>
        </div>
      </a>

      {/* TRICORD CARE TRAVEL - RIGHT */}
      {/* PASTE_CARE_TRAVEL_URL_HERE */}
      <a
        href="<!-- PASTE_CARE_TRAVEL_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[57.2%] left-[81.2%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Care Travel"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Care<br />Travel
          </span>
        </div>
      </a>

      {/* TRICORD INSURANCE - BOTTOM RIGHT */}
      {/* PASTE_INSURANCE_URL_HERE */}
      <a
        href="<!-- PASTE_INSURANCE_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[78.8%] left-[63.8%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Insurance"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Insurance
          </span>
        </div>
      </a>

      {/* TRICORD ELECTRICAL - BOTTOM LEFT */}
      {/* PASTE_ELECTRICAL_URL_HERE */}
      <a
        href="<!-- PASTE_ELECTRICAL_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[78.8%] left-[36.2%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Electrical"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Electrical
          </span>
        </div>
      </a>

      {/* TRICORD SERVICES - LEFT */}
      {/* PASTE_SERVICES_URL_HERE */}
      <a
        href="<!-- PASTE_SERVICES_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[57.2%] left-[18.8%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Services"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Services
          </span>
        </div>
      </a>

      {/* TRICORD FUNDS - TOP LEFT */}
      {/* PASTE_FUNDS_URL_HERE */}
      <a
        href="<!-- PASTE_FUNDS_URL_HERE -->"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-[30%] left-[25%] -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
        title="Tricord Funds"
      >
        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white border-2 border-[#e6dec9] group-hover:border-[#DF7E44] flex flex-col items-center justify-center p-1 text-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 active:scale-95">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors leading-tight">
            Tricord<br />Funds
          </span>
        </div>
      </a>
    </div>
  );
}

interface CompanyDetails {
  id: string;
  number: string;
  badge: string;
  name: string;
  description: string;
  bullets: string[];
  websiteUrl: string;
  isSubCompany?: boolean;
  parentId?: string;
}

const COMPANY_TAB_DATA: CompanyDetails[] = [
  {
    id: "digital",
    number: "01",
    badge: "WEBSITES & TECHNOLOGY",
    name: "Tricord Digital",
    description: "Websites, branding, and technology support that help small businesses grow online — from first launch through ongoing maintenance.",
    bullets: [
      "Website design, hosting, and upkeep",
      "Branding and marketing materials",
      "Ongoing technical support"
    ],
    websiteUrl: "https://digital.tricord.co"
  },
  {
    id: "care",
    number: "02",
    badge: "COMPASSIONATE SUPPORT",
    name: "Tricord Care",
    description: "Compassionate home care, elder care support, and family assistance tailored to individual needs.",
    bullets: [
      "Personalized home and companion care",
      "Support for daily living activities",
      "Trusted, compassionate professionals"
    ],
    websiteUrl: "https://care.tricord.co"
  },
  {
    id: "care-travel",
    number: "02a",
    badge: "COMPASSIONATE TRAVEL",
    name: "Tricord Care Travel",
    description: "Specialized non-medical travel companions and escorts, ensuring comfortable, dignified journeys for seniors and individuals requiring dedicated support.",
    bullets: [
      "Custom accompanied itineraries and airport assistance",
      "Mobility assistance and luggage coordination",
      "Compassionate, dedicated care throughout the journey"
    ],
    websiteUrl: "https://care-travel.tricord.co",
    isSubCompany: true,
    parentId: "care"
  },
  {
    id: "care-insurance",
    number: "02b",
    badge: "CARE COVERAGE ADVISORY",
    name: "Tricord Insurance",
    description: "Personalized care insurance advisory services, helping families understand Medicare, navigate healthcare coverage options, and manage long-term care plans.",
    bullets: [
      "Expert assistance with Medicare & healthcare choices",
      "Long-term care and nursing home cost planning",
      "Clear, honest advice with absolute transparency"
    ],
    websiteUrl: "https://care-insurance.tricord.co",
    isSubCompany: true,
    parentId: "care"
  },
  {
    id: "electrical",
    number: "03",
    badge: "ELECTRICAL CONTRACTING",
    name: "Tricord Electrical",
    description: "Professional, safe, and reliable electrical contracting, installations, and repairs built on honesty and quality craftsmanship.",
    bullets: [
      "Residential and commercial installations",
      "Safety audits, diagnostics, and repairs",
      "Energy-efficient modern upgrades"
    ],
    websiteUrl: "https://electrical.tricord.co"
  },
  {
    id: "services",
    number: "04",
    badge: "BUSINESS SUPPORT",
    name: "Tricord Services",
    description: "Dependable administrative, bookkeeping, and back-office support that streamlines operations for small businesses and our partner network.",
    bullets: [
      "Professional administrative assistance",
      "Reliable bookkeeping and accounting support",
      "Efficient workflow and systems setup"
    ],
    websiteUrl: "https://services.tricord.co"
  },
  {
    id: "funds",
    number: "05",
    badge: "INVESTMENT STEWARDSHIP",
    name: "Tricord Funds",
    description: "Steady, conservative investment management and long-term financial planning guided by patience, wisdom, and moral responsibility.",
    bullets: [
      "Conservative, values-aligned portfolios",
      "Focus on sustainable, long-term growth",
      "Transparent, plain-language reporting"
    ],
    websiteUrl: "https://funds.tricord.co"
  }
];

const COMPANY_COLORS: Record<string, { primary: string; secondary: string }> = {
  digital: {
    primary: "#2B4C80", // Refined Deep Navy/Blue
    secondary: "#5C82C1"
  },
  care: {
    primary: "#1C3C5E", // Rich Indigo Navy
    secondary: "#6FA5DB"
  },
  "care-travel": {
    primary: "#007A94", // Deep Teal
    secondary: "#75C4D6"
  },
  "care-insurance": {
    primary: "#D19C2B", // Warm Gold
    secondary: "#F4D27B"
  },
  electrical: {
    primary: "#df7e44", // Terracotta Orange
    secondary: "#f1a070"
  },
  services: {
    primary: "#8C5431", // Warm Terracotta Earth
    secondary: "#d9976c"
  },
  funds: {
    primary: "#2A663F", // Deep Forest/Apple Green
    secondary: "#78C290"
  }
};

interface HomePageProps {
  onNavigate: (page: string, postId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<string>("digital");

  // Contact Form state inside Homepage Section 5
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "general",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormSuccess, setIsFormSuccess] = useState(false);

  const selectedCompany = COMPANY_TAB_DATA.find((c) => c.id === activeTab) || COMPANY_TAB_DATA[0];
  const selectedCompanyColors = COMPANY_COLORS[selectedCompany.id] || { primary: "#df7e44", secondary: "#f1a070" };
  const isSelectedGold = selectedCompany.id === "care-insurance";

  const handleVisitWebsite = (companyName: string, e: React.MouseEvent) => {
    e.preventDefault();
    alert(`You are navigating to the official website of ${companyName}. (This external site is simulated for the preview)`);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) errors.message = "Message cannot be empty";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsFormSuccess(true);
    }, 1000);
  };

  return (
    <div className="relative bg-[#FAF7F2] text-[#181512]" id="home-page">
      
      {/* 1. HERO SECTION WITH IMAGE & BADGE CARD */}
      <section className="relative px-6 py-12 md:py-20 max-w-7xl mx-auto" id="hero-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            <div className="inline-flex items-center mb-4">
              <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono">
                A Family of Companies
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#181512] leading-[1.12] tracking-tight mb-6">
              Family of Trusted Companies.{" "}
              <span className="italic text-[#df7e44] font-medium">One</span>{" "}
              shared commitment to integrity.
            </h1>

            <p className="text-[#50453c] text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-sans">
              Tricord Agency is the parent company behind five businesses serving families and
              organizations in digital services, compassionate care, electrical contracting, financial stewardship,
              and administrative support.
            </p>

            {/* Pill Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => {
                  document.getElementById("our-companies-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white font-semibold rounded-full shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer text-xs sm:text-sm tracking-wide gap-2 group"
                id="hero-view-companies"
              >
                <span>View Our Companies</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#FAF7F2] hover:bg-[#efe9dd] border border-[#e6dec9] text-[#181512] font-semibold rounded-full transition-all duration-200 cursor-pointer text-xs sm:text-sm tracking-wide shadow-2xs"
                id="hero-contact-us"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Hero: Fixed Orbital Ecosystem Map */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <OrbitalEcosystemMap />
          </div>

        </div>
      </section>


      {/* 2. OUR COMPANIES SECTION (Interactive Tab View) */}
      <section className="py-12 md:py-20 px-6 border-t border-[#e6dec9]/40 bg-[#FAF7F2]" id="our-companies-section">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-left max-w-2xl mb-10">
            <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono block mb-2">
              Our Companies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181512] mb-3">
              What each company does, in plain terms.
            </h2>
            <p className="text-[#8c7e73] text-sm sm:text-base leading-relaxed">
              Every Tricord Agency company operates on its own, with its own team and its own website. Select a company to learn more.
            </p>
          </div>

          {/* Interactive Company Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#e6dec9] bg-white rounded-3xl overflow-hidden shadow-sm" id="companies-interactive-container">
            
            {/* Left Column: Company List Tabs */}
            <div className="col-span-1 lg:col-span-5 flex flex-col divide-y divide-[#e6dec9]/30 bg-[#FAF7F2] border-b lg:border-b-0 lg:border-r border-[#e6dec9]" id="companies-tabs-list">
              {COMPANY_TAB_DATA.filter((c) => !c.isSubCompany).map((company) => {
                const isParentActive = activeTab === company.id || 
                  (company.id === "care" && (activeTab === "care-travel" || activeTab === "care-insurance"));
                const companyColors = COMPANY_COLORS[company.id] || { primary: "#df7e44", secondary: "#cc6c34" };

                return (
                  <div key={company.id} className="flex flex-col">
                    <button
                      onClick={() => setActiveTab(company.id)}
                      className={`group flex items-start gap-4 px-6 py-5 sm:px-8 sm:py-6 text-left transition-all relative cursor-pointer focus:outline-none w-full ${
                        isParentActive ? "shadow-inner" : "hover:bg-[#F3ECE0]/50"
                      }`}
                      style={{
                        backgroundColor: isParentActive ? companyColors.primary : undefined,
                      }}
                      id={`tab-btn-${company.id}`}
                    >
                      {/* Number */}
                      <span 
                        className="font-mono text-xs sm:text-sm font-bold pt-0.5 transition-colors"
                        style={{ color: isParentActive ? "#ffffffb3" : "#8c7e73" }}
                      >
                        {company.number}
                      </span>

                      <div className="flex flex-col">
                        <span 
                          className="font-serif text-base sm:text-lg font-bold transition-colors"
                          style={{ color: isParentActive ? "#ffffff" : "#181512" }}
                        >
                          {company.name}
                        </span>
                        <span 
                          className="text-[10px] tracking-wider font-mono font-bold uppercase mt-1 transition-colors"
                          style={{ color: isParentActive ? "#ffffff99" : "#8c7e73" }}
                        >
                          {company.badge}
                        </span>
                      </div>
                    </button>

                    {/* Care Sub-companies toggle list if Care is active */}
                    {company.id === "care" && isParentActive && (
                      <div className="bg-[#FAF7F2] border-t border-b border-[#e6dec9]/40 px-6 sm:px-8 py-4 flex flex-col gap-3 text-left">
                        {COMPANY_TAB_DATA.filter((sub) => sub.parentId === "care").map((sub) => {
                          const isSubActive = activeTab === sub.id;
                          const subColors = COMPANY_COLORS[sub.id] || { primary: "#df7e44", secondary: "#cc6c34" };
                          return (
                            <button
                              key={sub.id}
                              onClick={() => setActiveTab(sub.id)}
                              className={`flex items-center gap-3.5 text-left transition-all cursor-pointer focus:outline-none py-3.5 px-5 rounded-2xl w-full border ${
                                isSubActive 
                                  ? "shadow-sm border-transparent" 
                                  : "border-[#e6dec9]/80 bg-white hover:bg-[#F3ECE0]/60"
                              }`}
                              style={{
                                backgroundColor: isSubActive ? subColors.primary : undefined
                              }}
                              id={`tab-btn-${sub.id}`}
                            >
                              <span className="font-mono text-base font-bold"
                                    style={{ color: isSubActive ? (sub.id === 'care-insurance' ? '#181512' : '#ffffff') : '#df7e44' }}>•</span>
                              <div className="flex flex-col">
                                <span className="font-serif text-sm sm:text-base font-bold leading-snug"
                                      style={{ color: isSubActive ? (sub.id === 'care-insurance' ? '#181512' : '#ffffff') : '#181512' }}>
                                  {sub.name}
                                </span>
                                <span className="text-[10px] sm:text-[11px] tracking-wider font-mono font-bold uppercase mt-0.5"
                                      style={{ color: isSubActive ? (sub.id === 'care-insurance' ? '#332b24' : '#ffffffcc') : '#8c7e73' }}>
                                  {sub.badge}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Display Active Company Details Card */}
            <div 
              className="col-span-1 lg:col-span-7 p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between min-h-[460px] transition-colors duration-500" 
              id="company-detail-panel"
              style={{ backgroundColor: selectedCompanyColors.primary }}
            >
              {/* Soft decorative background shape */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 right-[-80px] w-80 h-80 rounded-full pointer-events-none z-0 transition-all duration-500"
                style={{ backgroundColor: `${selectedCompanyColors.secondary}25` }} 
              />

              {/* Main Info */}
              <div className="relative z-10 text-left flex flex-col">
                <span 
                  className="text-xs font-bold tracking-widest uppercase font-mono mb-3 block"
                  style={{ color: isSelectedGold ? "#50453c" : "#ffffffb3" }}
                >
                  {selectedCompany.badge}
                </span>

                <h3 
                  className="font-serif text-3xl sm:text-4xl font-bold mb-5"
                  style={{ color: isSelectedGold ? "#181512" : "#ffffff" }}
                >
                  {selectedCompany.name}
                </h3>

                <p 
                  className="text-sm sm:text-base leading-relaxed mb-8 max-w-xl font-sans"
                  style={{ color: isSelectedGold ? "#332b24" : "#ffffffd9" }}
                >
                  {selectedCompany.description}
                </p>

                {/* Bullets with Check Icons */}
                <ul className="flex flex-col gap-3.5 mb-10 text-sm sm:text-base font-sans">
                  {selectedCompany.bullets.map((bullet, idx) => (
                    <li 
                      key={idx} 
                      className="flex items-start gap-3"
                      style={{ color: isSelectedGold ? "#2c2520" : "#ffffffd9" }}
                    >
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: isSelectedGold ? "#181512" : "rgba(255,255,255,0.2)",
                          color: "#ffffff"
                        }}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Action Button */}
              <div className="relative z-10 self-start">
                <a
                  href={selectedCompany.websiteUrl}
                  onClick={(e) => handleVisitWebsite(selectedCompany.name, e)}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm active:scale-[0.98] cursor-pointer gap-2"
                  id={`cta-btn-${selectedCompany.id}`}
                  style={{
                    backgroundColor: isSelectedGold ? "#181512" : "#ffffff",
                    color: isSelectedGold ? "#ffffff" : selectedCompanyColors.primary
                  }}
                >
                  <span>Visit {selectedCompany.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. OUR GUIDING CONVICTIONS SECTION */}
      <section className="py-16 md:py-24 px-6 bg-[#FAF7F2] border-t border-[#e6dec9]/40" id="guiding-convictions-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-left mb-12 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#DF7E44] uppercase font-mono block mb-2">
              Our Core Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#182130] leading-tight">
              Our Guiding Convictions
            </h2>
            <p className="text-[#50453c] text-sm sm:text-base mt-3 leading-relaxed font-sans">
              Grounded in Christian stewardship and faith-driven leadership, our convictions define how we govern our companies, serve our teams, and honor our commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="convictions-grid">
            
            {[
              {
                number: "01",
                title: "Faith-Grounded Stewardship",
                description: "We view every enterprise, relationship, and resource entrusted to us as a sacred trust. Our decisions prioritize long-term faithfulness over short-term expediency."
              },
              {
                number: "02",
                title: "Uncompromising Integrity",
                description: "Truthfulness, honor, and accountability govern every contract and conversation. We uphold unwavering ethical standards across all five operating companies."
              },
              {
                number: "03",
                title: "Servant Leadership",
                description: "Following Christ's example, we lead by serving—putting the genuine needs of our employees, clients, and local communities at the heart of our vision."
              },
              {
                number: "04",
                title: "Generational Horizon",
                description: "We measure true success across decades and generations, building enduring value, relational trust, and communal impact that outlasts quarterly reports."
              }
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
                className="bg-white shadow-[0_8px_30px_rgba(24,33,48,0.02)] p-8 rounded-2xl flex flex-col text-left relative overflow-hidden border-t-2 border-transparent hover:border-[#DF7E44] transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#DF7E44] tracking-widest">
                    {item.number}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#DF7E44]/30 group-hover:bg-[#DF7E44] group-hover:scale-125 transition-all duration-300" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#182130] mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#50453c] leading-relaxed font-sans">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>


      {/* 4. OUR FOUNDATION SECTION (Dedicated Institutional Core Value Block) */}
      <section className="w-full bg-[#182130] py-24 lg:py-32 px-6 sm:px-10 lg:px-16 text-[#FAF7F2] relative overflow-hidden" id="our-foundation-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
          
          {/* Left Column: Heading, Sub-heading & Stylized Accent Frame */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#DF7E44]" />
              <span className="text-xs font-bold tracking-[0.25em] text-[#DF7E44] uppercase font-mono">
                Our Foundation
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F2] leading-[1.15] mb-6">
              Built on Trust, Integrity & Stewardship.
            </h2>

            {/* Minimal Vector Graphic & Stylized Accent Frame */}
            <div className="pt-6 mt-2 border-t border-[#DF7E44]/30 flex flex-col space-y-2 group">
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-5 h-5 text-[#DF7E44] shrink-0 transform group-hover:scale-110 transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18M4 18h16M6 18V6M18 18V6M10 18V6M14 18V6M4 6h16M2 3h20" />
                </svg>
                <span className="text-xs font-mono text-[#DF7E44] font-bold uppercase tracking-wider">
                  Core Commitment
                </span>
              </div>
              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                A permanent, unyielding standard across all five enterprises.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Institutional Statement & Mission Text */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col text-left space-y-6"
          >
            <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#FAF7F2] leading-relaxed font-normal">
              At Tricord Agency, our foundation is built on more than corporate strategy—it is rooted in Christian stewardship, uncompromising integrity, and an enduring commitment to faith-driven leadership.
            </p>

            <div className="w-20 h-[1.5px] bg-[#DF7E44]/50 my-1" />

            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed font-sans">
              We believe true business excellence comes from serving with honor, governing with complete transparency, and creating generational value. Across every sector we operate in, we hold ourselves accountable to a higher standard of moral responsibility, relational trust, and community service.
            </p>

            {/* Scripture Anchor Card */}
            <div className="mt-4 p-6 sm:p-7 rounded-2xl bg-[#131b28] border border-[#DF7E44]/25 flex flex-col space-y-2">
              <blockquote className="font-serif text-base sm:text-lg italic text-[#FAF7F2]/90 leading-relaxed">
                &ldquo;Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.&rdquo;
              </blockquote>
              <cite className="not-italic text-xs font-mono font-bold text-[#DF7E44] uppercase tracking-widest pt-1">
                — Colossians 3:23
              </cite>
            </div>
          </motion.div>

        </div>
      </section>


      {/* 5. INSIGHTS EDITORIAL TEASER GATEWAY */}
      <section className="py-24 px-6 md:px-16 bg-[#FAF7F2] border-t border-[#e6dec9]/40 w-full" id="home-insights-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (Text & Action) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col text-left"
          >
            <span className="text-xs font-bold font-mono uppercase tracking-widest text-[#DF7E44] block mb-4">
              THOUGHTS & PERSPECTIVES
            </span>

            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-[#182130] leading-tight mb-6">
              Intellectual Foundations for Strategic Growth.
            </h2>

            <p className="text-slate-600 text-lg leading-loose mb-8 max-w-xl font-sans">
              Explore our collected insights on capital stewardship, enterprise technology, and faith-driven leadership built to guide modern commercial ecosystems.
            </p>

            <div>
              <button
                onClick={() => onNavigate("insights", "blog")}
                className="bg-[#DF7E44] hover:bg-[#c96c34] text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-md inline-flex items-center gap-2 hover:scale-[1.02] hover:shadow-lg active:scale-[0.97] group cursor-pointer text-base tracking-wide"
                id="explore-insights-teaser-btn"
              >
                <span>Explore the Insights Page</span>
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 inline-block">
                  →
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Column (Visual Graphic Framing - Asymmetric Multilayer Layered Stack) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Relative Container Panel Frame */}
            <div 
              onClick={() => onNavigate("insights", "blog")}
              className="relative w-full max-w-lg min-h-[420px] sm:min-h-[450px] mx-auto group cursor-pointer"
            >
              {/* Background Card 3 (Furthest Back) */}
              <div className="absolute inset-0 rounded-2xl bg-[#182130] rotate-3 translate-x-4 -translate-y-4 opacity-30 group-hover:rotate-6 group-hover:translate-x-6 group-hover:-translate-y-6 transition-all duration-500 ease-out pointer-events-none" />

              {/* Middle Card 2 (Slightly Forward) */}
              <div className="absolute inset-0 rounded-2xl bg-white border border-slate-200/80 rotate-1 translate-x-2 -translate-y-2 opacity-60 group-hover:rotate-3 group-hover:translate-x-3 group-hover:-translate-y-3 transition-all duration-500 ease-out pointer-events-none" />

              {/* Primary Foreground Card 1 (Main Interactive Canvas) */}
              <div 
                id="home-insights-foreground-card"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate("insights", "blog");
                }}
                className="relative z-10 rounded-2xl bg-white shadow-[0_25px_60px_-15px_rgba(24,33,48,0.06)] border border-slate-200/50 p-8 sm:p-10 transition-all duration-500 ease-out group-hover:-translate-y-2 text-left flex flex-col justify-between min-h-[400px] sm:min-h-[430px] cursor-pointer"
              >
                <div>
                  {/* Category Header Tag */}
                  <span className="text-[#DF7E44] text-xs font-bold tracking-widest uppercase block mb-4 font-mono">
                    CAPITAL & STEWARDSHIP
                  </span>

                  {/* Main Title */}
                  <h3 className="font-serif text-2xl font-bold text-[#182130] leading-snug group-hover:text-[#DF7E44] transition-colors duration-300">
                    The Fiduciary Duty of Stewardship in Modern Commerce
                  </h3>

                  {/* Description Copy */}
                  <p className="text-slate-500 text-sm leading-relaxed mt-3 font-sans">
                    An examination of how Christian convictions, long-term capital horizons, and sovereign digital systems fortify traditional enterprises against market volatility.
                  </p>
                </div>

                {/* Footer Action Link */}
                <div className="flex justify-end pt-8 mt-auto">
                  <span className="inline-flex items-center gap-1.5 text-[#DF7E44] font-bold text-sm tracking-wide font-sans">
                    <span>Read Essay</span>
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 inline-block">
                      →
                    </span>
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <FaqSection onContactClick={() => onNavigate("contact")} />

      {/* Global Institutional CTA Banner */}
      <InstitutionalCtaBanner onNavigate={onNavigate} />

    </div>
  );
}
