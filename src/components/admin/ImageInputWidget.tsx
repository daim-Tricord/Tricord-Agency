import React, { useState, useRef } from 'react';
import { compressImage, saveMediaAsset, fetchMediaAssets, MediaAsset } from '../../lib/firebase';
import { Upload, Image as ImageIcon, Loader2, Search, Check, X, Sparkles } from 'lucide-react';

interface ImageInputWidgetProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  compact?: boolean;
}

export default function ImageInputWidget({
  value,
  onChange,
  label = 'Image URL',
  placeholder = 'https://...',
  className = '',
  compact = false
}: ImageInputWidgetProps) {
  const [uploading, setUploading] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryAssets, setGalleryAssets] = useState<MediaAsset[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setUploading(true);
    setUploadStatus('Compressing and uploading image...');

    try {
      const dataUrl = await compressImage(file, 1400, 0.85);
      const sizeFormatted = (file.size / 1024).toFixed(1) + ' KB';

      const asset: MediaAsset = {
        id: `img_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        name: file.name,
        url: dataUrl,
        size: sizeFormatted,
        type: file.type || 'image/jpeg',
        createdAt: new Date().toISOString()
      };

      await saveMediaAsset(asset);
      onChange(dataUrl);
      setUploadStatus('Image uploaded & saved to media library!');
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (err: any) {
      console.error('Error uploading image file:', err);
      setUploadStatus('Failed to upload image.');
      setTimeout(() => setUploadStatus(null), 3000);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const openGalleryModal = async () => {
    setShowGalleryModal(true);
    setLoadingGallery(true);
    try {
      const data = await fetchMediaAssets();
      setGalleryAssets(data);
    } catch (err) {
      console.error('Error fetching gallery assets:', err);
    } finally {
      setLoadingGallery(false);
    }
  };

  const filteredGallery = galleryAssets.filter(a =>
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-mono font-bold uppercase text-[#8c7e73]">
          <span>{label}</span>
          {uploadStatus && (
            <span className="text-[10px] text-emerald-600 font-normal">{uploadStatus}</span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {/* Main URL Text Input */}
        <div className="relative w-full">
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44] pr-8"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-red-500 cursor-pointer"
              title="Clear image URL"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Action Buttons Row */}
        <div className="flex items-center gap-2">
          {/* Direct Upload Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex-1 px-2.5 py-2 bg-[#181512] hover:bg-[#2b2622] text-white text-[11px] font-mono font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 min-w-0"
            title="Directly upload image file from device"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#df7e44] shrink-0" />
            ) : (
              <Upload className="w-3.5 h-3.5 text-[#df7e44] shrink-0" />
            )}
            <span className="truncate">{uploading ? 'Uploading...' : 'Upload File'}</span>
          </button>

          {/* Media Asset Gallery Selector Button */}
          <button
            type="button"
            onClick={openGalleryModal}
            className="flex-1 px-2.5 py-2 bg-white hover:bg-[#FAF7F2] text-[#181512] border border-[#e6dec9] text-[11px] font-mono font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer hover:border-[#df7e44] min-w-0"
            title="Pick existing hosted image from Media Library"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#df7e44] shrink-0" />
            <span className="truncate">Gallery</span>
          </button>
        </div>
      </div>

      {/* Image Preview Thumb if value exists */}
      {value && (
        <div className="flex items-center gap-3 pt-1">
          <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#e6dec9] bg-stone-100 shrink-0">
            <img src={value} alt="Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as any).style.display = 'none'; }} />
          </div>
          <span className="text-[11px] font-mono text-stone-500 truncate max-w-xs">{value}</span>
        </div>
      )}

      {/* Gallery Modal Picker */}
      {showGalleryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 border border-[#e6dec9] shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-[#e6dec9]/60 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#181512] flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#df7e44]" />
                  <span>Select Image from Media Library</span>
                </h3>
                <p className="text-xs font-mono text-[#8c7e73]">Click any stored image asset to select it into your widget.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="p-1.5 hover:bg-stone-100 text-[#181512] rounded-xl border border-[#e6dec9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#8c7e73] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search images by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#FAF7F2] border border-[#e6dec9] rounded-xl text-xs text-[#181512] focus:outline-none focus:border-[#df7e44]"
              />
            </div>

            {/* Media Asset List */}
            <div className="flex-1 overflow-y-auto pr-1">
              {loadingGallery ? (
                <div className="py-12 text-center text-xs font-mono text-[#8c7e73] flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-[#df7e44]" />
                  <span>Loading hosted media assets...</span>
                </div>
              ) : filteredGallery.length === 0 ? (
                <div className="py-12 text-center text-xs font-mono text-[#8c7e73] border border-dashed border-[#e6dec9] rounded-2xl">
                  No images found. Upload a file directly using the "Upload File" button above.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {filteredGallery.map((asset) => {
                    const isSelected = value === asset.url;
                    return (
                      <div
                        key={asset.id}
                        onClick={() => {
                          onChange(asset.url);
                          setShowGalleryModal(false);
                        }}
                        className={`group bg-[#FAF7F2] border rounded-2xl p-2.5 cursor-pointer transition-all space-y-2 relative ${
                          isSelected ? 'border-[#df7e44] ring-2 ring-[#df7e44]/30' : 'border-[#e6dec9] hover:border-[#df7e44]'
                        }`}
                      >
                        <div className="aspect-4/3 rounded-xl overflow-hidden bg-stone-200">
                          <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <div className="flex justify-between items-center text-left">
                          <span className="font-serif font-bold text-xs text-[#181512] truncate max-w-[110px]" title={asset.name}>
                            {asset.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#8c7e73]">{asset.size}</span>
                        </div>

                        {isSelected && (
                          <div className="absolute top-4 right-4 bg-[#df7e44] text-white p-1 rounded-full shadow-xs">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#e6dec9]/60 pt-3 flex justify-between items-center text-xs font-mono text-[#8c7e73]">
              <span>{filteredGallery.length} media asset{filteredGallery.length !== 1 ? 's' : ''} available</span>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="px-4 py-2 bg-[#181512] text-white text-xs font-mono font-bold uppercase rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
