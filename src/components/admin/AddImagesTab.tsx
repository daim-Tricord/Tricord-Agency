import React, { useState, useEffect } from 'react';
import { 
  MediaAsset, 
  fetchMediaAssets, 
  saveMediaAsset, 
  deleteMediaAsset, 
  compressImage 
} from '../../lib/firebase';
import { 
  Upload, 
  Search, 
  Copy, 
  Check, 
  Trash2, 
  FileCode, 
  Image as ImageIcon, 
  Loader2, 
  Sparkles,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface AddImagesTabProps {
  onSelectImageForEditor?: (url: string) => void;
}

export default function AddImagesTab({ onSelectImageForEditor }: AddImagesTabProps) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedTagId, setCopiedTagId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteAsset, setConfirmDeleteAsset] = useState<MediaAsset | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const data = await fetchMediaAssets();
      setAssets(data);
    } catch (err) {
      console.error('Error fetching media assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const processAndUploadFiles = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setStatusMessage(null);

    let successCount = 0;
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) continue;

        // Formatted raw file size
        const rawKb = Math.round(file.size / 1024);
        const rawSizeText = rawKb > 1024 ? `${(rawKb / 1024).toFixed(1)} MB` : `${rawKb} KB`;

        // Canvas compression (max 1400px width, 85% JPEG quality)
        let compressedUrl = '';
        if (file.type === 'image/svg+xml') {
          // Keep SVG as data url without canvas compression
          compressedUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.readAsDataURL(file);
          });
        } else {
          compressedUrl = await compressImage(file, 1400, 0.85);
        }

        // Calculate compressed size
        const base64Len = compressedUrl.length - (compressedUrl.indexOf(',') + 1);
        const approxBytes = Math.ceil(base64Len * (3 / 4));
        const finalKb = Math.round(approxBytes / 1024);
        const finalSizeText = finalKb > 1024 ? `${(finalKb / 1024).toFixed(1)} MB` : `${finalKb} KB`;

        const newAsset: MediaAsset = {
          id: `img_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          name: file.name,
          url: compressedUrl,
          size: finalSizeText,
          type: file.type,
          createdAt: new Date().toISOString()
        };

        await saveMediaAsset(newAsset);
        successCount++;
      }

      await loadAssets();
      setStatusMessage({
        text: `Successfully compressed and saved ${successCount} image${successCount > 1 ? 's' : ''} to database!`,
        type: 'success'
      });
    } catch (err: any) {
      console.error('Error uploading image:', err);
      setStatusMessage({
        text: err?.message || 'Failed to upload image. Please try again.',
        type: 'error'
      });
    } finally {
      setUploading(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processAndUploadFiles(e.target.files);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) {
      processAndUploadFiles(e.dataTransfer.files);
    }
  };

  const copyToClipboard = (text: string, id: string, type: 'url' | 'tag') => {
    navigator.clipboard.writeText(text);
    if (type === 'url') {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } else {
      setCopiedTagId(id);
      setTimeout(() => setCopiedTagId(null), 2000);
    }
  };

  const handleDelete = async (asset: MediaAsset) => {
    setDeletingId(asset.id);
    try {
      await deleteMediaAsset(asset.id);
      setConfirmDeleteAsset(null);
      await loadAssets();
      setStatusMessage({ text: `Deleted "${asset.name}" from database.`, type: 'success' });
    } catch (err: any) {
      console.error('Error deleting image:', err);
      setStatusMessage({ text: 'Failed to delete image asset.', type: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  const filteredAssets = assets.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto" id="add-images-tab">
      {/* Header Banner */}
      <div className="bg-[#1c2433] border border-[#2e3c54] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#df7e44] text-xs font-mono font-bold uppercase mb-1">
            <ImageIcon className="w-4 h-4" />
            <span>Image Hosting Utilities</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Add Images & Media Asset Manager</h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Upload local images with automatic HTML5 canvas compression (max 1400px width, 85% quality). Copy direct hosted URLs or 1-click HTML image tags for your blog articles.
          </p>
        </div>
        <button
          onClick={loadAssets}
          className="px-4 py-2 bg-[#2a364f] hover:bg-[#384869] text-stone-200 text-xs font-mono rounded-xl border border-[#3e5073] flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Database</span>
        </button>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all bg-white shadow-xs ${
          dragOver
            ? 'border-[#df7e44] bg-[#df7e44]/5 scale-[1.005]'
            : 'border-[#e6dec9] hover:border-[#df7e44]/60'
        }`}
      >
        <input
          type="file"
          id="image-upload-input"
          multiple
          accept="image/png, image/jpeg, image/webp, image/svg+xml"
          onChange={handleFileInputChange}
          className="hidden"
        />

        <div className="max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#df7e44]/10 text-[#df7e44] border border-[#df7e44]/20 mx-auto flex items-center justify-center">
            {uploading ? (
              <Loader2 className="w-8 h-8 animate-spin" />
            ) : (
              <Upload className="w-8 h-8" />
            )}
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg text-[#181512]">
              {uploading ? 'Compressing & Storing Images...' : 'Drag & Drop Images Here'}
            </h3>
            <p className="text-xs text-[#8c7e73] mt-1">
              Supports PNG, JPG, WEBP, and SVG formats. Auto-compressed before saving to database.
            </p>
          </div>

          <label
            htmlFor="image-upload-input"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#df7e44] hover:bg-[#cc6c34] transition-all cursor-pointer shadow-xs ${
              uploading ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Select Local Image Files</span>
          </label>
        </div>
      </div>

      {/* Status Alert Message */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl text-xs font-mono border flex items-center gap-3 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Gallery Section */}
      <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#e6dec9]/50 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#181512]">Hosted Image Gallery</h3>
            <p className="text-xs text-[#8c7e73] font-mono">
              Total {assets.length} image{assets.length !== 1 ? 's' : ''} stored in database
            </p>
          </div>

          {/* Search Filter */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#8c7e73] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search images by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
            />
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="py-16 text-center text-xs font-mono text-[#8c7e73] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#df7e44]" />
            <span>Loading hosted images from database...</span>
          </div>
        ) : filteredAssets.length === 0 ? (
          <div className="py-16 text-center text-xs font-mono text-[#8c7e73] border border-dashed border-[#e6dec9] rounded-2xl">
            {searchTerm ? 'No images match your search criteria.' : 'No images uploaded yet. Use the dropzone above to upload.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredAssets.map((asset) => {
              const imgTag = `<img src="${asset.url}" alt="${asset.name.replace(/"/g, '&quot;')}" class="w-full h-auto rounded-xl my-4" />`;
              const isCopied = copiedId === asset.id;
              const isTagCopied = copiedTagId === asset.id;

              return (
                <div
                  key={asset.id}
                  className="bg-[#FAF7F2] border border-[#e6dec9] hover:border-[#df7e44]/60 rounded-2xl p-4 flex flex-col justify-between transition-all group shadow-xs"
                >
                  <div className="space-y-3">
                    {/* Image Preview Box */}
                    <div className="aspect-16/10 rounded-xl overflow-hidden bg-stone-200 border border-[#e6dec9] relative group-hover:shadow-xs transition-all">
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/75 text-white text-[10px] font-mono rounded-md backdrop-blur-xs">
                        {asset.size}
                      </span>
                    </div>

                    {/* Asset Details */}
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#181512] truncate" title={asset.name}>
                        {asset.name}
                      </h4>
                      <p className="text-[11px] font-mono text-[#8c7e73]">
                        {new Date(asset.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  {/* Actions Grid */}
                  <div className="mt-4 pt-3 border-t border-[#e6dec9]/60 space-y-2">
                    <button
                      onClick={() => copyToClipboard(asset.url, asset.id, 'url')}
                      className={`w-full py-1.5 px-3 rounded-lg text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white hover:bg-[#df7e44]/10 text-[#181512] border border-[#e6dec9]'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-[#df7e44]" />}
                      <span>{isCopied ? 'URL Copied!' : 'Copy Image URL'}</span>
                    </button>

                    <button
                      onClick={() => copyToClipboard(imgTag, asset.id, 'tag')}
                      className={`w-full py-1.5 px-3 rounded-lg text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isTagCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white hover:bg-stone-100 text-[#181512] border border-[#e6dec9]'
                      }`}
                    >
                      {isTagCopied ? <Check className="w-3.5 h-3.5" /> : <FileCode className="w-3.5 h-3.5 text-[#3a322b]" />}
                      <span>{isTagCopied ? 'Tag Copied!' : 'Copy <img> Tag'}</span>
                    </button>

                    <div className="flex items-center gap-2 pt-1">
                      {onSelectImageForEditor && (
                        <button
                          onClick={() => onSelectImageForEditor(asset.url)}
                          className="flex-1 py-1 px-2 bg-[#df7e44]/10 hover:bg-[#df7e44]/20 text-[#df7e44] rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer"
                        >
                          Use in Editor
                        </button>
                      )}

                      <button
                        onClick={() => setConfirmDeleteAsset(asset)}
                        className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg border border-transparent hover:border-red-200 transition-colors cursor-pointer ml-auto"
                        title="Delete image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeleteAsset && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#e6dec9] shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#181512]">Confirm Image Deletion</h3>
            </div>

            <p className="text-xs text-[#8c7e73] leading-relaxed">
              Are you sure you want to delete <strong className="text-[#181512]">{confirmDeleteAsset.name}</strong> from the database gallery? Any published post referencing this URL will no longer show the image.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmDeleteAsset(null)}
                className="px-4 py-2 border border-[#e6dec9] rounded-xl text-xs font-mono text-[#8c7e73] hover:text-[#181512] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDeleteAsset)}
                disabled={deletingId === confirmDeleteAsset.id}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                {deletingId === confirmDeleteAsset.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Asset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
