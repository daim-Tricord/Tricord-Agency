import React from 'react';
import { Maximize2, Sliders } from 'lucide-react';

interface ArticleLayoutWidthControlProps {
  contentWidthPercent: number;
  setContentWidthPercent: (val: number) => void;
}

export default function ArticleLayoutWidthControl({
  contentWidthPercent,
  setContentWidthPercent,
}: ArticleLayoutWidthControlProps) {
  const isFullWidth = contentWidthPercent === 100;

  return (
    <div className="bg-white border border-[#e6dec9] rounded-2xl p-6 space-y-5 shadow-xs" id="article-width-control-panel">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e6dec9]/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#df7e44]/10 text-[#df7e44] flex items-center justify-center font-bold">
            <Maximize2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-base text-[#181512]">
              Article Layout & Width Settings
            </h3>
            <p className="text-xs text-[#8c7e73]">
              Adjust the width slider from left to right with precise percentage tick points.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-[#8c7e73]">Active Width:</span>
          <span className="px-3 py-1 bg-[#FAF7F2] border border-[#e6dec9] rounded-full text-xs font-mono font-bold text-[#df7e44]">
            {contentWidthPercent}% {isFullWidth ? '(Full Width)' : ''}
          </span>
        </div>
      </div>

      {/* Interactive Slider Bar (Left to Right with Tick Points) */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold uppercase text-[#8c7e73] flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#df7e44]" />
            Width Slider (Left 50% to Right 100%)
          </span>
          <span className="text-[#181512] font-bold text-sm px-2.5 py-1 bg-[#FAF7F2] border border-[#e6dec9] rounded-lg">{contentWidthPercent}%</span>
        </div>

        <div className="relative flex flex-col gap-2 pt-2 pb-1">
          <input
            type="range"
            min={50}
            max={100}
            step={1}
            value={contentWidthPercent}
            onChange={(e) => setContentWidthPercent(Number(e.target.value))}
            className="w-full h-3 bg-[#e6dec9] rounded-lg appearance-none cursor-pointer accent-[#df7e44] focus:outline-none"
            id="width-slider-range"
          />
          {/* Tick Points Bar */}
          <div className="flex justify-between px-1 text-[10px] font-mono text-[#8c7e73]">
            <button type="button" onClick={() => setContentWidthPercent(50)} className="hover:text-[#df7e44] cursor-pointer">
              | 50% (Left)
            </button>
            <button type="button" onClick={() => setContentWidthPercent(65)} className="hover:text-[#df7e44] cursor-pointer">
              | 65%
            </button>
            <button type="button" onClick={() => setContentWidthPercent(80)} className="hover:text-[#df7e44] cursor-pointer">
              | 80%
            </button>
            <button type="button" onClick={() => setContentWidthPercent(100)} className="hover:text-[#df7e44] font-bold text-[#df7e44] cursor-pointer">
              | 100% (Right / Full)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
