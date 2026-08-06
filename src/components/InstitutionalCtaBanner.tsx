import React from "react";
import { useNavigate } from "react-router-dom";

interface InstitutionalCtaBannerProps {
  onNavigate?: (page: string) => void;
  buttonText?: string;
  headline?: string;
}

export default function InstitutionalCtaBanner({
  onNavigate,
  buttonText = "Align Your Enterprise →",
  headline = "Let's Build Something Built to Last.",
}: InstitutionalCtaBannerProps) {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onNavigate) {
      onNavigate("contact");
    } else {
      navigate("/contact");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#182130] py-24 px-6 md:px-16" id="institutional-cta-banner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 items-center gap-12">
        {/* Left Column Container (Span 2) */}
        <div className="lg:col-span-2 text-left">
          <span className="text-xs font-mono font-bold tracking-widest text-[#DF7E44] uppercase block mb-3">
            Institutional Covenant
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-[#FAF7F2] leading-tight">
            {headline}
          </h2>
        </div>

        {/* Right Column Container (Span 1) */}
        <div className="lg:col-span-1 flex lg:justify-end">
          <button
            onClick={handleAction}
            className="bg-[#DF7E44] hover:bg-[#c96c34] text-white px-8 py-4 rounded-xl text-base font-bold tracking-wide shadow-lg inline-flex items-center gap-3 transition-all duration-300 ease-out hover:scale-[1.03] active:scale-[0.97] group cursor-pointer"
            id="cta-align-enterprise-btn"
          >
            <span>{buttonText.replace(" →", "").replace("→", "")}</span>
            <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 inline-block">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
