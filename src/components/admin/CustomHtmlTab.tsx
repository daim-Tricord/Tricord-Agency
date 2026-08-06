import React, { useState, useEffect, useRef } from 'react';
import { 
  FirestorePostData, 
  saveFirestorePost, 
  MediaAsset, 
  fetchMediaAssets, 
  fetchFirestoreCategories, 
  saveFirestoreCategory 
} from '../../lib/firebase';
import ImageInputWidget from './ImageInputWidget';
import SeoSettingsPanel from './SeoSettingsPanel';
import ArticleLayoutWidthControl from './ArticleLayoutWidthControl';
import { CustomHtmlRenderer } from '../common/CustomHtmlRenderer';
import { 
  Code, 
  Eye, 
  Columns, 
  Sparkles, 
  ImageIcon, 
  Copy, 
  Check, 
  Plus, 
  Send, 
  Trash2, 
  RefreshCw, 
  Globe, 
  Tag, 
  User, 
  Search, 
  Loader2, 
  FileCode, 
  CheckCircle,
  HelpCircle,
  BarChart2,
  Image as ImageSvg,
  X
} from 'lucide-react';

interface CustomHtmlTabProps {
  initialPost?: FirestorePostData | null;
  onPostPublished?: () => void;
}

const AI_SAMPLE_HTML_TEMPLATE = `<!-- AI Generated Custom HTML Blog Landing Page -->
<div class="custom-blog-landing font-sans bg-[#FAF7F2] text-[#181512] rounded-3xl overflow-hidden border border-[#e6dec9] shadow-sm my-4">
  <!-- Hero Section -->
  <header class="bg-gradient-to-br from-[#0b3c5e] to-[#1c2433] text-white p-8 sm:p-12 text-center relative overflow-hidden">
    <span class="inline-block px-3 py-1 bg-[#df7e44] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full mb-4">
      Special Report & Insights
    </span>
    <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight max-w-4xl mx-auto mb-4">
      Building Scalable Enterprise Solutions in 2026
    </h1>
    <p class="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed mb-6">
      Explore the latest architectural strategies, cloud deployments, and AI-driven workflows powering modern digital transformation.
    </p>
    <div class="flex items-center justify-center gap-3 text-xs font-mono text-stone-400">
      <span class="font-bold text-white">Tricord Engineering Team</span>
      <span>•</span>
      <span>August 2026</span>
    </div>
  </header>

  <!-- Feature Grid Columns -->
  <section class="p-8 sm:p-12 max-w-5xl mx-auto space-y-10">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white p-6 rounded-2xl border border-[#e6dec9] space-y-3">
        <div class="w-10 h-10 rounded-xl bg-[#df7e44]/10 text-[#df7e44] flex items-center justify-center font-bold text-lg">
          01
        </div>
        <h3 class="font-serif text-xl font-bold text-[#181512]">Resilient Microservices</h3>
        <p class="text-xs text-[#8c7e73] leading-relaxed">
          Decoupled architectures allow independent deployments, zero-downtime scaling, and strict fault isolation across cloud regions.
        </p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-[#e6dec9] space-y-3">
        <div class="w-10 h-10 rounded-xl bg-[#0b3c5e]/10 text-[#0b3c5e] flex items-center justify-center font-bold text-lg">
          02
        </div>
        <h3 class="font-serif text-xl font-bold text-[#181512]">Zero-Trust Security</h3>
        <p class="text-xs text-[#8c7e73] leading-relaxed">
          Attribute-Based Access Control (ABAC) and encrypted storage layers guarantee absolute data safety for user accounts.
        </p>
      </div>
    </div>

    <!-- Callout Banner -->
    <div class="bg-[#0b3c5e]/5 border-l-4 border-[#0b3c5e] p-6 rounded-r-2xl">
      <h4 class="font-serif font-bold text-base text-[#0b3c5e] mb-1">Architectural Takeaway</h4>
      <p class="text-xs text-[#3a322b] leading-relaxed">
        Always prefer lazy SDK initialization and strict Firestore security rules to prevent token leakage and unauthorized reads.
      </p>
    </div>

    <!-- Lead Capture Form -->
    <div class="bg-white border border-[#e6dec9] p-8 rounded-3xl text-center max-w-xl mx-auto space-y-4">
      <h3 class="font-serif text-2xl font-bold text-[#181512]">Download Full Architecture Blueprint</h3>
      <p class="text-xs text-[#8c7e73]">
        Subscribe to our weekly technology briefing to receive PDF downloads and sample code repositories.
      </p>
      <form onsubmit="event.preventDefault(); alert('Thank you for subscribing to Tricord Insights!');" class="flex flex-col sm:flex-row gap-2 pt-2">
        <input 
          type="email" 
          required 
          placeholder="Enter your work email address..." 
          class="flex-1 px-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]" 
        />
        <button 
          type="submit" 
          class="px-6 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase rounded-xl transition-colors cursor-pointer"
        >
          Subscribe
        </button>
      </form>
    </div>
  </section>
</div>`;

