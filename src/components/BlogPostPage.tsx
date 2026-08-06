import React, { useEffect, useState } from "react";
import { BlogPost, POSTS } from "../lib/posts";
import { fetchFirestorePostBySlug, FirestorePostData, PostBlock, DEFAULT_FAQS } from "../lib/firebase";
import { AlertCircle, CheckCircle, Info, ArrowRight, ExternalLink, HelpCircle } from "lucide-react";
import FaqSection from "./FaqSection";
import { CustomHtmlRenderer } from "./common/CustomHtmlRenderer";

interface BlogPostPageProps {
  post?: BlogPost;
  slugOrId?: string;
  onBack: () => void;
  onSelectPost: (id: string) => void;
}

export default function BlogPostPage({ post: initialPost, slugOrId, onBack, onSelectPost }: BlogPostPageProps) {
  const [post, setPost] = useState<BlogPost | null>(initialPost || null);
  const [loading, setLoading] = useState<boolean>(!initialPost && !!slugOrId);
  const [copied, setCopied] = useState(false);

  // Load from Firestore if slugOrId is given or post needs updating
  useEffect(() => {
    let isMounted = true;
    const identifier = slugOrId || initialPost?.slug || initialPost?.id;

    if (identifier) {
      setLoading(true);
      fetchFirestorePostBySlug(identifier)
        .then((fsPost) => {
          if (isMounted) {
            if (fsPost) {
              setPost({
                id: fsPost.id,
                slug: fsPost.slug,
                title: fsPost.title,
                titleAlign: fsPost.titleAlign,
                contentWidthPercent: fsPost.contentWidthPercent ?? 100,
                category: fsPost.category,
                date: fsPost.date,
                badge: fsPost.badge,
                authorLabel: fsPost.authorLabel,
                authorImage: fsPost.authorImage,
                summary: fsPost.summary,
                excerpt: fsPost.summary,
                coverImage: fsPost.coverImage,
                coverImageAlt: fsPost.coverImageAlt,
                isCustomHtml: fsPost.isCustomHtml,
                customHtmlContent: fsPost.customHtmlContent,
                metaTitle: fsPost.metaTitle,
                metaDescription: fsPost.metaDescription,
                keywords: fsPost.keywords,
                articleTags: fsPost.articleTags,
                ogTitle: fsPost.ogTitle,
                ogDescription: fsPost.ogDescription,
                ogImage: fsPost.ogImage,
                ogType: fsPost.ogType,
                robots: fsPost.robots || "index, follow",
                canonicalUrl: fsPost.canonicalUrl,
                schemaType: fsPost.schemaType || "BlogPosting",
                blocks: fsPost.blocks,
                content: fsPost.content,
              });
            } else if (initialPost) {
              setPost(initialPost);
            } else {
              const fallback = POSTS.find((p) => p.slug === identifier || p.id === identifier);
              setPost(fallback || null);
            }
            setLoading(false);
          }
        })
        .catch((err) => {
          console.error("Error loading post from Firestore:", err);
          if (isMounted) {
            if (initialPost) setPost(initialPost);
            setLoading(false);
          }
        });
    } else if (initialPost) {
      setPost(initialPost);
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [slugOrId, initialPost]);

  // Dynamically inject full SEO tags into document head
  useEffect(() => {
    if (!post) return;

    const originalTitle = document.title;
    const pageTitle = post.metaTitle ? `${post.metaTitle} | Tricord Agency` : `${post.title} | Tricord Agency Insights`;
    document.title = pageTitle;

    const setMetaTag = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const metaDesc = post.metaDescription || post.excerpt || post.summary || "";
    const canonical = post.canonicalUrl || `https://tricord.agency/insights/${post.slug}`;
    const ogTitleVal = post.ogTitle || post.metaTitle || post.title;
    const ogDescVal = post.ogDescription || post.metaDescription || post.excerpt || post.summary || "";
    const ogImgVal = post.ogImage || post.coverImage || "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80";

    setMetaTag('meta[name="description"]', "name", "description", metaDesc);
    if (post.keywords) {
      setMetaTag('meta[name="keywords"]', "name", "keywords", post.keywords);
    }
    setMetaTag('meta[name="robots"]', "name", "robots", post.robots || "index, follow");

    // Open Graph Tags
    setMetaTag('meta[property="og:title"]', "property", "og:title", ogTitleVal);
    setMetaTag('meta[property="og:description"]', "property", "og:description", ogDescVal);
    setMetaTag('meta[property="og:image"]', "property", "og:image", ogImgVal);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonical);
    setMetaTag('meta[property="og:type"]', "property", "og:type", post.ogType || "article");
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "Tricord Agency");

    // Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", ogTitleVal);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", ogDescVal);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", ogImgVal);

    // Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", canonical);

    // Dynamic Article Tags Injection
    const existingArticleTags = document.querySelectorAll('meta[property="article:tag"]');
    existingArticleTags.forEach(el => el.remove());

    if (post.articleTags) {
      const tagsList = post.articleTags.split(',').map(t => t.trim()).filter(Boolean);
      tagsList.forEach(tag => {
        const tagMeta = document.createElement("meta");
        tagMeta.setAttribute("property", "article:tag");
        tagMeta.setAttribute("content", tag);
        document.head.appendChild(tagMeta);
      });
    }

    // JSON-LD Structured Data
    const scriptId = `jsonld-post-${post.id}`;
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = scriptId;

    const schema = post.schemaData || {
      "@context": "https://schema.org",
      "@type": post.schemaType || "BlogPosting",
      "headline": post.title,
      "name": post.metaTitle || post.title,
      "description": metaDesc,
      "image": ogImgVal,
      "datePublished": post.createdAt || post.date,
      "author": {
        "@type": "Organization",
        "name": post.authorLabel || "Tricord Agency"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Tricord Agency"
      },
      "keywords": post.keywords || "",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonical
      }
    };

    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.title = originalTitle;
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [post]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-[#8c7e73]" id="blog-post-loading">
        Loading article from Firestore...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-6">
        <h2 className="font-serif text-2xl font-bold text-[#181512] mb-3">Article Not Found</h2>
        <p className="text-xs text-[#8c7e73] mb-6">The requested article could not be loaded or has been moved.</p>
        <button
          onClick={onBack}
          className="px-6 py-2.5 bg-[#df7e44] text-white text-xs font-mono uppercase font-bold rounded-full"
        >
          Return to Insights
        </button>
      </div>
    );
  }

  const otherPosts = POSTS.filter((p) => p.id !== post.id && p.slug !== post.slug).slice(0, 2);
  const PostComponent = post.Component;

  // Helper function to resolve button CSS styles
  const getButtonStyles = (variant?: 'primary' | 'secondary' | 'white' | 'outline') => {
    switch (variant) {
      case 'white':
        return 'bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] shadow-xs hover:border-[#df7e44]';
      case 'secondary':
        return 'bg-[#181512] hover:bg-[#2b2622] text-white shadow-xs';
      case 'outline':
        return 'bg-transparent border-2 border-[#df7e44] text-[#df7e44] hover:bg-[#df7e44] hover:text-white';
      case 'primary':
      default:
        return 'bg-[#df7e44] hover:bg-[#cc6c34] text-white shadow-xs';
    }
  };

  // Render Dynamic Content Blocks
  const renderBlock = (block: PostBlock) => {
    switch (block.type) {
      case 'paragraph': {
        const pAlignClass = block.align === 'center'
          ? 'text-center'
          : block.align === 'right'
          ? 'text-right'
          : block.align === 'justify'
          ? 'text-justify'
          : 'text-left';

        const imgUrl = block.paragraphImage || block.imageUrl;
        const imgAlign = block.paragraphImageAlign || 'left';
        const imgAlt = block.paragraphImageAlt || block.imageAlt || '';
        const imgCaption = block.paragraphImageCaption || block.imageCaption || '';
        const imgWidthPercent = block.imageWidthPercent ?? (
          block.paragraphImageSize === 'small' ? 30 :
          block.paragraphImageSize === 'medium' ? 60 :
          block.paragraphImageSize === 'large' ? 85 : 100
        );

        if (imgUrl) {
          if (imgAlign === 'center' || imgAlign === 'middle') {
            return (
              <div key={block.id} className="mb-6 space-y-3">
                <figure
                  className="mx-auto text-center transition-all duration-200"
                  style={{ width: `${imgWidthPercent}%`, maxWidth: '100%' }}
                >
                  <img
                    src={imgUrl}
                    alt={imgAlt}
                    className="rounded-xl border border-[#e6dec9] shadow-xs object-cover w-full h-auto"
                  />
                  {imgCaption && (
                    <figcaption className="text-xs font-mono text-[#8c7e73] mt-1.5 italic">
                      {imgCaption}
                    </figcaption>
                  )}
                </figure>
                {block.content && (
                  <p className={`font-serif text-[#3a322b] text-base sm:text-lg leading-relaxed whitespace-pre-wrap ${pAlignClass}`}>
                    {block.content}
                  </p>
                )}
              </div>
            );
          }

          const floatClass = imgAlign === 'right'
            ? 'sm:float-right sm:ml-6 mb-4 sm:mb-2'
            : 'sm:float-left sm:mr-6 mb-4 sm:mb-2';

          return (
            <div key={block.id} className="mb-6 clear-both after:content-[''] after:table after:clear-both">
              <figure
                className={`${floatClass} transition-all duration-200`}
                style={{ width: `${imgWidthPercent}%`, maxWidth: '100%' }}
              >
                <img
                  src={imgUrl}
                  alt={imgAlt}
                  className="rounded-xl border border-[#e6dec9] shadow-xs object-cover w-full h-auto"
                />
                {imgCaption && (
                  <figcaption className="text-xs font-mono text-[#8c7e73] mt-1.5 italic text-center">
                    {imgCaption}
                  </figcaption>
                )}
              </figure>
              {block.content && (
                <p className={`font-serif text-[#3a322b] text-base sm:text-lg leading-relaxed whitespace-pre-wrap ${pAlignClass}`}>
                  {block.content}
                </p>
              )}
            </div>
          );
        }

        return (
          <p key={block.id} className={`font-serif text-[#3a322b] text-base sm:text-lg leading-relaxed mb-6 whitespace-pre-wrap ${pAlignClass}`}>
            {block.content}
          </p>
        );
      }

      case 'heading': {
        const hAlignClass = block.align === 'center'
          ? 'text-center'
          : block.align === 'right'
          ? 'text-right'
          : 'text-left';

        if (block.headingLevel === 3) {
          return (
            <h3 key={block.id} className={`font-serif text-xl sm:text-2xl font-bold text-[#181512] mt-6 mb-3 ${hAlignClass}`}>
              {block.content}
            </h3>
          );
        }
        return (
          <h2 key={block.id} className={`font-serif text-2xl sm:text-3xl font-bold text-[#181512] mt-8 mb-4 ${hAlignClass}`}>
            {block.content}
          </h2>
        );
      }

      case 'callout':
        const variant = block.calloutVariant || 'info';
        const isWarning = variant === 'warning';
        const isSuccess = variant === 'success';

        return (
          <div
            key={block.id}
            className={`my-6 p-5 sm:p-6 rounded-2xl border flex items-start gap-3.5 text-xs sm:text-sm leading-relaxed ${
              isWarning
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-950'
                : isSuccess
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950'
                : 'bg-[#df7e44]/10 border-[#df7e44]/30 text-[#181512]'
            }`}
          >
            {isWarning && <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
            {isSuccess && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
            {!isWarning && !isSuccess && <Info className="w-5 h-5 text-[#df7e44] shrink-0 mt-0.5" />}

            <div>
              {block.calloutTitle && (
                <h4 className="font-serif font-bold text-sm sm:text-base mb-1">
                  {block.calloutTitle}
                </h4>
              )}
              <p className="whitespace-pre-wrap">{block.content}</p>
            </div>
          </div>
        );

      /* Customizable CTA Buttons Widget (Single, Multi-Button, Alignments & Orientations) */
      case 'button': {
        const buttonsList = (block.buttons && block.buttons.length > 0)
          ? block.buttons
          : [
              ...(block.buttonLabel ? [{ id: 'b1', label: block.buttonLabel, link: block.buttonLink || '#', variant: block.buttonVariant || 'primary' }] : []),
              ...(block.button2Label ? [{ id: 'b2', label: block.button2Label, link: block.button2Link || '#', variant: block.button2Variant || 'outline' }] : [])
            ];

        if (buttonsList.length === 0) return null;

        const align = block.buttonAlign || 'left';
        const orientation = block.buttonOrientation || 'horizontal';

        const alignClasses =
          align === 'center'
            ? 'justify-center items-center text-center'
            : align === 'right'
            ? 'justify-end items-end text-right'
            : 'justify-start items-start text-left';

        const dirClasses = orientation === 'vertical' ? 'flex-col sm:flex-col' : 'flex-row flex-wrap';

        return (
          <div key={block.id} className={`my-8 flex ${dirClasses} ${alignClasses} gap-3.5 w-full`}>
            {buttonsList.map((btn, idx) => (
              <a
                key={btn.id || idx}
                href={btn.link || '#'}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider font-mono rounded-full transition-all cursor-pointer ${getButtonStyles(btn.variant)} ${
                  orientation === 'vertical' ? 'w-full sm:w-auto text-center' : ''
                }`}
              >
                <span>{btn.label}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ))}
          </div>
        );
      }

      case 'image': {
        if (!block.imageUrl) return null;
        const imgWidthPercent = block.imageWidthPercent ?? 100;
        const imgAlign = block.align || block.paragraphImageAlign || 'center';
        const alignStyle = imgAlign === 'center'
          ? 'mx-auto'
          : imgAlign === 'right'
          ? 'ml-auto mr-0'
          : 'mr-auto ml-0';

        return (
          <figure
            key={block.id}
            className={`my-8 transition-all duration-200 ${alignStyle}`}
            style={{ width: `${imgWidthPercent}%`, maxWidth: '100%' }}
          >
            <div className="rounded-2xl overflow-hidden border border-[#e6dec9] shadow-xs">
              <img src={block.imageUrl} alt={block.imageAlt || 'Article image'} className="w-full h-auto object-cover" />
            </div>
            {block.imageCaption && (
              <figcaption className="mt-2 text-center text-xs font-mono text-[#8c7e73]">
                {block.imageCaption}
              </figcaption>
            )}
          </figure>
        );
      }

      /* Multiple Pictures Section Gallery Grid */
      case 'gallery':
        if (!block.galleryImages || block.galleryImages.length === 0) return null;
        return (
          <div key={block.id} className="my-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {block.galleryImages.map((img, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-[#e6dec9] shadow-xs bg-white p-2">
                  <div className="aspect-4/3 rounded-xl overflow-hidden">
                    <img src={img.url} alt={img.alt || `Gallery picture ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                  {img.caption && (
                    <p className="mt-2 text-center text-[11px] font-mono text-[#8c7e73] px-1">
                      {img.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'quote':
        return (
          <blockquote key={block.id} className="border-l-4 border-[#df7e44] pl-5 my-8 font-serif text-[#181512] italic text-lg sm:text-xl leading-relaxed">
            <p className="mb-1">&quot;{block.content}&quot;</p>
            {block.quoteAuthor && (
              <cite className="block not-italic text-xs font-mono font-bold uppercase tracking-wider text-[#df7e44] mt-2">
                — {block.quoteAuthor}
              </cite>
            )}
          </blockquote>
        );

      /* Customizable FAQ Widget Block */
      case 'faq':
        return (
          <div key={block.id} className="my-10">
            <FaqSection
              title={block.faqTitle || "Frequently Asked Questions"}
              subtitle={block.faqSubtitle || ""}
              customItems={block.faqItems && block.faqItems.length > 0 ? block.faqItems : DEFAULT_FAQS}
              className="rounded-3xl border border-[#e6dec9] shadow-xs bg-[#FAF7F2] py-8 sm:py-12"
              onContactClick={() => {
                const el = document.getElementById('contact-page');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = '#contact';
                }
              }}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <article
      className="pt-6 pb-16 px-4 sm:px-8 md:px-12 lg:px-16 mx-auto text-left page-transition transition-all duration-300"
      style={{
        width: '100%',
        maxWidth: `${post.contentWidthPercent ?? 100}%`
      }}
      id="blog-post-page"
    >
      {/* Top Navigation */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#df7e44] hover:text-[#cc6c34] uppercase tracking-wider font-mono focus:outline-none group cursor-pointer"
          id="back-to-insights-btn"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> Back to Insights
        </button>
      </div>

      {/* Article Header */}
      <header className="border-b border-[#e6dec9]/40 pb-8 mb-10" id="article-header">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-xs font-bold tracking-widest text-[#df7e44] uppercase font-mono">
            {post.category}
          </span>
          {post.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-[#df7e44]/10 text-[#df7e44] border border-[#df7e44]/20">
              {post.badge}
            </span>
          )}
        </div>

        <h1 className={`font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#181512] leading-tight mb-6 ${
          post.titleAlign === 'center' ? 'text-center' : post.titleAlign === 'right' ? 'text-right' : 'text-left'
        }`}>
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 text-sm text-[#8c7e73] font-mono">
          <span>{post.date}</span>
          {post.authorLabel && (
            <>
              <span>•</span>
              <span>{post.authorLabel}</span>
            </>
          )}
        </div>
      </header>

      {/* Cover Image */}
      {!post.isCustomHtml && post.coverImage && (
        <div className="mb-10 rounded-3xl overflow-hidden border border-[#e6dec9] aspect-[16/9] shadow-xs">
          <img src={post.coverImage} alt={post.coverImageAlt || post.title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Article Body Content */}
      <div className="prose prose-stone max-w-none mb-16 text-left" id="article-body">
        {post.isCustomHtml && post.customHtmlContent ? (
          <CustomHtmlRenderer html={post.customHtmlContent} className="custom-html-wrapper" />
        ) : post.blocks && post.blocks.length > 0 ? (
          post.blocks.map(renderBlock)
        ) : PostComponent ? (
          <PostComponent />
        ) : post.content ? (
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        ) : (
          <p className="font-serif text-[#3a322b] text-lg leading-relaxed">{post.excerpt || post.summary}</p>
        )}
      </div>

      {/* Article Sharing Footer */}
      <div className="border-t border-[#e6dec9]/40 pt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6" id="article-footer">
        <div>
          <h4 className="text-xs font-bold uppercase font-mono text-[#8c7e73] mb-2">
            Share this insight
          </h4>
          <div className="flex items-center gap-4 text-sm font-medium text-[#df7e44]">
            <button
              onClick={handleCopyLink}
              className="hover:underline hover:text-[#cc6c34] cursor-pointer"
            >
              {copied ? 'Link Copied to Clipboard!' : 'Copy Article Link'}
            </button>
          </div>
        </div>

        <button
          onClick={onBack}
          className="px-6 py-3 bg-white border border-[#e6dec9] hover:border-[#df7e44] text-[#181512] hover:text-[#df7e44] text-xs font-mono font-bold uppercase rounded-full shadow-2xs transition-all cursor-pointer"
        >
          Browse All Articles →
        </button>
      </div>

      {/* Related Posts Section */}
      {otherPosts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#e6dec9]/40">
          <h3 className="font-serif text-2xl font-bold text-[#181512] mb-6">Related Insights</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherPosts.map((r) => (
              <div
                key={r.id}
                onClick={() => onSelectPost(r.slug)}
                className="bg-[#FAF7F2] border border-[#e6dec9] p-5 rounded-2xl hover:border-[#df7e44]/50 transition-all cursor-pointer"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-[#df7e44] block mb-2">{r.category}</span>
                <h4 className="font-serif text-base font-bold text-[#181512] mb-2">{r.title}</h4>
                <p className="text-xs text-[#8c7e73] line-clamp-2">{r.summary || r.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </article>
  );
}
