import React, { useState, useEffect } from 'react';
import {
  fetchFirestoreFaqs,
  saveFirestoreFaq,
  deleteFirestoreFaq,
  FaqItem,
  DEFAULT_FAQS
} from '../../lib/firebase';
import {
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  Search,
  HelpCircle,
  CheckCircle,
  RefreshCw,
  HelpCircle as QuestionIcon
} from 'lucide-react';

export default function FaqsTab() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Edit / Add Modal or Inline Form state
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form Fields
  const [formQuestion, setFormQuestion] = useState('');
  const [formAnswer, setFormAnswer] = useState('');
  const [formCategory, setFormCategory] = useState('General');
  const [formOrder, setFormOrder] = useState(1);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    setLoading(true);
    try {
      const data = await fetchFirestoreFaqs();
      setFaqs(data);
    } catch (err) {
      console.error('Error loading FAQs:', err);
      setFaqs(DEFAULT_FAQS);
    } finally {
      setLoading(false);
    }
  };

  const handleStartAdd = () => {
    setEditingFaq(null);
    setFormQuestion('');
    setFormAnswer('');
    setFormCategory('General');
    setFormOrder(faqs.length + 1);
    setIsAddingNew(true);
  };

  const handleStartEdit = (faq: FaqItem) => {
    setEditingFaq(faq);
    setFormQuestion(faq.question);
    setFormAnswer(faq.answer);
    setFormCategory(faq.category || 'General');
    setFormOrder(faq.order || 1);
    setIsAddingNew(false);
  };

  const handleCancelForm = () => {
    setIsAddingNew(false);
    setEditingFaq(null);
    setFormQuestion('');
    setFormAnswer('');
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestion.trim() || !formAnswer.trim()) {
      setStatusMsg({ text: 'Please fill in both Question and Answer.', type: 'error' });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    try {
      const faqToSave: FaqItem = {
        id: editingFaq ? editingFaq.id : `faq_${Date.now()}`,
        question: formQuestion.trim(),
        answer: formAnswer.trim(),
        category: formCategory.trim() || 'General',
        order: Number(formOrder) || 1,
        createdAt: editingFaq?.createdAt || new Date().toISOString()
      };

      await saveFirestoreFaq(faqToSave);
      setStatusMsg({
        text: editingFaq ? 'FAQ successfully updated!' : 'New FAQ question successfully created!',
        type: 'success'
      });

      handleCancelForm();
      await loadFaqs();
    } catch (err: any) {
      console.error('Error saving FAQ:', err);
      setStatusMsg({ text: err?.message || 'Failed to save FAQ item.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, questionText: string) => {
    if (!window.confirm(`Are you sure you want to delete the FAQ: "${questionText}"?`)) return;

    try {
      await deleteFirestoreFaq(id);
      setStatusMsg({ text: 'FAQ deleted successfully.', type: 'success' });
      await loadFaqs();
    } catch (err) {
      console.error('Error deleting FAQ:', err);
      setStatusMsg({ text: 'Failed to delete FAQ.', type: 'error' });
    }
  };

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category || 'General')))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCat = selectedCategory === 'All' || (faq.category || 'General') === selectedCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="faqs-tab">
      {/* Header Banner */}
      <div className="bg-[#1c2433] border border-[#2e3c54] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>FAQ Management Center</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Add, update, or remove questions and answers displayed across your primary FAQ page and site accordion widgets.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={loadFaqs}
            className="p-2.5 bg-[#2a364f] hover:bg-[#384869] text-stone-300 rounded-xl border border-[#3e5073] transition-colors cursor-pointer"
            title="Refresh FAQs"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleStartAdd}
            className="px-5 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase rounded-xl flex items-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New FAQ</span>
          </button>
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
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Add / Edit Form Modal/Card */}
      {(isAddingNew || editingFaq) && (
        <form onSubmit={handleSaveFaq} className="bg-white border-2 border-[#df7e44] rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex justify-between items-center border-b border-[#e6dec9] pb-4">
            <div className="flex items-center gap-2 text-[#df7e44] font-serif font-bold text-lg">
              <QuestionIcon className="w-5 h-5" />
              <span>{editingFaq ? 'Edit FAQ Question & Answer' : 'Add New Question & Answer'}</span>
            </div>
            <button
              type="button"
              onClick={handleCancelForm}
              className="p-1.5 text-stone-400 hover:text-[#181512] rounded-lg hover:bg-stone-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block mb-1.5">
                Question *
              </label>
              <input
                type="text"
                required
                value={formQuestion}
                onChange={(e) => setFormQuestion(e.target.value)}
                placeholder="e.g. What services do your team members provide?"
                className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] font-semibold focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block mb-1.5">
                Detailed Answer *
              </label>
              <textarea
                required
                rows={4}
                value={formAnswer}
                onChange={(e) => setFormAnswer(e.target.value)}
                placeholder="Provide a thorough, informative answer..."
                className="w-full p-4 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] leading-relaxed focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  placeholder="e.g. General, Services, Billing"
                  className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-[#8c7e73] block mb-1.5">
                  Display Order Position
                </label>
                <input
                  type="number"
                  min={1}
                  value={formOrder}
                  onChange={(e) => setFormOrder(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#e6dec9]">
            <button
              type="button"
              onClick={handleCancelForm}
              className="px-5 py-2.5 bg-[#FAF7F2] hover:bg-stone-200 text-[#181512] border border-[#e6dec9] text-xs font-mono font-bold uppercase rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#df7e44] hover:bg-[#cc6c34] text-white text-xs font-mono font-bold uppercase rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : editingFaq ? 'Save Changes' : 'Create FAQ'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs by question or answer keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs font-mono text-[#8c7e73] uppercase shrink-0">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#181512] text-white font-bold'
                  : 'bg-[#FAF7F2] text-[#8c7e73] hover:text-[#181512] border border-[#e6dec9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Cards List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12 text-xs font-mono text-[#8c7e73]">
            Loading FAQ items...
          </div>
        ) : filteredFaqs.length === 0 ? (
          <div className="bg-white border border-[#e6dec9] rounded-2xl p-12 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-[#df7e44] mx-auto opacity-50" />
            <p className="font-serif text-base font-bold text-[#181512]">No FAQs Found</p>
            <p className="text-xs text-[#8c7e73]">No questions matched your search criteria or none have been added yet.</p>
            <button
              onClick={handleStartAdd}
              className="mt-2 px-4 py-2 bg-[#df7e44] text-white text-xs font-mono font-bold uppercase rounded-xl"
            >
              + Add First FAQ
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => (
            <div
              key={faq.id || idx}
              className="bg-white border border-[#e6dec9] hover:border-[#df7e44]/50 rounded-2xl p-6 transition-all space-y-3 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6dec9]/50 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 bg-[#df7e44]/10 text-[#df7e44] border border-[#df7e44]/20 rounded-full text-[10px] font-mono font-bold uppercase">
                    {faq.category || 'General'}
                  </span>
                  <span className="text-[11px] font-mono text-[#8c7e73]">Order: #{faq.order || idx + 1}</span>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => handleStartEdit(faq)}
                    className="px-3 py-1.5 bg-[#FAF7F2] hover:bg-stone-200 text-[#181512] border border-[#e6dec9] text-xs font-mono font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#df7e44]" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDelete(faq.id, faq.question)}
                    className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-mono font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-base text-[#181512] mb-1.5">
                  {faq.question}
                </h4>
                <p className="text-xs text-[#3a322b] leading-relaxed whitespace-pre-wrap">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
