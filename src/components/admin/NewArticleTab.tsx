import React, { useState, useEffect } from 'react';
import { 
  FirestorePostData, 
  PostBlock, 
  saveFirestorePost, 
  fetchFirestoreCategories, 
  saveFirestoreCategory, 
  FaqItem,
  ButtonItem
} from '../../lib/firebase';
import ImageInputWidget from './ImageInputWidget';
import SeoSettingsPanel from './SeoSettingsPanel';
import ArticleLayoutWidthControl from './ArticleLayoutWidthControl';
import { 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Copy, 
  Image as ImageIcon, 
  Type, 
  Heading as HeadingIcon, 
  AlertCircle, 
  Link as LinkIcon, 
  Quote as QuoteIcon, 
  Check, 
  Eye, 
  Sparkles, 
  FileText, 
  Globe, 
  RefreshCw, 
  List, 
  Code as CodeIcon, 
  HelpCircle, 
  Minus, 
  Send, 
  Loader2, 
  CheckCircle,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Rows,
  LayoutGrid,
  X
} from 'lucide-react';

interface NewArticleTabProps {
  initialPost?: FirestorePostData | null;
  onPostPublished?: () => void;
}

export default function NewArticleTab({ initialPost, onPostPublished }: NewArticleTabProps) {
  // Metadata States
  const [title, setTitle] = useState(initialPost?.title || '');
  const [titleAlign, setTitleAlign] = useState<'left' | 'center' | 'right'>(initialPost?.titleAlign || 'left');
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

  // Dynamic Content Blocks
  const [blocks, setBlocks] = useState<PostBlock[]>(
    initialPost?.blocks || [
      {
        id: 'block-1',
        type: 'paragraph',
        content: 'Write your introductory paragraph here...'
      }
    ]
  );

  // Preview Modal Toggle
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Status Feedback
  const [publishing, setPublishing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const list = await fetchFirestoreCategories();
      setCategoriesList(list);
    } catch (err) {
      console.error('Error loading categories:', err);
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

  // Block Manipulation Operations
  const addBlock = (type: PostBlock['type']) => {
    const newBlock: PostBlock = {
      id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      content: type === 'heading' ? 'New Heading' : type === 'paragraph' ? 'New paragraph content...' : '',
      headingLevel: 2,
      calloutVariant: 'info',
      buttonAlign: 'left',
      buttonOrientation: 'horizontal',
      buttons: [
        { id: `btn_${Date.now()}_1`, label: 'Click Here', link: '#', variant: 'primary' }
      ]
    };

    if (type === 'faq') {
      newBlock.faqTitle = 'Frequently Asked Questions';
      newBlock.faqSubtitle = 'Find answers to common questions and service details.';
      newBlock.faqItems = [
        { id: `faq-1`, question: 'What services does our team provide?', answer: 'We offer full-spectrum digital, administrative, and strategic consulting services.' },
        { id: `faq-2`, question: 'How do I request a custom proposal?', answer: 'Contact our support team directly using the form below or request a consultation.' }
      ];
    }

    setBlocks(prev => [...prev, newBlock]);
  };

  const updateBlock = (id: string, updates: Partial<PostBlock>) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
  };

  const duplicateBlock = (id: string) => {
    const target = blocks.find(b => b.id === id);
    if (!target) return;
    const copy: PostBlock = {
      ...JSON.parse(JSON.stringify(target)),
      id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`
    };
    const index = blocks.findIndex(b => b.id === id);
    const updated = [...blocks];
    updated.splice(index + 1, 0, copy);
    setBlocks(updated);
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === blocks.length - 1)) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const updated = [...blocks];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    setBlocks(updated);
  };

  const handlePublish = async (isDraft = false) => {
    setStatusMsg(null);
    if (!title.trim()) {
      setStatusMsg({ text: 'Please enter an Article Title.', type: 'error' });
      return;
    }

    setPublishing(true);
    try {
      const postSlug = slug.trim() || title.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const postData: FirestorePostData = {
        id: initialPost?.id || `post_${Date.now()}`,
        slug: postSlug,
        title: title.trim(),
        titleAlign,
        contentWidthPercent,
        category,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        badge: isDraft ? 'DRAFT' : 'FEATURED INSIGHT',
        authorLabel: authorName || 'Tricord Agency',
        authorImage: authorImage || '',
        summary: metaDescription || title,
        coverImage: bannerImage ? bannerImage.trim() : '',
        blocks,
        isCustomHtml: false,
        metaTitle: metaTitle || title,
        metaDescription: metaDescription || title,
        keywords,
        articleTags,
        ogTitle: ogTitle || metaTitle || title,
        ogDescription: ogDescription || metaDescription || title,
        ogImage: ogImage || bannerImage,
        ogType: ogType || 'article',
        robots,
        canonicalUrl: canonicalUrl || `https://tricord.agency/updates/${postSlug}`,
        schemaType: schemaType || 'BlogPosting',
        createdAt: initialPost?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await saveFirestorePost(postData);
      setStatusMsg({
        text: isDraft ? `Draft "${title}" saved!` : `Successfully published article "${title}" live!`,
        type: 'success'
      });
      if (onPostPublished) onPostPublished();
    } catch (err: any) {
      console.error('Error saving article:', err);
      setStatusMsg({ text: err?.message || 'Failed to save article.', type: 'error' });
    } finally {
      setPublishing(false);
    }
  };

  const renderedBlocks = blocks.map((block, index) => {
    return (
      <div
        key={block.id}
        className="bg-white border border-[#e6dec9] rounded-2xl p-6 shadow-xs relative hover:border-[#df7e44]/50 transition-all space-y-4"
      >
        {/* Block Action Controls Header */}
        <div className="flex items-center justify-between border-b border-[#e6dec9]/50 pb-3 bg-[#FAF7F2] -mx-6 -mt-6 p-4 rounded-t-2xl">
          <span className="text-xs font-mono font-bold uppercase text-[#df7e44]">
            Block #{index + 1}: {block.type}
          </span>

          <div className="flex items-center gap-3">
            {/* Block Alignment Buttons: Left, Center, Right */}
            <div className="flex bg-white rounded-lg border border-[#e6dec9] p-0.5">
              <button
                type="button"
                onClick={() => updateBlock(block.id, { align: 'left' })}
                className={`px-2 py-1 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                  (block.align || 'left') === 'left' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
                title="Align Left"
              >
                <AlignLeft className="w-3 h-3" />
                <span>Left</span>
              </button>
              <button
                type="button"
                onClick={() => updateBlock(block.id, { align: 'center' })}
                className={`px-2 py-1 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                  block.align === 'center' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
                title="Align Center"
              >
                <AlignCenter className="w-3 h-3" />
                <span>Center</span>
              </button>
              <button
                type="button"
                onClick={() => updateBlock(block.id, { align: 'right' })}
                className={`px-2 py-1 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                  block.align === 'right' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                }`}
                title="Align Right"
              >
                <AlignRight className="w-3 h-3" />
                <span>Right</span>
              </button>
            </div>

            <div className="flex items-center gap-1 border-l border-[#e6dec9] pl-3">
              <button
                type="button"
                onClick={() => moveBlock(index, 'up')}
                disabled={index === 0}
                className="p-1 hover:bg-stone-200 text-[#181512] rounded disabled:opacity-30 cursor-pointer"
                title="Move Up"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => moveBlock(index, 'down')}
                disabled={index === blocks.length - 1}
                className="p-1 hover:bg-stone-200 text-[#181512] rounded disabled:opacity-30 cursor-pointer"
                title="Move Down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => duplicateBlock(block.id)}
                className="p-1 hover:bg-stone-200 text-[#181512] rounded cursor-pointer"
                title="Duplicate Block"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => deleteBlock(block.id)}
                className="p-1 hover:bg-red-100 text-red-600 rounded cursor-pointer"
                title="Delete Block"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Block Field Form Types */}
        {block.type === 'paragraph' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase text-[#8c7e73]">Paragraph Text & Alignment</span>
              <div className="flex bg-[#FAF7F2] rounded-lg border border-[#e6dec9] p-0.5">
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'left' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    (block.align || 'left') === 'left' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Left"
                >
                  <AlignLeft className="w-3 h-3" />
                  <span>Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'center' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    block.align === 'center' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Center"
                >
                  <AlignCenter className="w-3 h-3" />
                  <span>Center</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'right' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    block.align === 'right' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Right"
                >
                  <AlignRight className="w-3 h-3" />
                  <span>Right</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'justify' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    block.align === 'justify' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Justify Text"
                >
                  <span>Justify</span>
                </button>
              </div>
            </div>

            <textarea
              rows={4}
              value={block.content || ''}
              onChange={(e) => updateBlock(block.id, { content: e.target.value })}
              className="w-full p-3.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] leading-relaxed focus:outline-none focus:border-[#df7e44]"
              placeholder="Enter paragraph text..."
            />

            {/* Paragraph Image Attachment Widget */}
            <div className="bg-[#FAF7F2] border border-[#e6dec9] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#181512]">
                  <ImageIcon className="w-4 h-4 text-[#df7e44]" />
                  <span>Paragraph Image Attachment (Optional)</span>
                </div>
                {(block.paragraphImage || block.imageUrl) && (
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { paragraphImage: '', imageUrl: '', paragraphImageAlt: '', paragraphImageCaption: '' })}
                    className="text-[11px] font-mono text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Remove Image</span>
                  </button>
                )}
              </div>

              <ImageInputWidget
                label="Attach Image to Paragraph"
                value={block.paragraphImage || block.imageUrl || ''}
                onChange={(url) => updateBlock(block.id, { paragraphImage: url, imageUrl: url })}
                placeholder="Upload file, select from gallery, or paste image URL..."
              />

              {(block.paragraphImage || block.imageUrl) && (
                <div className="space-y-3 pt-2 border-t border-[#e6dec9]/60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block">
                        Image Alignment
                      </label>
                      <div className="flex bg-white rounded-lg border border-[#e6dec9] p-0.5">
                        <button
                          type="button"
                          onClick={() => updateBlock(block.id, { paragraphImageAlign: 'left' })}
                          className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                            (block.paragraphImageAlign || 'left') === 'left' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                          }`}
                        >
                          Left
                        </button>
                        <button
                          type="button"
                          onClick={() => updateBlock(block.id, { paragraphImageAlign: 'center' })}
                          className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                            block.paragraphImageAlign === 'center' || block.paragraphImageAlign === 'middle' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                          }`}
                        >
                          Middle
                        </button>
                        <button
                          type="button"
                          onClick={() => updateBlock(block.id, { paragraphImageAlign: 'right' })}
                          className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                            block.paragraphImageAlign === 'right' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                          }`}
                        >
                          Right
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <label className="font-bold uppercase text-[#8c7e73]">
                          Image Size Bar (Width)
                        </label>
                        <span className="font-bold text-[#df7e44]">
                          {block.imageWidthPercent ?? 100}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={100}
                        step={1}
                        value={block.imageWidthPercent ?? 100}
                        onChange={(e) => updateBlock(block.id, { imageWidthPercent: Number(e.target.value) })}
                        className="w-full h-2 bg-[#e6dec9] rounded-lg appearance-none cursor-pointer accent-[#df7e44]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block mb-1">
                        Caption (Optional)
                      </label>
                      <input
                        type="text"
                        value={block.paragraphImageCaption || block.imageCaption || ''}
                        onChange={(e) => updateBlock(block.id, { paragraphImageCaption: e.target.value, imageCaption: e.target.value })}
                        placeholder="Caption below image..."
                        className="w-full px-3 py-1.5 bg-white border border-[#e6dec9] rounded-lg text-xs text-[#181512]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block mb-1">
                        Alt Text (For SEO)
                      </label>
                      <input
                        type="text"
                        value={block.paragraphImageAlt || block.imageAlt || ''}
                        onChange={(e) => updateBlock(block.id, { paragraphImageAlt: e.target.value, imageAlt: e.target.value })}
                        placeholder="Accessibility description..."
                        className="w-full px-3 py-1.5 bg-white border border-[#e6dec9] rounded-lg text-xs text-[#181512]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {block.type === 'heading' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold uppercase text-[#8c7e73]">Heading Level & Alignment</span>
              <div className="flex bg-[#FAF7F2] rounded-lg border border-[#e6dec9] p-0.5">
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'left' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    (block.align || 'left') === 'left' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Left"
                >
                  <AlignLeft className="w-3 h-3" />
                  <span>Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'center' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    block.align === 'center' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Center"
                >
                  <AlignCenter className="w-3 h-3" />
                  <span>Center</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateBlock(block.id, { align: 'right' })}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    block.align === 'right' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                  }`}
                  title="Align Right"
                >
                  <AlignRight className="w-3 h-3" />
                  <span>Right</span>
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <select
                value={block.headingLevel || 2}
                onChange={(e) => updateBlock(block.id, { headingLevel: parseInt(e.target.value) })}
                className="px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono font-bold text-[#181512]"
              >
                <option value={2}>H2 Heading</option>
                <option value={3}>H3 Subheading</option>
              </select>
              <input
                type="text"
                value={block.content || ''}
                onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                className="flex-1 px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-serif font-bold text-[#181512]"
                placeholder="Enter heading title..."
              />
            </div>
          </div>
        )}

        {block.type === 'image' && (
          <div className="space-y-4">
            <ImageInputWidget
              label="Block Image Asset"
              value={block.imageUrl || ''}
              onChange={(url) => updateBlock(block.id, { imageUrl: url })}
              placeholder="https://... or upload file directly"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF7F2] p-3.5 rounded-xl border border-[#e6dec9]">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block">
                  Image Alignment
                </label>
                <div className="flex bg-white rounded-lg border border-[#e6dec9] p-0.5">
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { align: 'left', paragraphImageAlign: 'left' })}
                    className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                      (block.align || block.paragraphImageAlign || 'center') === 'left' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                    }`}
                  >
                    Left
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { align: 'center', paragraphImageAlign: 'center' })}
                    className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                      (block.align || block.paragraphImageAlign || 'center') === 'center' || block.paragraphImageAlign === 'middle' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                    }`}
                  >
                    Middle
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { align: 'right', paragraphImageAlign: 'right' })}
                    className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-bold text-center cursor-pointer transition-colors ${
                      (block.align || block.paragraphImageAlign) === 'right' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73] hover:text-[#181512]'
                    }`}
                  >
                    Right
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <label className="font-bold uppercase text-[#8c7e73]">
                    Image Size Bar (Width)
                  </label>
                  <span className="font-bold text-[#df7e44]">
                    {block.imageWidthPercent ?? 100}%
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  step={1}
                  value={block.imageWidthPercent ?? 100}
                  onChange={(e) => updateBlock(block.id, { imageWidthPercent: Number(e.target.value) })}
                  className="w-full h-2 bg-[#e6dec9] rounded-lg appearance-none cursor-pointer accent-[#df7e44]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={block.imageCaption || ''}
                onChange={(e) => updateBlock(block.id, { imageCaption: e.target.value })}
                className="px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                placeholder="Image caption text..."
              />
              <input
                type="text"
                value={block.imageAlt || ''}
                onChange={(e) => updateBlock(block.id, { imageAlt: e.target.value })}
                className="px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                placeholder="Image ALT text for accessibility..."
              />
            </div>
          </div>
        )}

        {block.type === 'quote' && (
          <div className="space-y-3">
            <textarea
              rows={2}
              value={block.content || ''}
              onChange={(e) => updateBlock(block.id, { content: e.target.value })}
              className="w-full p-3.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs italic text-[#181512]"
              placeholder="Enter quote text..."
            />
            <input
              type="text"
              value={block.quoteAuthor || ''}
              onChange={(e) => updateBlock(block.id, { quoteAuthor: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
              placeholder="Quote author..."
            />
          </div>
        )}

        {block.type === 'callout' && (
          <div className="space-y-3">
            <div className="flex gap-3">
              <select
                value={block.calloutVariant || 'info'}
                onChange={(e) => updateBlock(block.id, { calloutVariant: e.target.value as any })}
                className="px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono font-bold text-[#181512]"
              >
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="success">Success</option>
              </select>
              <input
                type="text"
                value={block.calloutTitle || ''}
                onChange={(e) => updateBlock(block.id, { calloutTitle: e.target.value })}
                className="flex-1 px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-bold text-[#181512]"
                placeholder="Callout title..."
              />
            </div>
            <textarea
              rows={2}
              value={block.content || ''}
              onChange={(e) => updateBlock(block.id, { content: e.target.value })}
              className="w-full p-3.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
              placeholder="Callout message..."
            />
          </div>
        )}

        {block.type === 'button' && (() => {
          const currentButtons: ButtonItem[] = (block.buttons && block.buttons.length > 0)
            ? block.buttons
            : [{ id: 'btn_1', label: block.buttonLabel || 'Click Here', link: block.buttonLink || '#', variant: block.buttonVariant || 'primary' }];

          const updateButtonsList = (newBtns: ButtonItem[]) => {
            updateBlock(block.id, {
              buttons: newBtns,
              buttonLabel: newBtns[0]?.label || '',
              buttonLink: newBtns[0]?.link || '',
              buttonVariant: newBtns[0]?.variant || 'primary'
            });
          };

          const handleAddButtonToWidget = () => {
            const newBtn: ButtonItem = {
              id: `btn_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
              label: `Button ${currentButtons.length + 1}`,
              link: '#',
              variant: currentButtons.length % 2 === 1 ? 'outline' : 'primary'
            };
            updateButtonsList([...currentButtons, newBtn]);
          };

          const handleRemoveButtonFromWidget = (btnId: string) => {
            if (currentButtons.length <= 1) return;
            updateButtonsList(currentButtons.filter(b => b.id !== btnId));
          };

          const handleSingleButtonChange = (btnId: string, field: keyof ButtonItem, val: string) => {
            updateButtonsList(
              currentButtons.map(b => b.id === btnId ? { ...b, [field]: val } : b)
            );
          };

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase text-[#8c7e73]">CTA Buttons & Layout</span>
                <div className="flex bg-[#FAF7F2] rounded-lg border border-[#e6dec9] p-0.5">
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { buttonOrientation: 'horizontal' })}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                      (block.buttonOrientation || 'horizontal') === 'horizontal' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73]'
                    }`}
                  >
                    <Rows className="w-3.5 h-3.5 rotate-90" />
                    <span>Horizontal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBlock(block.id, { buttonOrientation: 'vertical' })}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                      block.buttonOrientation === 'vertical' ? 'bg-[#df7e44] text-white' : 'text-[#8c7e73]'
                    }`}
                  >
                    <Rows className="w-3.5 h-3.5" />
                    <span>Vertical</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {currentButtons.map((btn, idx) => (
                  <div key={btn.id || idx} className="bg-white p-3.5 rounded-xl border border-[#e6dec9] space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-[#df7e44] uppercase">Button {idx + 1}</span>
                      {currentButtons.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveButtonFromWidget(btn.id)}
                          className="text-stone-400 hover:text-red-500 text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={btn.label}
                        onChange={(e) => handleSingleButtonChange(btn.id, 'label', e.target.value)}
                        className="px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                        placeholder="Label..."
                      />
                      <input
                        type="text"
                        value={btn.link}
                        onChange={(e) => handleSingleButtonChange(btn.id, 'link', e.target.value)}
                        className="px-3.5 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                        placeholder="Link URL..."
                      />
                      <select
                        value={btn.variant || 'primary'}
                        onChange={(e) => handleSingleButtonChange(btn.id, 'variant', e.target.value)}
                        className="px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512]"
                      >
                        <option value="primary">Primary Orange</option>
                        <option value="secondary">Dark Black</option>
                        <option value="outline">Outline</option>
                        <option value="white">White</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddButtonToWidget}
                className="w-full py-2.5 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 border border-dashed border-[#df7e44]/40 text-[#df7e44] text-xs font-mono font-bold uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Another Button</span>
              </button>
            </div>
          );
        })()}

        {block.type === 'faq' && (() => {
          const faqItems: FaqItem[] = block.faqItems || [
            { id: 'faq_1', question: 'What services do we provide?', answer: 'We offer full-spectrum digital and strategic consulting.' }
          ];

          const handleUpdateFaqItems = (newItems: FaqItem[]) => {
            updateBlock(block.id, { faqItems: newItems });
          };

          const handleAddFaq = () => {
            const newItem: FaqItem = {
              id: `faq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
              question: 'New Question?',
              answer: 'Write the detailed answer here...'
            };
            handleUpdateFaqItems([...faqItems, newItem]);
          };

          const handleRemoveFaq = (faqId: string) => {
            if (faqItems.length <= 1) return;
            handleUpdateFaqItems(faqItems.filter(f => f.id !== faqId));
          };

          const handleFaqChange = (faqId: string, field: keyof FaqItem, val: string) => {
            handleUpdateFaqItems(
              faqItems.map(f => f.id === faqId ? { ...f, [field]: val } : f)
            );
          };

          return (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAF7F2] p-3.5 rounded-xl border border-[#e6dec9]">
                <div>
                  <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block mb-1">FAQ Header Title</label>
                  <input
                    type="text"
                    value={block.faqTitle || ''}
                    onChange={(e) => updateBlock(block.id, { faqTitle: e.target.value })}
                    className="w-full px-3.5 py-2 bg-white border border-[#e6dec9] rounded-xl text-xs font-serif font-bold text-[#181512]"
                    placeholder="Frequently Asked Questions"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono font-bold uppercase text-[#8c7e73] block mb-1">FAQ Subtitle</label>
                  <input
                    type="text"
                    value={block.faqSubtitle || ''}
                    onChange={(e) => updateBlock(block.id, { faqSubtitle: e.target.value })}
                    className="w-full px-3.5 py-2 bg-white border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                    placeholder="Find answers below..."
                  />
                </div>
              </div>

              <div className="space-y-3">
                {faqItems.map((item, idx) => (
                  <div key={item.id || idx} className="bg-[#FAF7F2] p-4 rounded-xl border border-[#e6dec9] space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-[#df7e44] uppercase">Question #{idx + 1}</span>
                      {faqItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveFaq(item.id)}
                          className="text-stone-400 hover:text-red-500 text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={item.question}
                        onChange={(e) => handleFaqChange(item.id, 'question', e.target.value)}
                        className="w-full px-3.5 py-2 bg-white border border-[#e6dec9] rounded-xl text-xs font-semibold text-[#181512]"
                        placeholder="Question..."
                      />
                      <textarea
                        rows={2}
                        value={item.answer}
                        onChange={(e) => handleFaqChange(item.id, 'answer', e.target.value)}
                        className="w-full p-3 bg-white border border-[#e6dec9] rounded-xl text-xs text-[#181512]"
                        placeholder="Answer..."
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddFaq}
                className="w-full py-2.5 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 border border-dashed border-[#df7e44]/40 text-[#df7e44] text-xs font-mono font-bold uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Question & Answer</span>
              </button>
            </div>
          );
        })()}
      </div>
    );
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="new-article-tab">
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

      {/* Main 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (Metadata, Layout Width, Content Block Builder) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Metadata Card */}
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="border-b border-[#e6dec9]/60 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#181512]">1. Article Metadata & Options</h3>
              <p className="text-xs text-[#8c7e73] font-mono">Configure title, slug, author info, category, and images.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Article Title with Alignment selector */}
              <div className="space-y-1.5 md:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Article Title *</label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#8c7e73]">Title Align:</span>
                    <div className="flex bg-[#FAF7F2] rounded-lg border border-[#e6dec9] p-0.5">
                      <button
                        type="button"
                        onClick={() => setTitleAlign('left')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          titleAlign === 'left' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                        }`}
                        title="Align Title Left"
                      >
                        <AlignLeft className="w-3 h-3" />
                        <span>Left</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTitleAlign('center')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          titleAlign === 'center' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                        }`}
                        title="Align Title Center"
                      >
                        <AlignCenter className="w-3 h-3" />
                        <span>Center</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTitleAlign('right')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          titleAlign === 'right' ? 'bg-[#181512] text-white font-bold' : 'text-[#8c7e73] hover:text-[#181512]'
                        }`}
                        title="Align Title Right"
                      >
                        <AlignRight className="w-3 h-3" />
                        <span>Right</span>
                      </button>
                    </div>
                  </div>
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Enterprise Security Frameworks for 2026"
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
                  placeholder="e.g. enterprise-security-frameworks"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              {/* Category with Add Custom Category Feature */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Category & New Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-medium text-[#181512] focus:outline-none focus:border-[#df7e44]"
                >
                  {categoriesList.map((cat, i) => (
                    <option key={i} value={cat}>{cat}</option>
                  ))}
                </select>
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Add new category..."
                    value={newCatInput}
                    onChange={(e) => setNewCatInput(e.target.value)}
                    className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCategory}
                    className="px-3 py-2 bg-[#181512] hover:bg-[#2b2622] text-white text-xs font-mono font-bold rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    + Add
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

              {/* Author Image URL */}
              <ImageInputWidget
                label="Author Avatar Image"
                value={authorImage}
                onChange={(url) => setAuthorImage(url)}
                placeholder="https://... or upload file"
              />

              {/* Featured Banner Image URL */}
              <ImageInputWidget
                className="md:col-span-2"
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

          {/* Content Block Builder Container (Always at bottom with save/publish buttons) */}
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#e6dec9]/60 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#181512]">2. Content Block Builder</h3>
              <span className="text-xs font-mono text-[#8c7e73]">{blocks.length} block{blocks.length !== 1 ? 's' : ''} added</span>
            </div>

            {/* Dynamic Blocks Container List */}
            <div className="space-y-4">
              {renderedBlocks}
            </div>

            {/* Footer Action & Add-Block Widget */}
            <div className="bg-[#FAF7F2] border border-[#e6dec9] rounded-2xl p-5 space-y-5">
              {/* Add Block Buttons Bar */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addBlock('paragraph')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <Type className="w-3.5 h-3.5 text-[#df7e44]" /> Paragraph
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('heading')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <HeadingIcon className="w-3.5 h-3.5 text-[#df7e44]" /> Heading
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('image')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#df7e44]" /> Image Block
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('quote')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <QuoteIcon className="w-3.5 h-3.5 text-[#df7e44]" /> Quote / Callout
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('callout')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-[#df7e44]" /> Alert Callout
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('button')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <LinkIcon className="w-3.5 h-3.5 text-[#df7e44]" /> CTA Buttons
                  </button>

                  <button
                    type="button"
                    onClick={() => addBlock('faq')}
                    className="px-3 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] hover:border-[#df7e44] rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#df7e44]" /> Accordion / FAQ
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-[#e6dec9]" />

              {/* Save Draft & Publish Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handlePublish(true)}
                  disabled={publishing}
                  className="px-5 py-2.5 bg-white hover:bg-stone-100 text-[#181512] border border-[#e6dec9] text-xs font-mono font-bold uppercase rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-50"
                >
                  Save Draft
                </button>

                <button
                  type="button"
                  onClick={() => handlePublish(false)}
                  disabled={publishing}
                  className="px-7 py-3 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>Publish Article Live</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar (SEO & Open Graph Settings Panel) */}
        <div className="lg:col-span-4 sticky top-6">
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
    </div>
  );
}
