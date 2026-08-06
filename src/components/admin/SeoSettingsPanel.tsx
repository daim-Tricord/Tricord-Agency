import React, { useState } from 'react';
import ImageInputWidget from './ImageInputWidget';
import {
  Globe,
  Share2,
  Code2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Search,
  Tag,
  Link,
  Eye,
  ChevronDown,
  ChevronUp,
  FileText,
  Copy,
  Check
} from 'lucide-react';

interface SeoSettingsPanelProps {
  canonicalUrl: string;
  setCanonicalUrl: (val: string) => void;
  metaTitle: string;
  setMetaTitle: (val: string) => void;
  metaDescription: string;
  setMetaDescription: (val: string) => void;
  keywords: string;
  setKeywords: (val: string) => void;
  articleTags: string;
  setArticleTags: (val: string) => void;
  ogTitle: string;
  setOgTitle: (val: string) => void;
  ogDescription: string;
  setOgDescription: (val: string) => void;
  ogImage: string;
  setOgImage: (val: string) => void;
  ogType: string;
  setOgType: (val: string) => void;
  robots: string;
  setRobots: (val: string) => void;
  schemaType: string;
  setSchemaType: (val: string) => void;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: string;
  slug?: string;
}

export default function SeoSettingsPanel({
  canonicalUrl,
  setCanonicalUrl,
  metaTitle,
  setMetaTitle,
  metaDescription,
  setMetaDescription,
  keywords,
  setKeywords,
  articleTags,
  setArticleTags,
  ogTitle,
  setOgTitle,
  ogDescription,
  setOgDescription,
  ogImage,
  setOgImage,
  ogType,
  setOgType,
  robots,
  setRobots,
  schemaType,
  setSchemaType,
  fallbackTitle = '',
  fallbackDescription = '',
  fallbackImage = '',
  slug = ''
}: SeoSettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<'search' | 'opengraph' | 'schema' | 'preview'>('search');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  // Computed values
  const displayTitle = metaTitle.trim() || fallbackTitle.trim() || 'Article Title';
  const displayDesc = metaDescription.trim() || fallbackDescription.trim() || 'Article summary description snippet for search engines...';
  const displayImage = ogImage.trim() || fallbackImage.trim() || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80';
  const displayCanonical = canonicalUrl.trim() || `https://tricord.agency/insights/${slug || 'article-slug'}`;
  const displayOgTitle = ogTitle.trim() || displayTitle;
  const displayOgDesc = ogDescription.trim() || displayDesc;

  // SEO Score Calculation
  let score = 0;
  if (metaTitle.trim().length >= 20) score += 20;
  if (metaDescription.trim().length >= 40) score += 20;
  if (canonicalUrl.trim().length > 5) score += 15;
  if (ogImage.trim() || fallbackImage.trim()) score += 15;
  if (keywords.trim().length > 2) score += 10;
  if (articleTags.trim().length > 2) score += 10;
  if (robots) score += 10;

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": schemaType || "BlogPosting",
    "headline": displayTitle,
    "description": displayDesc,
    "image": [displayImage],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": displayCanonical
    },
    "author": {
      "@type": "Organization",
      "name": "Tricord Agency",
      "url": "https://tricord.agency"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Tricord Agency",
      "logo": {
        "@type": "ImageObject",
        "url": "https://tricord.agency/logo.png"
      }
    },
    ...(keywords ? { "keywords": keywords } : {})
  };

  const handleAutoFillSchema = () => {
    const effectiveTitle = fallbackTitle.trim() || metaTitle.trim() || 'Article Title';
    const effectiveDesc = fallbackDescription.trim() || metaDescription.trim() || 'Comprehensive guide and insights article.';

    setMetaTitle(effectiveTitle);
    setMetaDescription(effectiveDesc);
    setOgTitle(effectiveTitle);
    setOgDescription(effectiveDesc);
    if (fallbackImage) setOgImage(fallbackImage);
    if (slug) setCanonicalUrl(`https://tricord.agency/insights/${slug}`);

    // Generate keywords if empty
    if (!keywords && effectiveTitle) {
      const generatedKeywords = effectiveTitle
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 3)
        .slice(0, 6)
        .join(', ');
      if (generatedKeywords) setKeywords(generatedKeywords);
    }

    // Generate article tags if empty
    if (!articleTags && effectiveTitle) {
      const generatedTags = effectiveTitle
        .split(' ')
        .filter(w => w.length > 3)
        .slice(0, 4)
        .join(', ');
      if (generatedTags) setArticleTags(generatedTags);
    }

    if (!schemaType) setSchemaType('BlogPosting');

    setActiveTab('schema');
    setCopiedCode(false);
  };

  const generatedHtmlSnippet = `<!-- SEO Meta Tags -->
<title>${displayTitle} | Tricord Agency</title>
<meta name="description" content="${displayDesc.replace(/"/g, '&quot;')}" />
<meta name="keywords" content="${keywords.replace(/"/g, '&quot;')}" />
<meta name="robots" content="${robots || 'index, follow'}" />
<link rel="canonical" href="${displayCanonical}" />

<!-- Open Graph / Facebook / LinkedIn -->
<meta property="og:type" content="${ogType || 'article'}" />
<meta property="og:title" content="${displayOgTitle.replace(/"/g, '&quot;')}" />
<meta property="og:description" content="${displayOgDesc.replace(/"/g, '&quot;')}" />
<meta property="og:image" content="${displayImage}" />
<meta property="og:url" content="${displayCanonical}" />
<meta property="og:site_name" content="Tricord Agency" />
${articleTags
  ? articleTags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)
      .map(t => `<meta property="article:tag" content="${t.replace(/"/g, '&quot;')}" />`)
      .join('\n')
  : ''}

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${displayOgTitle.replace(/"/g, '&quot;')}" />
<meta name="twitter:description" content="${displayOgDesc.replace(/"/g, '&quot;')}" />
<meta name="twitter:image" content="${displayImage}" />

