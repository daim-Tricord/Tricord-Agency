import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logoImg from "../assets/images/Untitled_design__1_-removebg-preview.png";
import { Menu, X, LogIn, LogOut, User as UserIcon, Lock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { id: "home", label: "Home", path: "/" },
    { id: "insights", label: "Insights", path: "/insights" },
    { id: "contact", label: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#e6dec9]/40 shadow-xs transition-all" id="main-header">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo - Preserved Exactly as requested */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-1.5 group cursor-pointer focus:outline-none"
          id="logo-btn"
        >
          <img
            src={logoImg}
            alt="Tricord Agency Logo"
            className="h-8 md:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-lg md:text-xl font-bold text-[#181512] tracking-tight group-hover:text-[#df7e44] transition-colors">
            Tricord Agency
          </span>
        </Link>

        {/* Center Navigation Links seamlessly in Header */}
        <nav className="hidden md:flex items-center gap-2" id="desktop-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `px-4 py-2 text-xs sm:text-sm font-medium tracking-wide rounded-lg transition-all duration-200 cursor-pointer focus:outline-none ${
                  isActive || currentPage === item.id
                    ? "bg-[#efe9dd]/60 text-[#df7e44] font-semibold"
                    : "text-[#50453c] hover:text-[#df7e44] hover:bg-[#FAF7F2]"
                }`
              }
              id={`nav-${item.id}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Button & Auth */}
        <div className="flex items-center gap-3">
          {user && (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 pl-3 pr-2 bg-[#F3ECE0]/80 border border-[#e6dec9] rounded-full hover:bg-[#efe9dd] transition-colors cursor-pointer"
                id="user-profile-menu-btn"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} className="w-6 h-6 rounded-full object-cover" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#df7e44] text-white flex items-center justify-center text-xs font-bold">
                    {user.displayName?.[0] || user.email?.[0] || "U"}
                  </div>
                )}
                <span className="text-xs font-medium text-[#181512] hidden lg:inline max-w-[100px] truncate">
                  {user.displayName?.split(" ")[0] || "Account"}
                </span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#e6dec9] py-2 z-50 text-left">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs font-bold text-[#181512] truncate">{user.displayName || "User"}</p>
                    <p className="text-[10px] text-[#8c7e73] truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/admin"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-[#df7e44] hover:bg-[#F3ECE0] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Admin Dashboard</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                      onNavigate("home");
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98] cursor-pointer"
            id="header-contact-btn"
          >
            Contact Us
          </Link>
          
          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#50453c] hover:text-[#df7e44] md:hidden cursor-pointer focus:outline-none hover:bg-[#F3ECE0] rounded-full transition-colors"
            id="mobile-menu-trigger"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            id="mobile-menu"
            className="md:hidden border-t border-[#e6dec9]/30 bg-[#FAF7F2] shadow-lg overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `w-full text-left py-2.5 px-4 text-sm font-medium rounded-full transition-colors ${
                      isActive || currentPage === item.id 
                        ? "text-[#df7e44] bg-[#efe9dd] font-semibold" 
                        : "text-[#50453c] hover:text-[#df7e44] hover:bg-[#f4efe4]"
                    }`
                  }
                  id={`mobile-nav-${item.id}`}
                >
                  {item.label}
                </NavLink>
              ))}
              {user && (
                <div className="pt-2 border-t border-[#e6dec9] flex flex-col gap-2">
                  <div className="px-4 py-2 bg-[#F3ECE0]/60 rounded-xl flex items-center gap-2">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || "User"} className="w-6 h-6 rounded-full object-cover" />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#df7e44] text-white flex items-center justify-center text-xs font-bold">
                        {user.displayName?.[0] || user.email?.[0] || "U"}
                      </div>
                    )}
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-[#181512] truncate">{user.displayName || "User"}</p>
                      <p className="text-[10px] text-[#8c7e73] truncate">{user.email}</p>
                    </div>
                  </div>
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-left py-2 px-4 text-xs font-medium text-[#df7e44] hover:bg-[#F3ECE0] rounded-full flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Admin Dashboard</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                      onNavigate("home");
                    }}
                    className="w-full text-left py-2 px-4 text-xs font-medium text-red-600 hover:bg-red-50 rounded-full flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full mt-2 text-center py-3 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-sm font-semibold rounded-full transition-colors shadow-sm block"
                id="mobile-contact-btn"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
