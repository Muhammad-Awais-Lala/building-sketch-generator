import React, { useState, useEffect } from 'react';
import { GeneratedImage } from '../types';
import { Download, ZoomIn, Copy, FileText, Image as ImageIcon } from 'lucide-react';

interface BlueprintDisplayProps {
  isLoading: boolean;
  result: GeneratedImage | null;
}

export const BlueprintDisplay: React.FC<BlueprintDisplayProps> = ({ isLoading, result }) => {
  const [zoom, setZoom] = useState(false);
  const [viewMode, setViewMode] = useState<'image' | 'prompt'>('image');
  const [copied, setCopied] = useState(false);

  // Reset state when new result arrives
  useEffect(() => {
    setZoom(false);
    setViewMode('image');
  }, [result]);

  const handleCopyPrompt = () => {
    if (result?.promptUsed) {
      navigator.clipboard.writeText(result.promptUsed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center max-w-md mx-auto p-8 animate-pulse">
        <div className="w-24 h-24 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mb-8"></div>
        <h3 className="text-xl font-bold text-white mb-2">Generating Layout</h3>
        <p className="text-slate-400">Our AI is calculating spatial requirements, drawing walls, and placing furniture based on your specifications...</p>
        <div className="mt-8 w-full space-y-2">
           <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-brand-500 w-1/3 animate-[pulse_2s_ease-in-out_infinite]"></div>
           </div>
           <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>Drafting</span>
              <span>Rendering</span>
              <span>Finalizing</span>
           </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30 p-12">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
           <ImageIcon className="w-10 h-10 text-slate-500" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Ready to Design</h3>
        <p className="text-slate-400 max-w-sm">
          Configure your room requirements on the left and click "Generate Layout" to create a professional customized 2D blueprint.
        </p>
      </div>
    );
  }

  const handleDownload = () => {
    if (!result.imageUrl) return;
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `floorplan-${result.timestamp}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative w-full h-full flex flex-col group">
      {/* View Toggle Tabs */}
      <div className="absolute top-4 left-4 z-20 flex bg-slate-900/90 rounded-lg p-1 border border-slate-700 shadow-lg backdrop-blur-sm">
         <button 
            onClick={() => setViewMode('image')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'image' ? 'bg-brand-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
         >
            <ImageIcon className="w-3.5 h-3.5" /> Blueprint
         </button>
         <button 
            onClick={() => setViewMode('prompt')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'prompt' ? 'bg-brand-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
         >
            <FileText className="w-3.5 h-3.5" /> View Prompt
         </button>
      </div>

      {/* Action Toolbar */}
      {viewMode === 'image' && (
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button 
            onClick={() => setZoom(!zoom)}
            className="p-2 bg-slate-900/90 text-white rounded-lg border border-slate-700 hover:bg-brand-600 hover:border-brand-500 transition-all shadow-lg backdrop-blur-sm"
            title="Toggle Zoom"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button 
            onClick={handleDownload}
            className="p-2 bg-brand-600 text-white rounded-lg border border-brand-500 hover:bg-brand-500 transition-all shadow-lg backdrop-blur-sm flex items-center gap-2 px-3 font-medium"
            title="Download Image"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Export CAD</span>
          </button>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 w-full h-full overflow-hidden flex items-center justify-center p-4">
         {viewMode === 'image' ? (
            <div 
              className={`
                relative transition-all duration-300 ease-out bg-white shadow-2xl border border-slate-200
                ${zoom ? 'w-full h-auto max-h-none overflow-visible scale-100 cursor-zoom-out p-2' : 'max-w-full max-h-full p-4 cursor-zoom-in'}
              `}
              onClick={() => setZoom(!zoom)}
            >
              <img 
                src={result.imageUrl} 
                alt="Generated Floor Plan" 
                className="w-full h-full object-contain"
              />
              
              {/* Scale Indicator */}
              <div className="absolute bottom-6 right-6 bg-white/90 px-2 py-1 border border-black/10 text-[10px] font-mono text-black pointer-events-none shadow-sm">
                SCALE: 1:100 | {result.dimensions.width}' x {result.dimensions.length}'
              </div>
            </div>
         ) : (
            <div className="w-full max-w-2xl h-auto max-h-[80%] bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl overflow-hidden flex flex-col">
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Generation Prompt</h3>
                  <button 
                     onClick={handleCopyPrompt}
                     className="flex items-center gap-2 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                  >
                     {copied ? (
                        <span className="text-green-400">Copied!</span>
                     ) : (
                        <>
                           <Copy className="w-3.5 h-3.5" /> Copy Text
                        </>
                     )}
                  </button>
               </div>
               <div className="flex-1 overflow-y-auto bg-black/30 rounded-lg p-4 border border-slate-800/50">
                  <pre className="text-sm text-slate-400 whitespace-pre-wrap font-mono leading-relaxed">
                     {result.promptUsed}
                  </pre>
               </div>
            </div>
         )}
      </div>

      {viewMode === 'image' && !zoom && (
        <p className="absolute bottom-4 text-slate-500 text-xs pointer-events-none bg-slate-900/50 px-3 py-1 rounded-full backdrop-blur-sm">
          Click image to zoom
        </p>
      )}
    </div>
  );
};