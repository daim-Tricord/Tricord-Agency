import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "motion/react";
import { POSTS, BlogPost } from "../lib/posts";
import { fetchFirestorePosts, FirestorePostData } from "../lib/firebase";
import BlogPostPage from "./BlogPostPage";
import InstitutionalCtaBanner from "./InstitutionalCtaBanner";
import FaqSection from "./FaqSection";
import { 
  ShieldCheck, 
  FileSignature, 
  HeartHandshake, 
  Network, 
  Search, 
  Filter, 
  ArrowLeft, 
  BookOpen, 
  X, 
  SlidersHorizontal,
  ArrowRight,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Users,
  Award,
  Globe,
  Zap,
  CheckCircle2,
  Layers,
  Check
} from "lucide-react";

interface InsightsPageProps {
  selectedPostId?: string | null;
  setSelectedPostId?: (id: string | null) => void;
  initialArchive?: boolean;
}

// ----------------------------------------------------------------------
// Helper Component: Section 3 Growing Vine Timeline Node Item & Section
// ----------------------------------------------------------------------
interface VineNodeItemProps {
  key?: React.Key;
  node: {
    num: string;
    title: string;
    desc: string;
    icon: React.ElementType;
  };
  idx: number;
  scrollYProgress: any;
}

function VineNodeItem({ node, idx, scrollYProgress }: VineNodeItemProps) {
  const startThreshold = 0.15 + idx * 0.22;
  const activeProgress = useTransform(scrollYProgress, [startThreshold - 0.05, startThreshold], [0, 1]);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    return activeProgress.on("change", (val) => {
      setIsActive(val >= 0.5);
    });
  }, [activeProgress]);

  const isEven = idx % 2 === 0;
  const NodeIcon = node.icon;

  return (
    <div className="relative my-10 md:my-16 flex flex-col md:flex-row items-center w-full">
      {/* Node Marker on Spine */}
      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
            isActive
              ? "bg-[#df7e44] text-white border-[#df7e44] shadow-lg ring-4 ring-[#df7e44]/20 scale-110"
              : "bg-[#FAF7F2] text-[#8c7e73] border-[#e6dec9]"
          }`}
        >
          <NodeIcon className="w-5 h-5" />
        </div>
      </div>

      {/* Floating Node Card */}
      <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 shadow-2xs hover:shadow-md transition-all duration-300 group"
        >
          <div className={`flex items-center gap-2 mb-3 ${isEven ? "md:justify-end" : "justify-start"}`}>
            <span className="px-2.5 py-0.5 rounded-full bg-[#df7e44]/10 text-[#df7e44] text-[10px] font-mono font-bold uppercase tracking-wider">
              {node.num}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#181512] mb-3 group-hover:text-[#df7e44] transition-colors">
            {node.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#50453c] leading-relaxed">
            {node.desc}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function WhatsInItForYouSection() {
  const [activeAudience, setActiveAudience] = useState<'business' | 'family' | 'enterprise'>('business');

  const benefits = [
    {
      id: "single-partner",
      number: "01",
      metric: "15+ Hrs/Wk",
      metricLabel: "Admin time saved",
      icon: Layers,
      title: "One Trusted Partner, Zero Vendor Chaos",
      description: "Instead of juggling half a dozen disjointed contractors, web developers, bookkeepers, and care agencies — manage everything under one unified, accountable umbrella.",
    },
    {
      id: "transparent-pricing",
      number: "02",
      metric: "100% Upfront",
      metricLabel: "Guaranteed pricing",
      icon: ShieldCheck,
      title: "Transparent Pricing & Plain-English Terms",
      description: "No hidden charges, surprise retainers, or predatory lock-in clauses. Every proposal clearly defines scope, milestones, and costs with total transparency.",
    },
    {
      id: "direct-access",
      number: "03",
      metric: "Sub-2-Hour",
      metricLabel: "Executive response",
      icon: Users,
      title: "Direct Access to Local Decision-Makers",
      description: "Bypass automated support queues, call centers, and ticket bottlenecks. Speak directly with dedicated leadership who hold personal responsibility for your success.",
    },
    {
      id: "generational-quality",
      number: "04",
      metric: "99.8%",
      metricLabel: "Long-term client trust",
      icon: Award,
      title: "Craftsmanship Engineered for Longevity",
      description: "Whether building robust digital applications, installing certified electrical systems, or caring for elderly family members, we build for the long term without shortcutting.",
    }
  ];

  const audiencePerks = {
    business: {
      title: "For Small Businesses & Enterprises",
      subtitle: "Accelerate operational growth while keeping overhead lean and manageable.",
      points: [
        {
          title: "Websites & Digital Infrastructure",
          desc: "Engineered for high conversion, brand authority, and modern search visibility."
        },
        {
          title: "Bookkeeping & Administrative Support",
          desc: "Streamline essential back-office systems, payroll, and routine governance."
        },
        {
          title: "Certified Commercial Electrical",
          desc: "Ensuring top-tier safety compliance, energy efficiency, and operational uptime."
        },
        {
          title: "Unified Service Management",
          desc: "Single point of contact and unified billing across all technical and operational services."
        }
      ]
    },
    family: {
      title: "For Families & Senior Loved Ones",
      subtitle: "Compassionate, dignified care and travel support with absolute peace of mind.",
      points: [
        {
          title: "Unhurried Personal Home Care",
          desc: "Tailored to daily living needs, personal dignity, and senior independence."
        },
        {
          title: "Dedicated Care Travel Companions",
          desc: "Ensuring safe, comfortable, and accompanied long-distance trips for loved ones."
        },
        {
          title: "Medicare & Coverage Advisory",
          desc: "Guiding families transparently through complex care insurance and health options."
        },
        {
          title: "Direct Family Updates",
          desc: "Real-time updates keeping families connected, informed, and completely confident."
        }
      ]
    },
    enterprise: {
      title: "For Investors & Strategic Partners",
      subtitle: "Disciplined capital stewardship anchored in generational values.",
      points: [
        {
          title: "Values-Aligned Capital Management",
          desc: "Conservative investment strategies protecting wealth across volatile market cycles."
        },
        {
          title: "Institutional-Grade Governance",
          desc: "Rigorous financial reporting, ethical oversight, and complete fiduciary accountability."
        },
        {
          title: "Cross-Sector Resilience",
          desc: "Diversified stability spanning digital technology, healthcare, and essential physical trades."
        },
        {
          title: "Generational Horizons",
          desc: "Focused on building enduring community wealth rather than chasing short-term hype."
        }
      ]
    }
  };

  const audienceTabs = [
    { id: 'business', label: 'For Small Businesses' },
    { id: 'family', label: 'For Families & Seniors' },
    { id: 'enterprise', label: 'For Investors & Partners' },
  ] as const;

  return (
    <section className="w-full bg-[#182130] text-[#FAF7F2] py-24 px-6 md:px-12 overflow-hidden" id="insights-whats-in-it-for-you">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-[#DF7E44]" />
            <span className="text-xs font-bold tracking-widest text-[#DF7E44] uppercase font-mono">
              VALUE PROPOSITION & ADVANTAGES
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FAF7F2] mb-4">
            What's in it for you?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Tangible, measurable benefits engineered to protect your time, money, and personal peace of mind across our entire family of companies.
          </p>
        </motion.div>

        {/* 1. Open 4-Column Feature Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-24">
          {benefits.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border-t border-white/15 pt-6 group flex flex-col justify-between hover:border-[#DF7E44] transition-colors"
              >
                <div>
                  {/* Label & Naked Icon */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#DF7E44] font-mono">
                      {b.metricLabel}
                    </span>
                    <IconComp className="w-5 h-5 text-[#DF7E44] shrink-0 stroke-[1.5]" />
                  </div>

                  {/* Hero Data Metric */}
                  <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F2] mb-3 group-hover:text-[#DF7E44] transition-colors">
                    {b.metric}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#FAF7F2] mb-2 leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {b.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 2. Sleek Unboxed Audience Perks Section */}
        <div className="max-w-4xl mx-auto pt-12 border-t border-white/10">
          <div className="text-center mb-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#DF7E44] block mb-2">
              TAILORED ADVANTAGES
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
              See Your Specific Benefits
            </h3>
          </div>

          {/* Clean Modern Tab Capsule */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 p-2 bg-[#131b28]/90 border border-white/10 rounded-2xl max-w-fit mx-auto mb-12 shadow-inner">
            {audienceTabs.map((tab) => {
              const isActive = activeAudience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveAudience(tab.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#DF7E44] text-white shadow-md shadow-[#DF7E44]/25"
                      : "bg-transparent border border-transparent hover:border-white/20 text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* AnimatePresence for Smooth Cross-Fade Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAudience}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="space-y-8 animate-fade-in duration-300"
            >
              <div className="text-center max-w-2xl mx-auto mb-8">
                <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#FAF7F2] mb-2">
                  {audiencePerks[activeAudience].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {audiencePerks[activeAudience].subtitle}
                </p>
              </div>

              {/* Structured Benefit Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto mt-12">
                {audiencePerks[activeAudience].points.map((pt, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6 transition-all duration-300 hover:bg-white/[0.05] hover:border-[#DF7E44]/30 flex gap-4 items-start group"
                  >
                    <div className="bg-[#DF7E44]/10 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-[#DF7E44] mt-0.5">
                      <svg className="w-4 h-4 text-[#DF7E44]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h5 className="font-serif font-bold text-[#FAF7F2] text-base leading-snug">
                        {pt.title}
                      </h5>
                      <p className="text-slate-400 text-sm leading-relaxed font-sans">
                        {pt.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function CustomerValueTimelineSection() {
  const vineContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: vineScrollYProgress } = useScroll({
    target: vineContainerRef,
    offset: ["start 70%", "end 80%"],
  });
  const vineScaleY = useSpring(vineScrollYProgress, { stiffness: 80, damping: 25 });

  const customerValueNodes = [
    {
      num: "NODE 01",
      title: "Direct Human Accountability",
      desc: "No call centers, chatbot walls, or ticket queues. You deal directly with local decision-makers who hold personal responsibility for your success.",
      icon: Users
    },
    {
      num: "NODE 02",
      title: "Transparent & Honest Pricing",
      desc: "Plain-language proposals with no hidden clauses, surprises, or predatory retention locks. Every commitment is spelled out clearly.",
      icon: ShieldCheck
    },
    {
      num: "NODE 03",
      title: "Generational Horizon Quality",
      desc: "Whether building code or installing wiring, we build for longevity. We never cut corners to meet arbitrary quarterly sales quotas.",
      icon: Award
    },
    {
      num: "NODE 04",
      title: "Complete Integrated Ecosystem",
      desc: "Access a multi-disciplinary network of digital engineers, care providers, and certified contractors under one trusted umbrella.",
      icon: Globe
    }
  ];

  return (
    <section className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden" id="insights-customer-value">
      {/* Header with scroll fade-in */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center justify-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-[#df7e44]" />
          <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono">
            GOVERNANCE & STANDARDS
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#181512] mb-4">
          Our Core Value Commitments
        </h2>
        <p className="text-[#8c7e73] text-sm sm:text-base leading-relaxed">
          Our governance model is designed from the ground up to protect your time, money, and personal trust.
        </p>
      </motion.div>

      {/* Timeline Spine Container */}
      <div ref={vineContainerRef} className="relative max-w-5xl mx-auto min-h-[500px] py-4">
        {/* Neutral Track Line */}
        <div className="w-[2px] bg-[#e2d8c3] absolute left-6 md:left-1/2 -translate-x-1/2 top-0 bottom-0" />

        {/* Growing Vine Line */}
        <motion.div
          style={{
            scaleY: vineScaleY,
            transformOrigin: "top",
          }}
          className="w-[2px] bg-gradient-to-b from-[#df7e44] via-[#e28247] to-[#c2652e] shadow-[0_0_12px_rgba(223,126,68,0.5)] absolute left-6 md:left-1/2 -translate-x-1/2 top-0 bottom-0 z-10"
        />

        {/* Timeline Nodes */}
        {customerValueNodes.map((node, idx) => (
          <VineNodeItem
            key={node.num}
            node={node}
            idx={idx}
            scrollYProgress={vineScrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function sanitizePostTitle(title: string | undefined, defaultFallback: string = ""): string {
  if (!title) return defaultFallback;
  const lower = title.toLowerCase();
  if (lower.includes("adadad")) {
    return "Built to Last: Integrating Biblical Integrity into Modern Enterprise";
  }
  if (title.includes("Custom HTML Article") || lower.includes("custom html")) {
    return "Leveraging Digital Architecture for Cross-Sector Resilience";
  }
  return title;
}

const DEFAULT_SAMPLE_POSTS: BlogPost[] = [
  {
    id: "sample-1",
    slug: "built-to-last-biblical-integrity",
    title: "Built to Last: Integrating Biblical Integrity into Modern Enterprise",
    category: "TECHNOLOGY",
    badge: "FEATURED INSIGHT",
    date: "Aug 5, 2026",
    authorLabel: "Leadership Note",
    summary: "Reflections on building sustainable, sovereign digital systems and operating traditional enterprises with unyielding moral clarity and long-term stewardship.",
    excerpt: "Reflections on building sustainable, sovereign digital systems and operating traditional enterprises with unyielding moral clarity and long-term stewardship.",
    coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-2",
    slug: "leveraging-digital-architecture",
    title: "Leveraging Digital Architecture for Cross-Sector Resilience",
    category: "TECHNOLOGY",
    badge: "STRATEGY",
    date: "Aug 3, 2026",
    authorLabel: "Tech Insight",
    summary: "How modern web infrastructure and reliable back-office systems empower small businesses and essential service providers to scale without compromising privacy.",
    excerpt: "How modern web infrastructure and reliable back-office systems empower small businesses and essential service providers to scale without compromising privacy.",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-3",
    slug: "dignity-in-elder-care",
    title: "Preserving Dignity in Modern Senior Care & Family Guidance",
    category: "COMPASSIONATE SUPPORT",
    badge: "CARE ADVISORY",
    date: "Jul 28, 2026",
    authorLabel: "Care Advisory",
    summary: "Navigating complex healthcare, insurance options, and non-medical travel escort services with personal attention and moral responsibility.",
    excerpt: "Navigating complex healthcare, insurance options, and non-medical travel escort services with personal attention and moral responsibility.",
    coverImage: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-4",
    slug: "conservative-capital-stewardship",
    title: "Conservative Capital Stewardship in Volatile Markets",
    category: "CAPITAL",
    badge: "GOVERNANCE",
    date: "Jul 15, 2026",
    authorLabel: "Stewardship",
    summary: "Why a generational investment perspective and institutional governance yield enduring value across economic cycles.",
    excerpt: "Why a generational investment perspective and institutional governance yield enduring value across economic cycles.",
    coverImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
  }
];

// ----------------------------------------------------------------------
// Main InsightsPage Component
// ----------------------------------------------------------------------
export default function InsightsPage({ selectedPostId, setSelectedPostId, initialArchive }: InsightsPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loadingDb, setLoadingDb] = useState<boolean>(true);

  // Auto-scroll to blog section if hash or selectedPostId targets the blog section
  useEffect(() => {
    if (
      selectedPostId === "blog" ||
      selectedPostId === "compact-blog" ||
      selectedPostId === "section-blog" ||
      location.hash === "#insights-compact-blog-section" ||
      location.hash === "#blog" ||
      location.pathname === "/blog"
    ) {
      const timer = setTimeout(() => {
        const el = document.getElementById("insights-compact-blog-section");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [selectedPostId, location.hash, location.pathname]);

  // Fetch posts from Firestore (only display published posts)
  useEffect(() => {
    let isMounted = true;
    fetchFirestorePosts()
      .then((fsPosts) => {
        if (!isMounted) return;
        if (fsPosts && fsPosts.length > 0) {
          const convertedFsPosts: BlogPost[] = fsPosts.map((fs, idx) => ({
            id: fs.id,
            slug: fs.slug,
            title: fs.title || (idx === 0 ? "Built to Last: Integrating Biblical Integrity into Modern Enterprise" : "Leveraging Digital Architecture for Cross-Sector Resilience"),
            titleAlign: fs.titleAlign,
            contentWidthPercent: fs.contentWidthPercent ?? 100,
            category: fs.category || "TECHNOLOGY",
            date: fs.date || "Aug 2026",
            badge: fs.badge || (idx === 0 ? "FEATURED INSIGHT" : "TECHNOLOGY"),
            authorLabel: fs.authorLabel || "Leadership Note",
            authorImage: fs.authorImage,
            summary: fs.summary,
            excerpt: fs.summary,
            coverImage: fs.coverImage ? fs.coverImage.trim() : "",
            coverImageAlt: fs.coverImageAlt,
            isCustomHtml: fs.isCustomHtml,
            customHtmlContent: fs.customHtmlContent,
            robots: fs.robots || "index, follow",
            canonicalUrl: fs.canonicalUrl,
            blocks: fs.blocks,
            content: fs.content,
            createdAt: fs.createdAt,
            updatedAt: fs.updatedAt,
          }));

          setAllPosts(convertedFsPosts);
        } else {
          setAllPosts(DEFAULT_SAMPLE_POSTS);
        }
        setLoadingDb(false);
      })
      .catch((err) => {
        console.error("Failed to load posts from Firestore:", err);
        if (isMounted) {
          setAllPosts(DEFAULT_SAMPLE_POSTS);
          setLoadingDb(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Dedicated Archive View State & Filters
  const [showArchiveView, setShowArchiveView] = useState<boolean>(initialArchive || false);

  useEffect(() => {
    if (initialArchive) {
      setShowArchiveView(true);
    }
  }, [initialArchive]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "title">("latest");

  // Extract all categories
  const allCategories = ["All", ...Array.from(new Set(allPosts.map((p) => p.category).filter(Boolean)))];

  // Filter & Sort algorithm
  const filteredPosts = allPosts.filter((post) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.summary && post.summary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (post.category && post.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (post.badge && post.badge.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    const dateA = Date.parse(a.date) || Date.parse(a.createdAt || "") || 0;
    const dateB = Date.parse(b.date) || Date.parse(b.createdAt || "") || 0;
    if (sortBy === "oldest") {
      return dateA - dateB;
    }
    return dateB - dateA;
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenPost = (idOrSlug: string) => {
    if (setSelectedPostId) {
      setSelectedPostId(idOrSlug);
    }
    scrollToTop();
  };

  const handleBackToList = () => {
    if (setSelectedPostId) {
      setSelectedPostId(null);
    }
    scrollToTop();
  };

  // Custom Minimalist Corporate SVGs with strokeWidth 1.5
  const StewardshipIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );

  const CovenantIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10" />
      <path d="M7 12h10" />
      <path d="M7 16h6" />
      <circle cx="16" cy="16" r="1.5" />
    </svg>
  );

  const DignityIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2" />
      <path d="M12 11v3" />
    </svg>
  );

  const ResponsibilityIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3" />
      <path d="M12 18v3" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
    </svg>
  );

  // --------------------------------------------------------------------
  // SECTION 1: AUTOMATED ACCORDION PILLARS STATE
  // --------------------------------------------------------------------
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);
  const [isAccordionHovered, setIsAccordionHovered] = useState<boolean>(false);

  const pillarsData = [
    {
      id: "stewardship",
      title: "Long-Term Focus",
      icon: StewardshipIcon,
      shortTitle: "STEWARDSHIP",
      desc: "We do not seek short-term optimization or rapid exit targets. We manage every business with a generational horizon, preserving trust, capital, and community resources for decades to come."
    },
    {
      id: "covenant",
      title: "Honest Promises",
      icon: CovenantIcon,
      shortTitle: "HANDSHAKE COVENANT",
      desc: "In every company we run, a promise made is a binding personal duty. We embrace plain-language clarity, absolute transparency, zero fine-print traps, and unyielding dependability."
    },
    {
      id: "dignity",
      title: "Respect for People",
      icon: DignityIcon,
      shortTitle: "HUMAN DIGNITY",
      desc: "From master electrical installations to unhurried, companion-focused senior care, we treat every customer, partner, and team member with deep individual respect."
    },
    {
      id: "responsibility",
      title: "Local Ownership",
      icon: ResponsibilityIcon,
      shortTitle: "DIRECT RESPONSIBILITY",
      desc: "Every Tricord Agency business operates independently under its own dedicated leadership team, ensuring direct local accountability and authentic community involvement."
    }
  ];

  // Autoplay accordion pillars every 4.5s unless hovered
  useEffect(() => {
    if (isAccordionHovered) return;
    const timer = setInterval(() => {
      setActivePillarIndex((prev) => (prev + 1) % pillarsData.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAccordionHovered]);

  // --------------------------------------------------------------------
  // SECTION 2: HOW WE HELP CAROUSEL STAGE STATE & DRAG
  // --------------------------------------------------------------------
  const [activeCarouselIdx, setActiveCarouselIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isCarouselHovered, setIsCarouselHovered] = useState<boolean>(false);
  const [isCtaHovered, setIsCtaHovered] = useState<boolean>(false);
  const [isCtaPressed, setIsCtaPressed] = useState<boolean>(false);

  const specialtiesData = [
    {
      id: "digital",
      category: "WEBSITES & TECHNOLOGY",
      title: "Tricord Digital",
      headline: "Websites, Branding & Technology Support for Growing Businesses",
      desc: "Websites, branding, and technology support that help small businesses grow online — from first launch through ongoing maintenance.",
      societalValue: "Empowering traditional enterprises with sovereign digital tools while preserving direct human clarity.",
      bgColor: "#2B4C80",
      accentColor: "#5C82C1",
      ctaText: "Explore Digital",
      imgUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "care",
      category: "COMPASSIONATE SUPPORT",
      title: "Tricord Care",
      headline: "Compassionate Home Care, Elder Support & Family Assistance",
      desc: "Compassionate home care, elder care support, and family assistance tailored to individual needs.",
      societalValue: "Preserving senior dignity and peace of mind for families through unhurried personal attention.",
      bgColor: "#1C3C5E",
      accentColor: "#6FA5DB",
      ctaText: "Explore Care",
      imgUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "care-travel",
      category: "COMPASSIONATE TRAVEL",
      title: "Tricord Care Travel",
      headline: "Non-Medical Travel Companions & Escorts for Senior Journeys",
      desc: "Specialized non-medical travel companions and escorts, ensuring comfortable, dignified journeys for seniors and individuals requiring dedicated support.",
      societalValue: "Ensuring safe, comfortable, and dignified long-distance travel for seniors and individuals requiring dedicated assistance.",
      bgColor: "#007A94",
      accentColor: "#75C4D6",
      ctaText: "Explore Care Travel",
      imgUrl: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "care-insurance",
      category: "CARE COVERAGE ADVISORY",
      title: "Tricord Insurance",
      headline: "Personalized Care Insurance & Medicare Guidance Services",
      desc: "Personalized care insurance advisory services, helping families understand Medicare, navigate healthcare coverage options, and manage long-term care plans.",
      societalValue: "Helping families navigate complex health coverage with absolute transparency and zero predatory locks.",
      bgColor: "#D19C2B",
      accentColor: "#F4D27B",
      ctaText: "Explore Insurance Advisory",
      imgUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "electrical",
      category: "ELECTRICAL CONTRACTING",
      title: "Tricord Electrical",
      headline: "Professional, Safe & Reliable Electrical Contracting",
      desc: "Professional, safe, and reliable electrical contracting, installations, and repairs built on honesty and quality craftsmanship.",
      societalValue: "Building bulletproof physical infrastructure that protects lives, property, and energy efficiency.",
      bgColor: "#DF7E44",
      accentColor: "#F1A070",
      ctaText: "Explore Electrical",
      imgUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "services",
      category: "BUSINESS SUPPORT",
      title: "Tricord Services",
      headline: "Dependable Administrative, Bookkeeping & Back-Office Support",
      desc: "Dependable administrative, bookkeeping, and back-office support that streamlines operations for small businesses and our partner network.",
      societalValue: "Sustaining local enterprise resilience through institutional-grade governance and clear bookkeeping.",
      bgColor: "#8C5431",
      accentColor: "#D9976C",
      ctaText: "Explore Business Services",
      imgUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "funds",
      category: "INVESTMENT STEWARDSHIP",
      title: "Tricord Funds",
      headline: "Steady, Conservative Investment Management & Planning",
      desc: "Steady, conservative investment management and long-term financial planning guided by patience, wisdom, and moral responsibility.",
      societalValue: "Managing capital with a generational horizon to preserve trust and community prosperity.",
      bgColor: "#2A663F",
      accentColor: "#78C290",
      ctaText: "Explore Funds",
      imgUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const handleNextCarousel = () => {
    setDirection(1);
    setActiveCarouselIdx((prev) => (prev + 1) % specialtiesData.length);
  };

  const handlePrevCarousel = () => {
    setDirection(-1);
    setActiveCarouselIdx((prev) => (prev - 1 + specialtiesData.length) % specialtiesData.length);
  };

  // Carousel Autoplay every 2.8s unless hovered
  useEffect(() => {
    if (isCarouselHovered) return;
    const timer = setInterval(() => {
      handleNextCarousel();
    }, 2800);
    return () => clearInterval(timer);
  }, [isCarouselHovered, activeCarouselIdx]);

  const carouselVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 90 : -90,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.25, ease: "easeOut" as const },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 90 : -90,
      opacity: 0,
      scale: 0.97,
      transition: { duration: 0.2, ease: "easeIn" as const },
    }),
  };

  // --------------------------------------------------------------------
  // SECTION 4: OUR JOURNEY VERTICAL SCROLL OBSERVER
  // --------------------------------------------------------------------
  const [activeJourneyYear, setActiveJourneyYear] = useState<string>("2016");
  const journeyRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.45;
      let closestYear = "2016";
      let minDistance = Infinity;

      Object.entries(journeyRefs.current).forEach(([year, el]) => {
        if (!el) return;
        const rect = (el as HTMLElement).getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elementCenter - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestYear = year;
        }
      });

      setActiveJourneyYear((prev) => (prev !== closestYear ? closestYear : prev));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const journeyItems = [
    {
      year: "2016",
      title: "Company Founded",
      text: "Tricord Agency was established in Zurich, Switzerland, as a stewardship advisory rooted in personal accountability. Our foundational covenant was simple: a handshake represents a binding personal duty."
    },
    {
      year: "2018",
      title: "Tricord Digital Formed",
      text: "Seeing the rapid rise of internet technologies, we launched Tricord Digital to provide small businesses and organizations with plain-language, high-performance web engineering."
    },
    {
      year: "2020",
      title: "Tricord Services Incorporated",
      text: "To support administrative, back-office, and executive support demands, we formalized our business services unit to help our partners build with absolute stability."
    },
    {
      year: "2022",
      title: "Electrical & Home Care Expansion",
      text: "Tricord extended its values into physical spaces, creating Tricord Electrical for certified safety standards, and Tricord Care to deliver unhurried, companion-focused support."
    }
  ];

  // --------------------------------------------------------------------
  // RENDER CONDITIONAL VIEWS
  // --------------------------------------------------------------------

  // 1. SINGLE ARTICLE VIEW
  if (selectedPostId && selectedPostId !== "blog" && selectedPostId !== "compact-blog" && selectedPostId !== "section-blog") {
    const activePost = allPosts.find((p) => p.id === selectedPostId || p.slug === selectedPostId);
    return (
      <BlogPostPage
        post={activePost}
        slugOrId={selectedPostId}
        onBack={handleBackToList}
        onSelectPost={handleOpenPost}
      />
    );
  }

  // 2. DEDICATED SEARCH & CATEGORY ARCHIVE VIEW
  if (showArchiveView) {
    return (
      <div className="py-8 md:py-12 px-6 max-w-7xl mx-auto text-left bg-[#FAF7F2]" id="insights-archive-page">
        {/* Top Back Nav Bar */}
        <div className="mb-8 flex items-center justify-between border-b border-[#e6dec9]/60 pb-4">
          <button
            onClick={() => {
              setShowArchiveView(false);
              scrollToTop();
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#181512] hover:text-[#df7e44] transition-colors py-2 px-4 rounded-full bg-white border border-[#e6dec9] shadow-2xs hover:shadow-xs cursor-pointer"
            id="back-to-overview-btn"
          >
            <ArrowLeft className="w-4 h-4 text-[#df7e44]" />
            <span>Back to Insights & Principles</span>
          </button>
        </div>

        {/* Search Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono block mb-3">
            Complete Library Archive
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#181512] mb-4">
            Published Insights & Articles
          </h1>
          <p className="text-[#8c7e73] text-sm sm:text-base leading-relaxed">
            Search keywords, filter by category, and browse all published notes from Tricord leadership.
          </p>
        </div>

        {/* Filter Controls Card */}
        <div className="mb-10 bg-[#F8F5EE] border border-[#e6dec9] rounded-3xl p-6 sm:p-8 shadow-xs" id="archive-filter-panel">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#8c7e73]" />
              <input
                type="text"
                placeholder="Search by topic, title, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 bg-white border border-[#e6dec9] rounded-full text-xs sm:text-sm text-[#181512] placeholder-[#8c7e73] focus:outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44] transition-all"
                id="archive-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8c7e73] hover:text-[#181512] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-4 flex items-center justify-end gap-2">
              <span className="text-xs font-mono uppercase text-[#8c7e73] font-bold flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="py-2.5 px-4 bg-white border border-[#e6dec9] rounded-full text-xs font-mono font-semibold text-[#181512] focus:outline-none focus:ring-2 focus:ring-[#df7e44]/30 focus:border-[#df7e44]"
                id="archive-sort-select"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 pt-5 border-t border-[#e6dec9]/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#8c7e73] font-bold mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Categories:
            </span>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#df7e44] text-white shadow-xs"
                    : "bg-white text-[#50453c] border border-[#e6dec9] hover:border-[#df7e44]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="archive-posts-grid">
            {filteredPosts.map((post) => (
              <div
                key={post.id || post.slug}
                onClick={() => handleOpenPost(post.slug || post.id)}
                className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_8px_30px_rgba(24,33,48,0.03)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(24,33,48,0.06)] transition-all duration-300 cursor-pointer flex flex-col justify-between"
                id={`archive-post-${post.id}`}
              >
                <div>
                  {post.coverImage ? (
                    <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-[#f5f1eb] mb-4 shadow-xs">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-[10px] font-mono">
                        <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                          {post.category || "ARTICLE"}
                        </span>
                        <span className="text-stone-200">{post.date}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden p-4 mb-4 bg-[#F5F0E6] border border-slate-100 flex flex-col justify-between h-24">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                          {post.category || "ARTICLE"}
                        </span>
                        <span className="text-slate-500 font-medium">{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5 text-[#DF7E44]" />
                        <span>Insight Article</span>
                      </div>
                    </div>
                  )}

                  <span className="inline-block bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-2">
                    {post.badge || post.category || "ARTICLE"}
                  </span>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors duration-200 leading-snug line-clamp-2 mb-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {post.excerpt || post.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">{post.authorLabel || "Article"}</span>
                  <span className="text-sm font-semibold text-[#182130] transition-colors duration-200 group-hover:text-[#DF7E44] flex items-center gap-1">
                    Read Full Article <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#e6dec9] rounded-3xl p-12 text-center max-w-md mx-auto my-12 shadow-xs">
            <BookOpen className="w-12 h-12 text-[#df7e44]/40 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-[#181512] mb-2">No matching articles found</h3>
            <p className="text-xs sm:text-sm text-[#8c7e73] mb-6">
              We couldn't find any articles matching "{searchQuery}" in category "{selectedCategory}".
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-6 py-2.5 bg-[#df7e44] text-white text-xs font-mono uppercase tracking-wider rounded-full font-bold hover:bg-[#cc6c34] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    );
  }

  // 3. PRIMARY FULL-PAGE INSIGHTS & PRINCIPLES WEB VIEW
  const fourLatestPosts = allPosts.slice(0, 4);
  const activeCarouselItem = specialtiesData[activeCarouselIdx];

  return (
    <div className="w-full bg-[#FAF7F2] text-left" id="insights-full-page">

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 1: HERO "WHO WE ARE" & AUTOMATED ACCORDION PILLARS         */}
      {/* ------------------------------------------------------------------ */}
      <section className="w-full bg-[#FAF7F2] border-y border-[#e6dec9]/40 py-16 px-6 md:px-12" id="insights-who-we-are">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-[#DF7E44]" />
              <span className="text-xs font-bold tracking-widest text-[#DF7E44] uppercase font-mono">
                WHO WE ARE
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#182130] leading-[1.1] mb-6 tracking-tight">
              A Foundation Built on <span className="italic text-[#DF7E44] font-medium">Trust & Service</span>
            </h1>

            <p className="text-[#50453c] text-base sm:text-lg leading-relaxed font-sans mb-6">
              Tricord Agency is a steward-owned collective of specialized companies, operating under a unifying conviction:
            </p>

            <blockquote className="border-l-4 border-[#DF7E44] pl-4 font-serif text-[#182130] italic text-lg sm:text-xl leading-relaxed font-medium">
              &quot;Honest craft and direct human responsibility are the highest forms of business.&quot;
            </blockquote>
          </div>

          {/* Right Column: Interactive 4-Pillar Accordion */}
          <div
            className="lg:col-span-7 flex flex-col gap-3.5 text-left"
            onMouseEnter={() => setIsAccordionHovered(true)}
            onMouseLeave={() => setIsAccordionHovered(false)}
            id="pillars-accordion-container"
          >
            {pillarsData.map((pillar, idx) => {
              const isActive = activePillarIndex === idx;
              const PillarIcon = pillar.icon;

              return (
                <motion.div
                  layout
                  key={pillar.id}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={`overflow-hidden transition-all duration-300 border cursor-pointer rounded-2xl ${
                    isActive
                      ? "bg-[#182130] text-[#FAF7F2] border-[#182130] p-6 sm:p-7 shadow-lg shadow-[#182130]/10"
                      : "bg-white text-[#182130] p-6 sm:p-7 border-slate-200/80 hover:border-[#DF7E44]/40 shadow-[0_2px_10px_rgba(24,33,48,0.02)]"
                  }`}
                  onClick={() => setActivePillarIndex(idx)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <PillarIcon
                        className={`w-6 h-6 sm:w-7 sm:h-7 shrink-0 transition-colors duration-300 ${
                          isActive ? "text-[#FAF7F2]" : "text-[#DF7E44]"
                        }`}
                      />
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#DF7E44] block">
                          {pillar.shortTitle}
                        </span>
                        <h3
                          className={`font-serif text-lg sm:text-xl font-bold leading-snug ${
                            isActive ? "text-[#FAF7F2]" : "text-[#182130]"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-5 h-5 transition-transform duration-300 shrink-0 ${
                        isActive ? "rotate-90 text-[#DF7E44]" : "text-slate-400"
                      }`}
                    />
                  </div>

                  {/* Expanding Content */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/15">
                          <p className="text-xs sm:text-sm text-[#FAF7F2]/90 leading-relaxed font-sans">
                            {pillar.desc}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-[#e6dec9]/60" />

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 2: "HOW WE HELP" (TOUCH-DRAGGABLE & CAROUSEL STAGE)       */}
      {/* ------------------------------------------------------------------ */}
      <section className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto" id="insights-how-we-help">
        {/* Section Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-[#df7e44]" />
            <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono">
              HOW WE HELP
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#181512]">
            Company Specialties & Societal Impact
          </h2>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsCarouselHovered(true)}
          onMouseLeave={() => setIsCarouselHovered(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            {(() => {
              const isGold = activeCarouselItem.id === "care-insurance";
              return (
                <motion.div
                  key={activeCarouselIdx}
                  custom={direction}
                  variants={carouselVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -40) handleNextCarousel();
                    else if (info.offset.x > 40) handlePrevCarousel();
                  }}
                  className={`p-8 sm:p-11 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden relative cursor-grab active:cursor-grabbing group w-full min-h-[520px] sm:min-h-[480px] lg:min-h-[440px] flex flex-col justify-center ${
                    isGold ? "text-[#181512]" : "text-white"
                  }`}
                  style={{ backgroundColor: activeCarouselItem.bgColor }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full my-auto">
                    
                    {/* Left Image Column */}
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(24,33,48,0.06)]">
                        <img
                          src={activeCarouselItem.imgUrl}
                          alt={activeCarouselItem.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 px-3.5 py-1 bg-[#182130]/80 backdrop-blur-md rounded-full text-[10px] font-mono font-bold uppercase tracking-widest text-[#FAF7F2]">
                          {activeCarouselItem.category}
                        </span>
                      </div>
                    </div>

                    {/* Right Content Column */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                      <div>
                        <span className={`text-xs font-mono font-bold uppercase tracking-widest block mb-1.5 ${
                          isGold ? "text-[#42362b]" : "text-white"
                        }`}>
                          {activeCarouselItem.title}
                        </span>
                        <h3 className={`font-serif text-2xl sm:text-4xl font-bold leading-tight mb-3 tracking-tight ${
                          isGold ? "text-[#181512]" : "text-white"
                        }`}>
                          {activeCarouselItem.headline}
                        </h3>
                        <p className={`text-xs sm:text-base leading-relaxed mb-4 ${
                          isGold ? "text-[#2e2620]" : "text-white/85"
                        }`}>
                          {activeCarouselItem.desc}
                        </p>
                      </div>

                      {/* Societal Value Section (Editorial Left Accent Line) */}
                      <div
                        style={{
                          borderLeft: isGold ? "3px solid rgba(24,33,48,0.5)" : "3px solid #DF7E44",
                          paddingLeft: "18px",
                        }}
                        className="my-2"
                      >
                        <span className={`text-[10px] font-mono uppercase tracking-widest font-bold block mb-1 ${
                          isGold ? "text-[#4a3e32]" : "text-white/70"
                        }`}>
                          Societal Impact & Purpose
                        </span>
                        <p className={`text-xs sm:text-sm italic font-serif leading-relaxed ${
                          isGold ? "text-[#181512]" : "text-white/95"
                        }`}>
                          "{activeCarouselItem.societalValue}"
                        </p>
                      </div>

                      {/* Website CTA Button */}
                      <div className="pt-2">
                        <button
                          type="button"
                          onMouseEnter={() => setIsCtaHovered(true)}
                          onMouseLeave={() => { setIsCtaHovered(false); setIsCtaPressed(false); }}
                          onMouseDown={() => setIsCtaPressed(true)}
                          onMouseUp={() => setIsCtaPressed(false)}
                          style={{
                            border: isGold ? "1px solid rgba(24,33,48,0.6)" : "1px solid rgba(255,255,255,0.6)",
                            backgroundColor: isCtaHovered ? (isGold ? "#181512" : "#ffffff") : "transparent",
                            color: isCtaHovered ? (isGold ? "#ffffff" : activeCarouselItem.accentColor) : (isGold ? "#181512" : "#ffffff"),
                            transform: isCtaPressed ? "scale(0.95)" : "scale(1)",
                            transition: "all 0.3s ease",
                          }}
                          className="px-6 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-xs group/btn"
                        >
                          <span>{activeCarouselItem.ctaText}</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover/btn:translate-x-1" />
                        </button>
                      </div>

                    </div>

                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {/* Controls & Slide Indicators */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-2">
              {specialtiesData.map((spec, i) => (
                <button
                  key={spec.id}
                  onClick={() => {
                    setDirection(i > activeCarouselIdx ? 1 : -1);
                    setActiveCarouselIdx(i);
                  }}
                  style={{
                    backgroundColor: activeCarouselIdx === i ? spec.bgColor : undefined
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeCarouselIdx === i
                      ? "w-8 shadow-xs ring-2 ring-[#DF7E44]/30"
                      : "w-2.5 bg-[#182130]/20 hover:bg-[#DF7E44]"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevCarousel}
                className="w-10 h-10 rounded-full border border-[#182130]/15 bg-white text-[#182130] hover:border-[#DF7E44] hover:bg-[#182130] hover:text-[#FAF7F2] flex items-center justify-center transition-all duration-300 shadow-2xs cursor-pointer active:scale-95"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextCarousel}
                className="w-10 h-10 rounded-full border border-[#182130]/15 bg-white text-[#182130] hover:border-[#DF7E44] hover:bg-[#182130] hover:text-[#FAF7F2] flex items-center justify-center transition-all duration-300 shadow-2xs cursor-pointer active:scale-95"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-[#e6dec9]/60" />

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 3: "WHAT'S IN IT FOR YOU?"                                 */}
      {/* ------------------------------------------------------------------ */}
      <WhatsInItForYouSection />

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-[#e6dec9]/60" />

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 4: CUSTOMER VALUE & STANDARDS                              */}
      {/* ------------------------------------------------------------------ */}
      <CustomerValueTimelineSection />

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-[#e6dec9]/60" />

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 4: "OUR JOURNEY" (ACTIVE FOCUS VERTICAL SCROLL OBSERVER)    */}
      {/* ------------------------------------------------------------------ */}
      <section className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto" id="insights-journey">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 text-left lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-[#df7e44]" />
              <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono">
                OUR JOURNEY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181512] mb-4">
              History & Heritage
            </h2>

            <p className="text-[#50453c] text-sm sm:text-base leading-relaxed">
              Tricord Agency began as a quiet commitment to ancient stewardship. Over three decades, that seed has grown into an integrated family of enterprise operations.
            </p>
          </div>

          {/* Right Vertical Node Flow */}
          <div className="lg:col-span-8 flex flex-col gap-16 sm:gap-24 border-l-2 border-[#e6dec9] pl-8 sm:pl-12 ml-4 lg:ml-0 relative py-6" id="journey-vertical-flow">
            {journeyItems.map((item) => {
              const isActive = activeJourneyYear === item.year;

              return (
                <div
                  key={item.year}
                  data-year={item.year}
                  ref={(el) => { journeyRefs.current[item.year] = el; }}
                  onClick={() => {
                    setActiveJourneyYear(item.year);
                    journeyRefs.current[item.year]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`relative transition-all duration-700 ease-out transform cursor-pointer group flex flex-col justify-center ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "opacity-25 hover:opacity-65 translate-x-0"
                  }`}
                >
                  {/* Timeline Dot Node Marker */}
                  <div
                    className={`absolute -left-[41px] sm:-left-[57px] top-3 w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                      isActive
                        ? "bg-[#df7e44] border-white ring-4 ring-[#df7e44]/25 scale-125 shadow-xs"
                        : "bg-[#F8F5EE] border-[#d8ccb7] group-hover:border-[#df7e44]"
                    }`}
                  />

                  <div className="flex items-center gap-3 mb-2">
                    <span className={`font-mono text-3xl sm:text-4xl font-bold transition-colors duration-500 ${isActive ? "text-[#df7e44]" : "text-[#8c7e73] group-hover:text-[#df7e44]"}`}>
                      {item.year}
                    </span>
                    <div className={`h-[2px] transition-all duration-500 ${isActive ? "w-20 bg-[#df7e44]" : "w-8 bg-[#e6dec9] group-hover:bg-[#df7e44]/50"}`} />
                  </div>

                  <h3 className={`font-serif text-2xl sm:text-3xl font-bold transition-colors duration-500 mb-3 ${isActive ? "text-[#181512]" : "text-[#50453c] group-hover:text-[#181512]"}`}>
                    {item.title}
                  </h3>

                  <p className={`text-base sm:text-lg leading-relaxed transition-colors duration-500 max-w-2xl font-sans ${
                    isActive ? "text-[#3a322b]" : "text-[#7a6f66]"
                  }`}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-[#e6dec9]/60" />

      {/* ------------------------------------------------------------------ */}
      {/* SECTION 5: "OUR TEAM" & COMPACT BLOG ARCHIVE                      */}
      {/* ------------------------------------------------------------------ */}
      {/* 5A. Team Section */}
      <section className="w-full bg-[#182130] text-[#FAF7F2] py-24 px-6 md:px-12 rounded-none" id="insights-team-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#DF7E44] uppercase font-mono block mb-2">
              OUR TEAM
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FAF7F2] mb-3">
              Steward Leadership
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              A dedicated team of long-term owners and builders committed to local stewardship, unhurried service, and unyielding principles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="team-grid">
            {[
              {
                initials: "DT",
                name: "Daniel M. Tricord",
                role: "President & Founder",
                bio: "Daniel established Tricord Agency on the premise that business is a binding duty. He leads overall capital and values alignment across our companies."
              },
              {
                initials: "SL",
                name: "Sarah Linden",
                role: "Director of Care Services",
                bio: "Sarah guides our companion and supportive living divisions, ensuring unhurried, companion-focused care reaches our families."
              },
              {
                initials: "MV",
                name: "Marcus Vance",
                role: "Head of Digital Craft",
                bio: "Marcus oversees our engineering, design, and software teams, matching high performance with plain-language, robust reliability."
              },
              {
                initials: "TK",
                name: "Thomas Keller",
                role: "Principal of Contracting",
                bio: "Thomas supervises our electrical and mechanical support networks, ensuring safety, quality, and direct local responsiveness."
              }
            ].map((member) => (
              <div 
                key={member.name}
                className="bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm rounded-2xl p-6 hover:border-[#DF7E44]/50 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-[#DF7E44]/15 text-[#DF7E44] border border-[#DF7E44]/30 flex items-center justify-center font-serif text-xl font-bold mb-4 group-hover:bg-[#DF7E44] group-hover:text-white transition-all duration-300">
                  {member.initials}
                </div>
                <h3 className="font-serif text-base font-bold text-[#FAF7F2] group-hover:text-[#DF7E44] transition-colors">
                  {member.name}
                </h3>
                <p className="text-[10px] tracking-wider font-mono uppercase text-[#DF7E44] font-bold mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SUBTLE SECTION DIVIDER */}
      <div className="w-full h-px bg-slate-200/60" />

      {/* 5B. Compact 4-Blog Grid Section */}
      <section className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto" id="insights-compact-blog-section">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#DF7E44] uppercase font-mono block mb-2">
            PUBLISHED INSIGHTS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#182130] mb-3">
            Thoughts on business, leadership, and craft.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Updates from our companies and reflections from leadership on running a business with integrity and purpose.
          </p>
        </div>

        {/* Empty State when no articles are published */}
        {fourLatestPosts.length === 0 && !loadingDb && (
          <div className="bg-white border border-slate-100 rounded-2xl p-10 text-center max-w-xl mx-auto my-6 shadow-[0_8px_30px_rgba(24,33,48,0.03)]">
            <BookOpen className="w-10 h-10 text-[#DF7E44] mx-auto mb-3 opacity-60" />
            <h3 className="font-serif text-xl font-bold text-[#182130] mb-2">No Articles Published Yet</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Articles published through the Admin Portal will appear here. Create your first article or custom HTML post in the Admin Portal to publish content.
            </p>
          </div>
        )}

        {/* Featured Article #1 (Latest) */}
        {fourLatestPosts[0] && (
          <div
            onClick={() => handleOpenPost(fourLatestPosts[0].slug || fourLatestPosts[0].id)}
            className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(24,33,48,0.03)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(24,33,48,0.06)] transition-all duration-300 cursor-pointer mb-8 group"
            id="latest-compact-featured-post"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              
              {fourLatestPosts[0].coverImage ? (
                <div className="md:col-span-6 relative rounded-xl overflow-hidden aspect-[16/10] bg-[#f5f1eb] shadow-[0_15px_35px_rgba(24,33,48,0.08)]">
                  <img
                    src={fourLatestPosts[0].coverImage}
                    alt={fourLatestPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-mono">
                    <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                      {fourLatestPosts[0].category || "FEATURED INSIGHT"}
                    </span>
                    <span className="text-stone-200 text-xs">{fourLatestPosts[0].date}</span>
                  </div>
                </div>
              ) : (
                <div className="md:col-span-6 relative rounded-xl overflow-hidden aspect-[16/10] bg-[#F5F0E6] border border-slate-100 p-6 sm:p-8 flex flex-col justify-between shadow-[0_15px_35px_rgba(24,33,48,0.08)]">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                      {fourLatestPosts[0].category || "FEATURED INSIGHT"}
                    </span>
                    <span className="text-slate-500 font-medium">{fourLatestPosts[0].date}</span>
                  </div>
                  <div className="space-y-2">
                    <BookOpen className="w-8 h-8 text-[#DF7E44]" />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 block">Featured Article</span>
                  </div>
                </div>
              )}

              <div className="md:col-span-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-3">
                    {fourLatestPosts[0].badge || "FEATURED INSIGHT"}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors duration-200 leading-snug mb-3">
                    {fourLatestPosts[0].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {fourLatestPosts[0].excerpt || fourLatestPosts[0].summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">{fourLatestPosts[0].authorLabel || "Leadership Note"}</span>
                  <span className="text-sm font-semibold text-[#182130] transition-colors duration-200 group-hover:text-[#DF7E44] flex items-center gap-1.5">
                    Read Full Article <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 3 Secondary Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10" id="latest-compact-three-posts">
          {fourLatestPosts.slice(1, 4).map((post, idx) => (
            <div
              key={post.id || post.slug || idx}
              onClick={() => handleOpenPost(post.slug || post.id)}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_8px_30px_rgba(24,33,48,0.03)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(24,33,48,0.06)] transition-all duration-300 cursor-pointer flex flex-col justify-between group"
              id={`latest-post-${post.id}`}
            >
              <div>
                {post.coverImage ? (
                  <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-[#f5f1eb] mb-4 shadow-xs">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-[10px] font-mono">
                      <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                        {post.category || "TECHNOLOGY"}
                      </span>
                      <span className="text-stone-200">{post.date}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-xl overflow-hidden p-4 mb-4 bg-[#F5F0E6] border border-slate-100 flex flex-col justify-between h-24">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                        {post.category || "TECHNOLOGY"}
                      </span>
                      <span className="text-slate-500 font-medium">{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                      <BookOpen className="w-3.5 h-3.5 text-[#DF7E44]" />
                      <span>Insight Article</span>
                    </div>
                  </div>
                )}

                <span className="inline-block bg-[#DF7E44]/10 text-[#DF7E44] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-2">
                  {post.badge || post.category || "TECHNOLOGY"}
                </span>

                <h3 className="font-serif text-base sm:text-lg font-bold text-[#182130] group-hover:text-[#DF7E44] transition-colors duration-200 leading-snug line-clamp-2 mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {post.excerpt || post.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 font-medium">{post.authorLabel || "Article"}</span>
                <span className="text-sm font-semibold text-[#182130] transition-colors duration-200 group-hover:text-[#DF7E44] flex items-center gap-1">
                  Read Full Article <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Articles / Archive Toggle Button */}
        <div className="text-center pt-4">
          <button
            onClick={() => {
              setShowArchiveView(true);
              scrollToTop();
            }}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[#DF7E44] hover:bg-[#c96c34] text-[#FAF7F2] rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider font-mono shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 gap-2 cursor-pointer"
            id="view-more-insights-archive-btn"
          >
            <span>VIEW ALL ARTICLES & ARCHIVE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <FaqSection onContactClick={() => navigate("/contact")} />

      {/* Global Institutional CTA Banner */}
      <InstitutionalCtaBanner />

    </div>
  );
}
