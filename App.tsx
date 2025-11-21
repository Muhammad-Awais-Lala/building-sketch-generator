import React, { useState, useCallback } from 'react';
import { LayoutDashboard, PenTool, Download, Share2, Info } from 'lucide-react';
import { BlueprintForm } from './components/BlueprintForm';
import { BlueprintDisplay } from './components/BlueprintDisplay';
import { generateBlueprint } from './services/geminiService';
import { BlueprintConfig, GeneratedImage } from './types';

export default function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (config: BlueprintConfig) => {
    setIsGenerating(true);
    setError(null);
    setGeneratedResult(null); // Clear previous result while loading

    try {
      const result = await generateBlueprint(config);
      setGeneratedResult(result);
    } catch (err: any) {
      console.error("Generation failed:", err);
      setError(err.message || "Failed to generate blueprint. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-950 bg-grid-pattern">
      {/* Header */}
      <header className="flex-none h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-600 rounded-lg">
            <PenTool className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">AutoArchitect AI</h1>
            <p className="text-xs text-slate-400">Generative CAD Floor Plans</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-sm text-slate-400 hover:text-brand-400 transition-colors hidden md:block">Documentation</a>
          <div className="h-4 w-px bg-slate-700 hidden md:block"></div>
          <div className="flex items-center gap-2 text-xs font-mono text-brand-500 bg-brand-950/50 px-3 py-1 rounded-full border border-brand-900">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            System Ready
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Panel: Controls */}
        <aside className="w-full lg:w-[400px] xl:w-[450px] flex-none overflow-y-auto border-r border-slate-800 bg-slate-900/50 p-6 z-0">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-brand-400" />
              Configuration
            </h2>
            <p className="text-sm text-slate-400 mt-1">Define your architectural constraints.</p>
          </div>
          
          <BlueprintForm onGenerate={handleGenerate} isLoading={isGenerating} />

          {error && (
            <div className="mt-6 p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200 text-sm">
              <p className="font-bold mb-1">Error</p>
              {error}
            </div>
          )}
          
          <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
             <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-brand-400 mt-0.5" />
                <div className="text-xs text-slate-400 leading-relaxed">
                   <p className="font-semibold text-slate-300 mb-1">Pro Tip:</p>
                   Be specific in the "Additional Requirements" field. Mentioning specific layout styles like "Open Concept" or "Corridor Layout" yields better results.
                </div>
             </div>
          </div>
        </aside>

        {/* Right Panel: Visualization */}
        <section className="flex-1 flex flex-col bg-black/20 relative overflow-hidden">
           <div className="flex-1 p-6 md:p-10 flex items-center justify-center overflow-auto">
              <BlueprintDisplay 
                isLoading={isGenerating} 
                result={generatedResult} 
              />
           </div>
        </section>

      </main>
    </div>
  );
}