export default function CustomHtmlTab({ initialPost, onPostPublished }: CustomHtmlTabProps) {
  // Metadata States
  const [title, setTitle] = useState(initialPost?.title || '');
  const [contentWidthPercent, setContentWidthPercent] = useState<number>(initialPost?.contentWidthPercent ?? 100);
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [category, setCategory] = useState(initialPost?.category || 'Technology');
  const [categoriesList, setCategoriesList] = useState<string[]>([]);
  const [newCatInput, setNewCatInput] = useState('');
  const [authorName, setAuthorName] = useState(initialPost?.authorLabel || 'Tricord Agency');
  const [authorImage, setAuthorImage] = useState(initialPost?.authorImage || '');
  const [bannerImage, setBannerImage] = useState(initialPost?.coverImage || '');
  const [metaTitle, setMetaTitle] = useState(initialPost?.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(initialPost?.metaDescription || '');
  const [keywords, setKeywords] = useState(initialPost?.keywords || '');
  const [articleTags, setArticleTags] = useState(initialPost?.articleTags || '');
  const [ogTitle, setOgTitle] = useState(initialPost?.ogTitle || '');
  const [ogDescription, setOgDescription] = useState(initialPost?.ogDescription || '');
  const [ogImage, setOgImage] = useState(initialPost?.ogImage || '');
  const [ogType, setOgType] = useState(initialPost?.ogType || 'article');
  const [robots, setRobots] = useState(initialPost?.robots || 'index, follow');
  const [canonicalUrl, setCanonicalUrl] = useState(initialPost?.canonicalUrl || '');
  const [schemaType, setSchemaType] = useState(initialPost?.schemaType || 'BlogPosting');

  // Custom HTML Code State
  const [htmlContent, setHtmlContent] = useState(initialPost?.customHtmlContent || AI_SAMPLE_HTML_TEMPLATE);
  const [viewMode, setViewMode] = useState<'code' | 'preview' | 'split'>('split');
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);

  // Media Assets for Gallery
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [drawerSearch, setDrawerSearch] = useState('');
  const [copiedUrlId, setCopiedUrlId] = useState<string | null>(null);
  const [copiedTagId, setCopiedTagId] = useState<string | null>(null);

  // Status
  const [publishing, setPublishing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    loadCategories();
    loadMediaAssets();
  }, []);

  const loadCategories = async () => {
    try {
      const list = await fetchFirestoreCategories();
      setCategoriesList(list);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const loadMediaAssets = async () => {
    setMediaLoading(true);
    try {
      const data = await fetchMediaAssets();
      setMediaAssets(data);
    } catch (err) {
      console.error('Error fetching media assets:', err);
    } finally {
      setMediaLoading(false);
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!initialPost) {
      const autoSlug = val.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-');
      setSlug(autoSlug);
    }
  };

  const handleAddCategory = async () => {
    if (!newCatInput.trim()) return;
    try {
      await saveFirestoreCategory(newCatInput.trim());
      setCategoriesList(prev => [...new Set([...prev, newCatInput.trim()])]);
      setCategory(newCatInput.trim());
      setNewCatInput('');
    } catch (err) {
      console.error('Error saving category:', err);
    }
  };

  // Stats calculation
  const lineCount = htmlContent ? htmlContent.split('\n').length : 0;
  const charLength = htmlContent ? htmlContent.length : 0;
  const imgTagCount = (htmlContent.match(/<img\b[^>]*>/gi) || []).length;

  const copyImageTagToClipboard = (url: string, name: string, id: string) => {
    const tag = `<img src="${url}" alt="${name.replace(/"/g, '&quot;')}" class="w-full h-auto rounded-xl my-4" />`;
    navigator.clipboard.writeText(tag);
    setCopiedTagId(id);
    setTimeout(() => setCopiedTagId(null), 2000);
  };

  const handlePublish = async () => {
    setStatusMsg(null);
    if (!htmlContent.trim()) {
      setStatusMsg({ text: 'HTML code editor is empty. Please enter custom HTML code.', type: 'error' });
      return;
    }

    // Extract title from <h1> if title field was left empty
    let finalTitle = title.trim();
    if (!finalTitle) {
      const h1Match = htmlContent.match(/<h1\b[^>]*>(.*?)<\/h1>/i);
      if (h1Match && h1Match[1]) {
        // Strip inner HTML tags
        finalTitle = h1Match[1].replace(/<[^>]+>/g, '').trim();
      }
    }
    if (!finalTitle) {
      finalTitle = `Custom HTML Article - ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
    }
    setTitle(finalTitle);

    setPublishing(true);
    try {
      const rawSlug = slug.trim() || finalTitle;
      const postSlug = rawSlug.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '') || `html-post-${Date.now()}`;
      setSlug(postSlug);

      const postData: FirestorePostData = {
        id: initialPost?.id || `post_${Date.now()}`,
        slug: postSlug,
        title: finalTitle,
        contentWidthPercent,
        category,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        badge: 'CUSTOM HTML',
        authorLabel: authorName || 'Tricord Agency',
        authorImage: authorImage || '',
        summary: metaDescription || finalTitle,
        coverImage: bannerImage ? bannerImage.trim() : '',
        isCustomHtml: true,
        customHtmlContent: htmlContent,
        metaTitle: metaTitle || finalTitle,
        metaDescription: metaDescription || finalTitle,
        keywords,
        articleTags,
        ogTitle: ogTitle || metaTitle || finalTitle,
        ogDescription: ogDescription || metaDescription || finalTitle,
        ogImage: ogImage || bannerImage,
        ogType: ogType || 'article',
        robots,
        canonicalUrl: canonicalUrl || `https://tricord.agency/updates/${postSlug}`,
        schemaType: schemaType || 'BlogPosting',
        createdAt: initialPost?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await saveFirestorePost(postData);
      setStatusMsg({ text: `Successfully published Custom HTML Article "${finalTitle}"!`, type: 'success' });
      if (onPostPublished) onPostPublished();
    } catch (err: any) {
      console.error('Error publishing custom HTML post:', err);
      setStatusMsg({ text: err?.message || 'Failed to publish post.', type: 'error' });
    } finally {
      setPublishing(false);
    }
  };

  const filteredAssets = mediaAssets.filter(a => a.name.toLowerCase().includes(drawerSearch.toLowerCase()));

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="custom-html-tab">
      {statusMsg && (
        <div
          className={`p-4 rounded-xl text-xs font-mono border flex items-center gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Main 2-Column Grid Layout: 8-col Main Content, 4-col Sticky SEO Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content Column (Left - 8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Article Metadata Configuration Card */}
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6dec9]/60 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#181512]">1. Article Metadata Configuration</h3>
                <p className="text-xs text-[#8c7e73] font-mono">Configure title, URL slug, category, author, and featured image.</p>
              </div>
              <button
                type="button"
                onClick={() => setHtmlContent(AI_SAMPLE_HTML_TEMPLATE)}
                className="px-3 py-1.5 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 text-[#df7e44] border border-[#df7e44]/30 text-xs font-mono font-bold uppercase rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Load AI Sample Code</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Article Title */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Cloud Native Architecture Guide"
                  value={title}
                  onChange={handleTitleChange}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] font-semibold focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* URL Slug */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">URL Slug (/updates/[slug])</label>
                <input
                  type="text"
                  placeholder="e.g. cloud-architecture-guide"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Category</label>
                <div className="flex gap-2">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="flex-1 px-3 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-medium text-[#181512] focus:outline-none focus:border-[#df7e44]"
                  >
                    {categoriesList.map((cat, i) => (
                      <option key={i} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="+ Add custom category..."
                    value={newCatInput}
                    onChange={(e) => setNewCatInput(e.target.value)}
                    className="flex-1 px-3 py-1 bg-[#FAF7F2] border border-[#e6dec9] rounded-lg text-[11px] text-[#181512]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCategory}
                    className="px-3 py-1 bg-[#df7e44] text-white text-[11px] font-mono font-bold rounded-lg hover:bg-[#cc6c34] cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Author Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Author Name</label>
                <input
                  type="text"
                  placeholder="e.g. Tricord Agency"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Banner Image URL */}
              <ImageInputWidget
                label="Featured Banner Image"
                value={bannerImage}
                onChange={(url) => setBannerImage(url)}
                placeholder="https://images.unsplash.com/... or upload file"
              />
            </div>
          </div>

          {/* Article Container Width Control */}
          <ArticleLayoutWidthControl
            contentWidthPercent={contentWidthPercent}
            setContentWidthPercent={setContentWidthPercent}
          />

          {/* Editor Controls Bar */}
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#e6dec9]">
              <button
                type="button"
                onClick={() => setViewMode('code')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'code' ? 'bg-[#1c2433] text-white shadow-xs' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>Code Editor</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'split' ? 'bg-[#1c2433] text-white shadow-xs' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>Split View</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'preview' ? 'bg-[#1c2433] text-white shadow-xs' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </button>
            </div>

            {/* Stats Bar */}
            <div className="flex items-center gap-4 text-xs font-mono text-[#8c7e73]">
              <div className="flex items-center gap-1">
                <span className="font-bold text-[#181512]">{lineCount}</span> Lines
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <span className="font-bold text-[#181512]">{charLength}</span> Chars
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <span className="font-bold text-[#df7e44]">{imgTagCount}</span> Image Tags
              </div>
            </div>

            {/* Open Image Gallery Launcher Button */}
            <button
              type="button"
              onClick={() => setGalleryModalOpen(true)}
              className="px-3.5 py-1.5 bg-[#1c2433] hover:bg-[#2a364f] text-white text-xs font-mono font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#df7e44]" />
              <span>Open Image Gallery</span>
            </button>
          </div>

          {/* Editor & Preview Workspace Container */}
          <div className="space-y-4">
            <div className="bg-[#131924] border border-[#2e3c54] rounded-2xl overflow-hidden shadow-xl">
              {/* Top Code Bar */}
              <div className="bg-[#1c2433] px-4 py-2.5 border-b border-[#2e3c54] flex justify-between items-center text-xs font-mono text-stone-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-stone-300 font-bold">index.html</span>
                </div>
                <button
                  type="button"
                  onClick={() => setHtmlContent('')}
                  className="text-stone-500 hover:text-red-400 text-[11px] transition-colors cursor-pointer"
                >
                  Clear Editor
                </button>
              </div>

              {/* View Mode Switcher Rendering */}
              {viewMode === 'code' && (
                <div className="p-4">
                  <textarea
                    ref={textareaRef}
                    value={htmlContent}
                    onChange={(e) => setHtmlContent(e.target.value)}
                    rows={24}
                    className="w-full bg-transparent text-stone-200 font-mono text-xs leading-relaxed focus:outline-none resize-y"
                    placeholder="Paste or write raw HTML code here..."
                    spellCheck={false}
                  />
                </div>
              )}

              {viewMode === 'preview' && (
                <div className="bg-[#FAF7F2] p-6 min-h-[500px]">
                  <CustomHtmlRenderer html={htmlContent} className="prose max-w-none" />
                </div>
              )}

              {viewMode === 'split' && (
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#2e3c54]">
                  {/* Code Panel */}
                  <div className="p-4 bg-[#131924]">
                    <textarea
                      ref={textareaRef}
                      value={htmlContent}
                      onChange={(e) => setHtmlContent(e.target.value)}
                      rows={22}
                      className="w-full bg-transparent text-stone-200 font-mono text-xs leading-relaxed focus:outline-none resize-none"
                      placeholder="Paste raw HTML code..."
                      spellCheck={false}
                    />
                  </div>

                  {/* Live Render Panel */}
                  <div className="p-4 bg-[#FAF7F2] min-h-[450px] overflow-y-auto">
                    <CustomHtmlRenderer html={htmlContent} className="prose max-w-none" />
                  </div>
                </div>
              )}
            </div>

            {/* Action Footer Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              {statusMsg ? (
                <div
                  className={`p-3.5 rounded-xl text-xs font-mono border flex items-center gap-2.5 flex-1 w-full ${
                    statusMsg.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-red-50 text-red-800 border-red-200'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{statusMsg.text}</span>
                </div>
              ) : (
                <div className="text-xs font-mono text-[#8c7e73] hidden sm:block">
                  Ready to publish raw custom HTML post to database.
                </div>
              )}

              <button
                type="button"
                onClick={handlePublish}
                disabled={publishing}
                className="px-8 py-3.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50 w-full sm:w-auto"
              >
                {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{publishing ? 'Publishing Post...' : 'Publish Custom HTML Article'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (Image Asset Gallery + SEO Suite) */}
        <div className="lg:col-span-4 space-y-6 sticky top-6">
          {/* 1. Image Asset Gallery Launcher Widget (Just above SEO panel) */}
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-5 space-y-3.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#e6dec9]/60 pb-3">
              <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase">
                <ImageIcon className="w-4 h-4" />
                <span>Image Asset Gallery</span>
              </div>
              <span className="px-2.5 py-0.5 bg-[#df7e44]/10 text-[#df7e44] text-[10px] font-mono font-bold rounded-full border border-[#df7e44]/20">
                {mediaAssets.length} Photos
              </span>
            </div>

            <p className="text-xs text-[#8c7e73] leading-relaxed">
              Browse hosted media photos, upload new assets, and copy HTML <code className="text-[#df7e44] font-mono">&lt;img&gt;</code> tags directly to your clipboard.
            </p>

            <button
              type="button"
              onClick={() => setGalleryModalOpen(true)}
              className="w-full py-3 px-4 bg-[#1c2433] hover:bg-[#2a364f] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-[#df7e44]" />
              <span>Open Gallery & Select Pictures</span>
            </button>
          </div>

          {/* 2. SEO & Schema Settings Panel */}
          <SeoSettingsPanel
            canonicalUrl={canonicalUrl}
            setCanonicalUrl={setCanonicalUrl}
            metaTitle={metaTitle}
            setMetaTitle={setMetaTitle}
            metaDescription={metaDescription}
            setMetaDescription={setMetaDescription}
            keywords={keywords}
            setKeywords={setKeywords}
            articleTags={articleTags}
            setArticleTags={setArticleTags}
            ogTitle={ogTitle}
            setOgTitle={setOgTitle}
            ogDescription={ogDescription}
            setOgDescription={setOgDescription}
            ogImage={ogImage}
            setOgImage={setOgImage}
            ogType={ogType}
            setOgType={setOgType}
            robots={robots}
            setRobots={setRobots}
            schemaType={schemaType}
            setSchemaType={setSchemaType}
            fallbackTitle={title}
            fallbackDescription={metaDescription || title}
            fallbackImage={bannerImage}
            slug={slug}
          />
        </div>
      </div>

      {/* Media Gallery & Insert Tag Modal Overlay */}
      {galleryModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 border border-[#e6dec9] shadow-2xl space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#e6dec9]/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#df7e44]/10 rounded-xl text-[#df7e44]">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#181512]">Media Asset Gallery</h3>
                  <p className="text-xs text-[#8c7e73] font-mono">Select images to copy HTML tags or direct image URLs</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadMediaAssets}
                  className="p-2 hover:bg-[#FAF7F2] text-[#8c7e73] rounded-xl border border-[#e6dec9] transition-colors cursor-pointer"
                  title="Refresh image gallery"
                >
                  <RefreshCw className={`w-4 h-4 ${mediaLoading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="p-2 hover:bg-stone-100 rounded-xl text-[#8c7e73] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Add Image to Gallery */}
            <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#e6dec9]">
              <ImageInputWidget
                label="Add New Image to Gallery"
                value=""
                onChange={(newUrl) => {
                  if (newUrl) {
                    loadMediaAssets();
                  }
                }}
                placeholder="Upload file or paste image URL to add to gallery..."
              />
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#8c7e73] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search hosted images by name..."
                value={drawerSearch}
                onChange={(e) => setDrawerSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            {/* Media Assets Grid */}
            {mediaLoading ? (
              <div className="py-12 text-center text-xs font-mono text-[#8c7e73] flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-[#df7e44]" />
                <span>Loading image gallery...</span>
              </div>
            ) : filteredAssets.length === 0 ? (
              <div className="py-12 text-center text-xs font-mono text-[#8c7e73] border border-dashed border-[#e6dec9] rounded-2xl">
                No image assets found. Upload images above or in Tab 4 ("Add Images").
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[380px] overflow-y-auto pr-1">
                {filteredAssets.map((asset) => {
                  const isCopied = copiedUrlId === asset.id;
                  const isTagCopied = copiedTagId === asset.id;

                  return (
                    <div
                      key={asset.id}
                      className="bg-[#FAF7F2] border border-[#e6dec9] hover:border-[#df7e44] rounded-2xl p-3 flex flex-col justify-between transition-all group"
                    >
                      <div className="aspect-video w-full rounded-xl bg-stone-200 overflow-hidden border border-[#e6dec9] mb-2.5 relative">
                        <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>

                      <div className="space-y-2">
                        <div>
                          <h5 className="font-serif font-bold text-xs text-[#181512] truncate" title={asset.name}>
                            {asset.name}
                          </h5>
                          <p className="text-[10px] font-mono text-[#8c7e73]">{asset.size}</p>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => copyImageTagToClipboard(asset.url, asset.name, asset.id)}
                            className="flex-1 py-1.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-[10px] font-mono font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                          >
                            {isTagCopied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isTagCopied ? 'Tag Copied!' : 'Copy Tag'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(asset.url);
                              setCopiedUrlId(asset.id);
                              setTimeout(() => setCopiedUrlId(null), 2000);
                            }}
                            className="px-2.5 py-1.5 bg-white hover:bg-stone-100 text-[#181512] border border-[#e6dec9] text-[10px] font-mono font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                            title="Copy raw direct URL"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#df7e44]" />}
                            <span>{isCopied ? 'Copied' : 'URL'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex justify-end pt-4 border-t border-[#e6dec9]/60">
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="px-6 py-2.5 bg-[#1c2433] hover:bg-[#2a364f] text-white text-xs font-mono font-bold uppercase rounded-xl transition-colors cursor-pointer"
              >
                Done / Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
