import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  loginWithEmail, 
  createCustomUserByAdmin, 
  FirestorePostData 
} from '../lib/firebase';
import NewArticleTab from './admin/NewArticleTab';
import CustomHtmlTab from './admin/CustomHtmlTab';
import ArticlesTab from './admin/ArticlesTab';
import FaqsTab from './admin/FaqsTab';
import AddImagesTab from './admin/AddImagesTab';
import TeamMembersTab from './admin/TeamMembersTab';
import { 
  Lock, 
  LogOut, 
  Sparkles, 
  FileText, 
  FileCode, 
  Layers, 
  HelpCircle,
  Image as ImageIcon, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface AdminPageProps {
  onViewPost?: (slug: string) => void;
}

export type AdminTab = 'new_article' | 'custom_html' | 'articles' | 'faqs' | 'add_images' | 'team_members';

export default function AdminPage({ onViewPost }: AdminPageProps) {
  const { user, loading, logout } = useAuth();

  // Auth form state
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<AdminTab>('new_article');

  // Currently editing post (if passed to NewArticleTab or CustomHtmlTab)
  const [editingPost, setEditingPost] = useState<FirestorePostData | null>(null);

  // Prevent Search Engine Indexing of Admin Dashboard
  useEffect(() => {
    let metaRobots = document.querySelector('meta[name="robots"]');
    const originalContent = metaRobots?.getAttribute('content') || 'index, follow';

    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (metaRobots) {
        metaRobots.setAttribute('content', originalContent);
      }
    };
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      if (authMode === 'login') {
        await loginWithEmail(name, password);
      } else {
        await createCustomUserByAdmin({ name, pass: password, role: 'admin' });
        await loginWithEmail(name, password);
      }
    } catch (err: any) {
      console.error('Authentication error:', err);
      setAuthError(err?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEditPost = (post: FirestorePostData) => {
    setEditingPost(post);
    if (post.isCustomHtml) {
      setActiveTab('custom_html');
    } else {
      setActiveTab('new_article');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1c2433] flex flex-col items-center justify-center text-white p-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#df7e44] mb-3" />
        <p className="font-mono text-xs uppercase tracking-widest text-stone-300">Verifying session security...</p>
      </div>
    );
  }

  // If unauthenticated, show secure login panel
  if (!user) {
    return (
      <div className="min-h-screen bg-[#131924] text-white flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#1c2433] border border-[#2e3c54] rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#0b3c5e] text-[#df7e44] border border-[#2e3c54] mx-auto flex items-center justify-center shadow-inner">
              <Lock className="w-7 h-7" />
            </div>
            <span className="inline-block px-3 py-1 bg-[#df7e44]/10 text-[#df7e44] text-[10px] font-mono font-bold uppercase rounded-full border border-[#df7e44]/20">
              Tricord Digital Portal
            </span>
            <h1 className="font-serif text-2xl font-bold">Admin Authentication</h1>
            <p className="text-xs text-stone-400 font-mono">Sign in to access management dashboard</p>
          </div>

          {authError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs font-mono text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-stone-400 font-bold">Name / Username</label>
              <input
                type="text"
                required
                placeholder="e.g. Admin"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-[#131924] border border-[#2e3c54] rounded-xl text-xs text-white focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-stone-400 font-bold">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#131924] border border-[#2e3c54] rounded-xl text-xs text-white focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white font-mono font-bold uppercase text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{authMode === 'login' ? 'Authenticate & Enter Portal' : 'Register Account'}</span>
            </button>
          </form>

          <div className="pt-2 text-center border-t border-[#2e3c54]">
            <button
              type="button"
              onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError(''); }}
              className="text-stone-400 hover:text-white text-xs font-mono transition-colors cursor-pointer"
            >
              {authMode === 'login' ? "Need to create an account? Register" : "Already registered? Log In"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#181512] flex flex-col font-sans">
      {/* 1. Deep Blue Header (#0b3c5e) */}
      <header className="bg-[#0b3c5e] text-white border-b border-[#1c4b72] shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo & Portal Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#df7e44] text-white flex items-center justify-center font-bold font-serif text-xl shadow-inner shrink-0">
              T
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-lg sm:text-xl tracking-tight text-white">
                  Tricord Digital Admin
                </h1>
              </div>
              <p className="text-[11px] font-mono text-stone-300">Enterprise Publishing & Content Portal</p>
            </div>
          </div>

          {/* Sign Out Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={logout}
              className="px-3.5 py-2 bg-[#164e78] hover:bg-red-950/80 hover:text-red-300 text-stone-200 text-xs font-mono font-bold rounded-xl border border-[#2b6594] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* 2. Top Navigation Bar: 5 Horizontal Tabs */}
        <div className="bg-[#082e49] border-t border-[#12456e] px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2 no-scrollbar">
            {/* Tab 1: New Article */}
            <button
              onClick={() => { setActiveTab('new_article'); setEditingPost(null); }}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'new_article'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>New Article</span>
            </button>

            {/* Tab 2: Custom HTML Blogs */}
            <button
              onClick={() => { setActiveTab('custom_html'); setEditingPost(null); }}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'custom_html'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>Custom HTML Blogs</span>
            </button>

            {/* Tab 3: Articles */}
            <button
              onClick={() => setActiveTab('articles')}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'articles'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Articles</span>
            </button>

            {/* Tab 4: Manage FAQs */}
            <button
              onClick={() => setActiveTab('faqs')}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'faqs'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Manage FAQs</span>
            </button>

            {/* Tab 5: Add Images */}
            <button
              onClick={() => setActiveTab('add_images')}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'add_images'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Add Images</span>
            </button>

            {/* Tab 5: Team Members */}
            <button
              onClick={() => setActiveTab('team_members')}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'team_members'
                  ? 'bg-[#df7e44] text-white shadow-md'
                  : 'text-stone-300 hover:bg-[#12456e] hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Team Members</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area View Handler */}
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {activeTab === 'new_article' && (
          <NewArticleTab
            initialPost={editingPost}
            onPostPublished={() => { setEditingPost(null); setActiveTab('articles'); }}
          />
        )}

        {activeTab === 'custom_html' && (
          <CustomHtmlTab
            initialPost={editingPost}
            onPostPublished={() => { setEditingPost(null); setActiveTab('articles'); }}
          />
        )}

        {activeTab === 'articles' && (
          <ArticlesTab
            onEditPost={handleEditPost}
            onViewPostLive={(slug) => onViewPost && onViewPost(slug)}
            onNavigateToNewArticle={() => { setEditingPost(null); setActiveTab('new_article'); }}
          />
        )}

        {activeTab === 'faqs' && (
          <FaqsTab />
        )}

        {activeTab === 'add_images' && (
          <AddImagesTab />
        )}

        {activeTab === 'team_members' && (
          <TeamMembersTab />
        )}
      </main>
    </div>
  );
}
