import React, { useEffect } from "react";
import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import InsightsPage from "./components/InsightsPage";
import ContactPage from "./components/ContactPage";
import AdminPage from "./components/AdminPage";
import { AuthProvider } from "./context/AuthContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function InsightsWrapper({ archive, onNavigate }: { archive?: boolean; onNavigate: (page: string, postId?: string) => void }) {
  const { slug } = useParams<{ slug?: string }>();

  return (
    <InsightsPage
      selectedPostId={slug || null}
      setSelectedPostId={(id) => {
        if (id) {
          onNavigate("insights", id);
        } else {
          onNavigate("insights");
        }
      }}
      initialArchive={archive}
    />
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Compute active currentPage string for Header / Footer highlighting
  const getCurrentPage = () => {
    const path = location.pathname.toLowerCase();
    if (path.startsWith("/insights") || path.startsWith("/blog")) {
      return "insights";
    }
    if (path.startsWith("/contact")) {
      return "contact";
    }
    if (
      path.startsWith("/admin") ||
      path.startsWith("/secret-admin") ||
      path.startsWith("/portal")
    ) {
      return "admin";
    }
    return "home";
  };

  const currentPage = getCurrentPage();

  const handleNavigate = (page: string, postId?: string) => {
    const target = (page === "admin" || page === "secret-admin" || page === "admin-portal" || page === "portal")
      ? "admin"
      : page;

    if (target === "home") {
      navigate("/");
    } else if (target === "insights" || target === "blog") {
      if (postId) {
        if (postId === "blog" || postId === "compact-blog" || postId === "section-blog") {
          navigate("/insights#insights-compact-blog-section");
        } else {
          navigate(`/insights/${postId}`);
        }
      } else if (target === "blog") {
        navigate("/insights#insights-compact-blog-section");
      } else {
        navigate("/insights");
      }
    } else if (target === "contact") {
      navigate("/contact");
    } else if (target === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <AuthProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#fcfaf7] selection:bg-[#df7e44]/20 selection:text-[#df7e44]" id="app-root">
        {/* Navigation Header */}
        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        {/* Main Page Area */}
        <main className="flex-grow" id="main-content">
          <div key={location.pathname} className="animate-fade-in duration-300">
            <Routes>
              <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
              <Route path="/insights" element={<InsightsWrapper onNavigate={handleNavigate} />} />
              <Route path="/insights/archive" element={<InsightsWrapper archive onNavigate={handleNavigate} />} />
              <Route path="/insights/:slug" element={<InsightsWrapper onNavigate={handleNavigate} />} />
              <Route path="/blog" element={<InsightsWrapper onNavigate={handleNavigate} />} />
              <Route path="/blog/archive" element={<InsightsWrapper archive onNavigate={handleNavigate} />} />
              <Route path="/blog/:slug" element={<InsightsWrapper onNavigate={handleNavigate} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage onViewPost={(slug) => handleNavigate("insights", slug)} />} />
              <Route path="/admin-portal" element={<Navigate to="/admin" replace />} />
              <Route path="/secret-admin" element={<Navigate to="/admin" replace />} />
              <Route path="/portal" element={<Navigate to="/admin" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>

        {/* Footer Section */}
        <Footer currentPage={currentPage} onNavigate={handleNavigate} />
      </div>
    </AuthProvider>
  );
}