<!-- Schema.org Structured Data (JSON-LD) -->
<script type="application/ld+json">
${JSON.stringify(jsonLdSchema, null, 2)}
</script>`;

  const copyCode = () => {
    navigator.clipboard.writeText(generatedHtmlSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="bg-white border border-[#e6dec9] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs w-full max-w-full overflow-hidden" id="seo-settings-panel">
      {/* Header Banner */}
      <div className="border-b border-[#e6dec9]/60 pb-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[#df7e44] text-[11px] font-mono font-bold uppercase tracking-wide min-w-0">
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">SEO & Open Graph Suite</span>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-stone-400 hover:text-[#181512] rounded-lg cursor-pointer shrink-0"
            title={isExpanded ? 'Collapse Panel' : 'Expand Panel'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        <div>
          <h3 className="font-serif text-base font-bold text-[#181512] leading-tight">
            Search Engine Optimization (SEO) & Open Graph
          </h3>
          <p className="text-[11px] text-[#8c7e73] mt-0.5 leading-snug">
            Canonical links, Open Graph social tags, keywords, and live previews.
          </p>
        </div>

        {/* Action Row: Score Badge + Auto-Fill Button */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {/* SEO Health Score Badge */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] border border-[#e6dec9] px-2.5 py-1 rounded-lg text-xs font-mono">
            <span className="text-[#8c7e73] font-bold uppercase text-[10px]">SEO Score:</span>
            <span
              className={`font-bold text-xs ${
                score >= 80 ? 'text-emerald-600' : score >= 50 ? 'text-amber-600' : 'text-red-500'
              }`}
            >
              {score}%
            </span>
          </div>

          <button
            type="button"
            onClick={handleAutoFillSchema}
            className="px-2.5 py-1 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 border border-[#df7e44]/30 text-[#df7e44] text-[11px] font-mono font-bold uppercase rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Auto-generate and populate JSON-LD Schema & SEO tags from article content"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Auto-Fill Schema</span>
          </button>
        </div>
      </div>

      {isExpanded && (
        <>
          {/* SEO Sub-navigation Tabs (2x2 Grid) */}
          <div className="grid grid-cols-2 gap-1.5 border-b border-[#e6dec9] pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('search')}
              className={`px-2 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center min-w-0 ${
                activeTab === 'search'
                  ? 'bg-[#181512] text-white'
                  : 'bg-[#FAF7F2] text-[#8c7e73] hover:text-[#181512] border border-[#e6dec9]'
              }`}
            >
              <Search className="w-3 h-3 text-[#df7e44] shrink-0" />
              <span className="truncate">1. Meta & Links</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('opengraph')}
              className={`px-2 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center min-w-0 ${
                activeTab === 'opengraph'
                  ? 'bg-[#181512] text-white'
                  : 'bg-[#FAF7F2] text-[#8c7e73] hover:text-[#181512] border border-[#e6dec9]'
              }`}
            >
              <Share2 className="w-3 h-3 text-[#df7e44] shrink-0" />
              <span className="truncate">2. Social Cards</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('schema')}
              className={`px-2 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center min-w-0 ${
                activeTab === 'schema'
                  ? 'bg-[#181512] text-white'
                  : 'bg-[#FAF7F2] text-[#8c7e73] hover:text-[#181512] border border-[#e6dec9]'
              }`}
            >
              <Code2 className="w-3 h-3 text-[#df7e44] shrink-0" />
              <span className="truncate">3. Schema & Tags</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`px-2 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center min-w-0 ${
                activeTab === 'preview'
                  ? 'bg-[#181512] text-white'
                  : 'bg-[#FAF7F2] text-[#8c7e73] hover:text-[#181512] border border-[#e6dec9]'
              }`}
            >
              <Eye className="w-3 h-3 text-[#df7e44] shrink-0" />
              <span className="truncate">4. Live Preview</span>
            </button>
          </div>

          {/* TAB 1: SEARCH ENGINE META & CANONICAL URL */}
          {activeTab === 'search' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Meta Title */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <FileText className="w-3.5 h-3.5 text-[#df7e44] shrink-0" />
                    <span className="truncate">SEO Page Title (`&lt;title&gt;`)</span>
                  </div>
                  <span
                    className={`text-[10px] ${
                      metaTitle.length > 60 ? 'text-amber-600 font-bold' : 'text-stone-400'
                    }`}
                  >
                    {metaTitle.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={80}
                  placeholder={fallbackTitle || 'e.g. Enterprise Cloud Security Frameworks | Tricord Insights'}
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] font-semibold focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73]">
                  Displayed in browser tabs and Google search engine results pages.
                </p>
              </div>

              {/* Canonical URL */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Link className="w-3.5 h-3.5 text-[#df7e44] shrink-0" />
                    <span className="truncate">Canonical URL</span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-normal">Master link</span>
                </div>
                <input
                  type="url"
                  placeholder={`e.g. https://tricord.agency/insights/${slug || 'article-slug'}`}
                  value={canonicalUrl}
                  onChange={(e) => setCanonicalUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73]">
                  Tells Google and web crawlers the authoritative URL for this article.
                </p>
              </div>

              {/* Meta Description */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <span className="truncate">Meta Description</span>
                  <span
                    className={`text-[10px] ${
                      metaDescription.length > 160 ? 'text-amber-600 font-bold' : 'text-stone-400'
                    }`}
                  >
                    {metaDescription.length}/160
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={220}
                  placeholder={fallbackDescription || 'Enter a concise 1-2 sentence summary of this post for Google search snippets...'}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] leading-relaxed focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Meta Keywords */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <Tag className="w-3.5 h-3.5 text-[#df7e44] shrink-0" />
                  <span>Meta Keywords</span>
                </div>
                <input
                  type="text"
                  placeholder="e.g. cloud security, enterprise architecture, devops"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73]">Comma-separated target keywords.</p>
              </div>

              {/* Robots Meta Directive */}
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <span>Search Indexing (`robots`)</span>
                </div>
                <select
                  value={robots}
                  onChange={(e) => setRobots(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                >
                  <option value="index, follow">index, follow (Standard)</option>
                  <option value="noindex, follow">noindex, follow (No Index)</option>
                  <option value="index, nofollow">index, nofollow (No Follow)</option>
                  <option value="noindex, nofollow">noindex, nofollow (Private)</option>
                </select>
                <p className="text-[10px] text-[#8c7e73]">Controls search indexing rules.</p>
              </div>
            </div>
          )}

          {/* TAB 2: OPEN GRAPH & SOCIAL MEDIA CARDS */}
          {activeTab === 'opengraph' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#e6dec9] text-[11px] text-[#8c7e73] space-y-1">
                <span className="font-mono font-bold text-[#181512] uppercase block">
                  Social Sharing Configuration
                </span>
                <p className="leading-snug">
                  Determines display on Facebook, LinkedIn, Twitter/X, WhatsApp, and Slack.
                </p>
              </div>

              {/* OG Title */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Open Graph Title (`og:title`)
                </label>
                <input
                  type="text"
                  placeholder={metaTitle || fallbackTitle || 'Custom Open Graph Title'}
                  value={ogTitle}
                  onChange={(e) => setOgTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] font-semibold focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73]">Defaults to Meta Title if blank.</p>
              </div>

              {/* OG Description */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Open Graph Description (`og:description`)
                </label>
                <textarea
                  rows={2}
                  placeholder={metaDescription || fallbackDescription || 'Custom social share description snippet...'}
                  value={ogDescription}
                  onChange={(e) => setOgDescription(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] leading-relaxed focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* OG Image Selector */}
              <div className="space-y-1">
                <ImageInputWidget
                  label="Social Banner Image (`og:image`)"
                  value={ogImage}
                  onChange={(url) => setOgImage(url)}
                  placeholder={fallbackImage || 'https://images.unsplash.com/... or upload'}
                />
              </div>

              {/* OG Type */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Open Graph Type (`og:type`)
                </label>
                <select
                  value={ogType}
                  onChange={(e) => setOgType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                >
                  <option value="article">article (Blog post, article)</option>
                  <option value="website">website (Homepage, landing)</option>
                  <option value="blog">blog (Blog homepage)</option>
                </select>
              </div>

              {/* Article Tags */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Article Social Tags (`article:tag`)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cybersecurity, AI Tools, Tech"
                  value={articleTags}
                  onChange={(e) => setArticleTags(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
                <p className="text-[10px] text-[#8c7e73]">Comma-separated tags for social media.</p>
              </div>
            </div>
          )}

          {/* TAB 3: SCHEMA.ORG & STRUCTURED DATA */}
          {activeTab === 'schema' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Schema.org Type */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  JSON-LD Schema Type (`@type`)
                </label>
                <select
                  value={schemaType}
                  onChange={(e) => setSchemaType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                >
                  <option value="BlogPosting">BlogPosting (Blog Article)</option>
                  <option value="Article">Article (General Article)</option>
                  <option value="NewsArticle">NewsArticle (Press Release)</option>
                  <option value="TechArticle">TechArticle (Technical Guide)</option>
                  <option value="WebPage">WebPage (General Web Page)</option>
                </select>
                <p className="text-[10px] text-[#8c7e73]">
                  Structures data for Google Search Rich Snippets and AI crawlers.
                </p>
              </div>

              {/* HTML Code Snippet Output Box */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase text-[#8c7e73]">
                  <span>Generated Head Meta Code</span>
                  <button
                    type="button"
                    onClick={copyCode}
                    className="text-[#df7e44] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-3 bg-[#181512] text-stone-300 font-mono text-[10px] rounded-xl overflow-x-auto max-w-full max-h-48 leading-relaxed border border-[#2e3c54] whitespace-pre-wrap break-all">
                  {generatedHtmlSnippet}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 4: LIVE PREVIEWS */}
          {activeTab === 'preview' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Google Search Snippet Card */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Google Search Result Preview
                </span>
                <div className="bg-white border border-[#e6dec9] p-3.5 rounded-xl space-y-1 shadow-xs w-full max-w-full overflow-hidden">
                  <div className="text-[11px] font-mono text-emerald-700 truncate">
                    {displayCanonical}
                  </div>
                  <div className="text-sm font-serif font-bold text-[#1a0dab] hover:underline cursor-pointer line-clamp-2 leading-tight">
                    {displayTitle} | Tricord Agency
                  </div>
                  <div className="text-xs text-[#4d5156] leading-relaxed line-clamp-2">
                    {displayDesc}
                  </div>
                </div>
              </div>

              {/* Social Media Link Card Preview */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold uppercase text-[#8c7e73] block">
                  Social Share Preview Card
                </span>
                <div className="bg-[#FAF7F2] border border-[#e6dec9] rounded-2xl overflow-hidden w-full max-w-full shadow-xs">
                  <div className="h-36 bg-stone-200 overflow-hidden relative">
                    <img
                      src={displayImage}
                      alt="Open Graph Banner Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="p-3 space-y-1 bg-white border-t border-[#e6dec9]">
                    <span className="text-[9px] font-mono uppercase text-[#8c7e73] font-bold block">
                      TRICORD.AGENCY
                    </span>
                    <h4 className="font-serif font-bold text-xs text-[#181512] line-clamp-2 leading-tight">
                      {displayOgTitle}
                    </h4>
                    <p className="text-[11px] text-[#8c7e73] line-clamp-2 leading-relaxed">
                      {displayOgDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
