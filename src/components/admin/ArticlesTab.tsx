import React, { useState, useEffect } from 'react';
import { 
  FirestorePostData, 
  fetchFirestorePosts, 
  deleteFirestorePost, 
  fetchFirestoreCategories 
} from '../../lib/firebase';
import { 
  FileText, 
  Search, 
  Filter, 
  Edit3, 
  Eye, 
  Trash2, 
  RefreshCw, 
  Tag, 
  ExternalLink, 
  Code, 
  Loader2, 
  AlertTriangle,
  Globe,
  Sparkles
} from 'lucide-react';

interface ArticlesTabProps {
  onEditPost: (post: FirestorePostData) => void;
  onViewPostLive?: (slug: string) => void;
  onNavigateToNewArticle?: () => void;
}

export default function ArticlesTab({ onEditPost, onViewPostLive, onNavigateToNewArticle }: ArticlesTabProps) {
  const [posts, setPosts] = useState<FirestorePostData[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeletePost, setConfirmDeletePost] = useState<FirestorePostData | null>(null);

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'STANDARD' | 'CUSTOM_HTML'>('ALL');

  // Status Feedback
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [fetchedPosts, fetchedCats] = await Promise.all([
        fetchFirestorePosts(),
        fetchFirestoreCategories()
      ]);
      setPosts(fetchedPosts);
      setCategories(fetchedCats);
    } catch (err) {
      console.error('Error loading articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (post: FirestorePostData) => {
    setDeletingId(post.id);
    try {
      await deleteFirestorePost(post.id);
      setConfirmDeletePost(null);
      await loadData();
      setStatusMsg({ text: `Deleted article "${post.title}" from database.`, type: 'success' });
    } catch (err: any) {
      console.error('Error deleting article:', err);
      setStatusMsg({ text: 'Failed to delete article.', type: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  // Filter Logic
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.authorLabel || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || post.category === selectedCategory;

    const matchesType = 
      typeFilter === 'ALL' ||
      (typeFilter === 'CUSTOM_HTML' && post.isCustomHtml) ||
      (typeFilter === 'STANDARD' && !post.isCustomHtml);

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="articles-tab">
      {/* Header Banner */}
      <div className="bg-[#1c2433] border border-[#2e3c54] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase mb-1">
            <FileText className="w-4 h-4" />
            <span>Articles Directory & Management</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Manage Published Articles</h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Search, filter, view live, edit, or remove published articles and custom HTML landing pages.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={loadData}
            className="px-4 py-2 bg-[#2a364f] hover:bg-[#384869] text-stone-200 text-xs font-mono rounded-xl border border-[#3e5073] flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Posts</span>
          </button>

          {onNavigateToNewArticle && (
            <button
              onClick={onNavigateToNewArticle}
              className="px-4 py-2 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              + Create New
            </button>
          )}
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl text-xs font-mono border flex items-center gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search Box */}
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 text-[#8c7e73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, slug, or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Post Type Filter */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs font-mono text-[#181512] focus:outline-none focus:border-[#df7e44]"
            >
              <option value="ALL">All Article Format Types</option>
              <option value="STANDARD">Standard Block Articles</option>
              <option value="CUSTOM_HTML">Custom HTML Blogs Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="border-b border-[#e6dec9]/60 pb-4 flex justify-between items-center">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#181512]">Articles Catalog</h3>
            <p className="text-xs text-[#8c7e73] font-mono mt-0.5">
              Showing {filteredPosts.length} of {posts.length} articles in database
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-xs font-mono text-[#8c7e73] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#df7e44]" />
            <span>Loading articles from database...</span>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-16 text-center text-xs font-mono text-[#8c7e73] border border-dashed border-[#e6dec9] rounded-2xl">
            No articles match your search and filter options.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-[#e6dec9] text-[#8c7e73] uppercase text-[10px] tracking-wider bg-[#FAF7F2]">
                  <th className="py-3 px-4 rounded-l-xl">Article Title & Slug</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Publish Date</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dec9]/60">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#FAF7F2]/60 transition-colors">
                    {/* Title & Slug */}
                    <td className="py-4 px-4 max-w-sm">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-sm text-[#181512] line-clamp-1" title={post.title}>
                            {post.title}
                          </span>
                          {post.isCustomHtml ? (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-purple-100 text-purple-800 border border-purple-200 shrink-0">
                              Custom HTML
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                              Modular Block
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#8c7e73] font-mono truncate">
                          /updates/{post.slug}
                        </p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-[#df7e44]/10 text-[#df7e44] border border-[#df7e44]/20">
                        {post.category}
                      </span>
                    </td>

                    {/* Author */}
                    <td className="py-4 px-4 text-[#3a322b]">
                      {post.authorLabel || 'Tricord Agency'}
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-[#8c7e73]">
                      {post.date}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Edit */}
                        <button
                          onClick={() => onEditPost(post)}
                          className="px-3 py-1.5 bg-white hover:bg-stone-100 text-[#181512] border border-[#e6dec9] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                          title="Edit article"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#df7e44]" />
                          <span>Edit</span>
                        </button>

                        {/* View Live */}
                        <button
                          onClick={() => onViewPostLive && onViewPostLive(post.slug)}
                          className="px-3 py-1.5 bg-white hover:bg-stone-100 text-[#181512] border border-[#e6dec9] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                          title="View article live"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0b3c5e]" />
                          <span>View</span>
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => setConfirmDeletePost(post)}
                          className="p-1.5 hover:bg-red-50 text-red-600 rounded-xl border border-transparent hover:border-red-200 transition-colors cursor-pointer"
                          title="Delete article"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeletePost && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#e6dec9] shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#181512]">Confirm Article Deletion</h3>
            </div>

            <p className="text-xs text-[#8c7e73] leading-relaxed">
              Are you sure you want to delete <strong className="text-[#181512]">{confirmDeletePost.title}</strong>? This will permanently remove the article from your website and Firestore database.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmDeletePost(null)}
                className="px-4 py-2 border border-[#e6dec9] rounded-xl text-xs font-mono text-[#8c7e73] hover:text-[#181512] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDeletePost)}
                disabled={deletingId === confirmDeletePost.id}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                {deletingId === confirmDeletePost.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Article</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
