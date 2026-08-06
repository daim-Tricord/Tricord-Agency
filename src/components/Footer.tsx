import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../assets/images/Untitled_design__1_-removebg-preview.png";

interface FooterProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Footer({ currentPage, onNavigate }: FooterProps) {
  const handleCompanyClick = (sectionId: string) => {
    onNavigate("home");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <footer className="bg-[#131924] text-[#ece4db] py-16 px-6 border-t border-[#243044]" id="main-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        {/* Logo and About Section - Logo Preserved Exactly */}
        <div className="md:col-span-5 flex flex-col gap-6" id="footer-about">
          <Link
            to="/"
            className="flex items-center gap-1.5 cursor-pointer self-start focus:outline-none group"
            id="footer-logo-btn"
          >
            <img
              src={logoImg}
              alt="Tricord Agency Logo"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <span className="font-serif text-xl font-bold text-white tracking-tight group-hover:text-[#df7e44] transition-colors">
              Tricord Agency
            </span>
          </Link>
          
          <p className="text-sm text-[#9daec2] leading-relaxed max-w-sm">
            A family of companies serving digital, care, electrical, financial, and support needs — built on integrity.
          </p>
          
          <p className="text-xs text-[#df7e44] italic font-serif leading-relaxed mt-1">
            &quot;Every good gift is from above.&quot; — James 1:17
          </p>
        </div>

        {/* Site column */}
        <div className="md:col-span-2 flex flex-col gap-4" id="footer-site">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#df7e44] font-mono">
            Site
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-[#9daec2]">
            <li>
              <Link
                to="/"
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/insights"
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Insights
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Our Companies column */}
        <div className="md:col-span-2 flex flex-col gap-4" id="footer-companies">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#df7e44] font-mono">
            Our Companies
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-[#9daec2]">
            <li>
              <a
                href="#digital"
                onClick={(e) => {
                  e.preventDefault();
                  handleCompanyClick("our-companies-section");
                }}
                className="hover:text-white transition-colors"
              >
                Tricord Digital
              </a>
            </li>
            <li>
              <a
                href="#care"
                onClick={(e) => {
                  e.preventDefault();
                  handleCompanyClick("our-companies-section");
                }}
                className="hover:text-white transition-colors"
              >
                Tricord Care
              </a>
            </li>
            <li>
              <a
                href="#electrical"
                onClick={(e) => {
                  e.preventDefault();
                  handleCompanyClick("our-companies-section");
                }}
                className="hover:text-white transition-colors"
              >
                Tricord Electrical
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  handleCompanyClick("our-companies-section");
                }}
                className="hover:text-white transition-colors"
              >
                Tricord Services
              </a>
            </li>
            <li>
              <a
                href="#funds"
                onClick={(e) => {
                  e.preventDefault();
                  handleCompanyClick("our-companies-section");
                }}
                className="hover:text-white transition-colors"
              >
                Tricord Funds
              </a>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="md:col-span-3 flex flex-col gap-4" id="footer-contact">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#df7e44] font-mono">
            Contact
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-[#9daec2]">
            <li>
              <a href="mailto:hello@tricord.co" className="hover:text-white transition-colors">
                hello@tricord.co
              </a>
            </li>
            <li>
              <a href="tel:+15125550196" className="hover:text-white transition-colors">
                +1 (512) 555-0196
              </a>
            </li>
            <li className="text-sm">Round Rock, TX</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto border-t border-[#243044] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#7388a1]">
        <p>© 2026 Tricord Agency. All rights reserved.</p>
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#df7e44]">A FAMILY OF COMPANIES</p>
      </div>
    </footer>
  );
}
