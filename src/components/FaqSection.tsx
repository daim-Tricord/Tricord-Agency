import React, { useState, useEffect } from 'react';
import { ChevronDown, Search, HelpCircle, MessageSquare, ArrowRight } from 'lucide-react';
import { fetchFirestoreFaqs, FaqItem, DEFAULT_FAQS } from '../lib/firebase';

interface FaqSectionProps {
  onContactClick?: () => void;
  title?: string;
  subtitle?: string;
  className?: string;
  customItems?: FaqItem[];
  hideHeader?: boolean;
}

export function FaqSection({ 
  onContactClick, 
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our family of companies, services, and article publishing.",
  className = "",
  customItems,
  hideHeader = false
}: FaqSectionProps) {
  const [faqs, setFaqs] = useState<FaqItem[]>(customItems || DEFAULT_FAQS);
  const [loading, setLoading] = useState(false);
  const [openId, setOpenId] = useState<string | null>(customItems && customItems.length > 0 ? customItems[0].id : "faq-1");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (customItems) {
      setFaqs(customItems);
      if (customItems.length > 0 && !openId) {
        setOpenId(customItems[0].id);
      }
      return;
    }

    let isMounted = true;
    async function loadFaqs() {
      setLoading(true);
      try {
        const data = await fetchFirestoreFaqs();
        if (isMounted && data && data.length > 0) {
          setFaqs(data);
        }
      } catch (err) {
        console.error("Failed loading FAQs:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadFaqs();
    return () => { isMounted = false; };
  }, [customItems]);

  const categories = ["All", ...Array.from(new Set(faqs.map(f => f.category || "General")))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === "All" || (faq.category || "General") === selectedCategory;
    const matchesSearch = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={`py-16 px-4 sm:px-8 bg-[#F3ECE0]/40 border-y border-[#e6dec9] text-left ${className}`} id="faq-section">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#df7e44]/10 border border-[#df7e44]/20 text-[#df7e44] text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Knowledge Base & FAQs</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181512] mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm sm:text-base text-[#584d43] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#181512] text-white shadow-xs'
                    : 'bg-white text-[#584d43] hover:bg-[#F3ECE0] border border-[#e6dec9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#8c7e73] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#e6dec9] rounded-full text-xs text-[#181512] placeholder-[#8c7e73] focus:outline-none focus:border-[#df7e44]"
            />
          </div>
        </div>

        {/* FAQ Accordion Items */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#e6dec9] p-6">
              <HelpCircle className="w-8 h-8 text-[#8c7e73] mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold text-[#181512]">No matching questions found</p>
              <p className="text-xs text-[#8c7e73] mt-1">Try clearing your search query or selecting another category.</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-[#e6dec9] rounded-2xl overflow-hidden transition-all duration-200 shadow-2xs hover:border-[#df7e44]/40"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-[#FAF7F2]"
                  >
                    <div className="flex items-center gap-3 pr-4">
                      <span className="w-2 h-2 rounded-full bg-[#df7e44] shrink-0"></span>
                      <span className="font-serif font-bold text-sm sm:text-base text-[#181512]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8c7e73] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#df7e44]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#584d43] leading-relaxed border-t border-[#f2ede4] bg-[#FAF7F2]/50">
                      <p className="whitespace-pre-line">{faq.answer}</p>
                      {faq.category && (
                        <div className="mt-3 pt-3 border-t border-[#e6dec9]/50 flex items-center gap-2">
                          <span className="text-[10px] font-mono text-[#8c7e73] uppercase tracking-wider">Category:</span>
                          <span className="text-[10px] font-mono font-semibold text-[#df7e44] bg-[#df7e44]/10 px-2 py-0.5 rounded">
                            {faq.category}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Dual Side-by-Side Action Buttons at Bottom */}
        <div className="mt-12 p-8 bg-white border border-[#e6dec9] rounded-3xl text-center shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#181512]">
              Still have a question?
            </h3>
            <p className="text-xs text-[#8c7e73] mt-1">
              Can't find the answer you're looking for? Reach out to our expert team.
            </p>
          </div>

          <div className="flex flex-row items-center gap-3 w-full sm:w-auto shrink-0">
            {/* Button 1: Theme Color Button */}
            <button
              onClick={onContactClick}
              className="flex-1 sm:flex-initial px-5 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white font-medium text-xs rounded-full transition-all duration-200 cursor-pointer shadow-xs flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact Team</span>
            </button>

            {/* Button 2: Clean White Button (Dual Side-by-Side Button Feature) */}
            <button
              onClick={() => {
                const el = document.getElementById('insights-header');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex-1 sm:flex-initial px-5 py-2.5 bg-white hover:bg-[#F3ECE0] border border-[#e6dec9] hover:border-[#df7e44] text-[#181512] font-medium text-xs rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Explore Insights</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#df7e44]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FaqSection;
