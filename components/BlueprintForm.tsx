import React, { useState } from 'react';
import { BlueprintConfig } from '../types';
import { Ruler, BedDouble, ChefHat, Car, Sofa, FileText, Sparkles, FolderPen } from 'lucide-react';

interface BlueprintFormProps {
  onGenerate: (config: BlueprintConfig) => void;
  isLoading: boolean;
}

export const BlueprintForm: React.FC<BlueprintFormProps> = ({ onGenerate, isLoading }) => {
  const [config, setConfig] = useState<BlueprintConfig>({
    projectName: 'My Dream Home',
    width: 40,
    length: 50,
    bedrooms: 3,
    bathrooms: 2,
    kitchenStyle: 'Open Concept',
    livingArea: true,
    garage: false,
    additionalNotes: '',
    theme: 'Modern Blue'
  });

  const handleChange = (key: keyof BlueprintConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(config);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Project Name */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
          <FolderPen className="w-3 h-3" /> Project Name
        </label>
        <input
          type="text"
          value={config.projectName}
          onChange={(e) => handleChange('projectName', e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
          placeholder="e.g. Pakistani Urban Home"
        />
      </div>

      <hr className="border-slate-800" />

      {/* Dimensions Section */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Ruler className="w-3 h-3" /> Basic Dimensions (ft)
        </label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Width</label>
            <input
              type="number"
              min={10}
              max={200}
              value={config.width}
              onChange={(e) => handleChange('width', parseInt(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Length</label>
            <input
              type="number"
              min={10}
              max={200}
              value={config.length}
              onChange={(e) => handleChange('length', parseInt(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Rooms Section */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <BedDouble className="w-3 h-3" /> Room Configuration
        </label>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800">
             <label className="block text-xs text-slate-500 mb-2">Bedrooms</label>
             <div className="flex items-center justify-between">
                <button type="button" onClick={() => handleChange('bedrooms', Math.max(0, config.bedrooms - 1))} className="w-8 h-8 flex items-center justify-center bg-slate-700 rounded hover:bg-slate-600">-</button>
                <span className="font-mono text-lg font-bold">{config.bedrooms}</span>
                <button type="button" onClick={() => handleChange('bedrooms', Math.min(10, config.bedrooms + 1))} className="w-8 h-8 flex items-center justify-center bg-slate-700 rounded hover:bg-slate-600">+</button>
             </div>
          </div>
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800">
             <label className="block text-xs text-slate-500 mb-2">Bathrooms</label>
             <div className="flex items-center justify-between">
                <button type="button" onClick={() => handleChange('bathrooms', Math.max(0, config.bathrooms - 0.5))} className="w-8 h-8 flex items-center justify-center bg-slate-700 rounded hover:bg-slate-600">-</button>
                <span className="font-mono text-lg font-bold">{config.bathrooms}</span>
                <button type="button" onClick={() => handleChange('bathrooms', Math.min(10, config.bathrooms + 0.5))} className="w-8 h-8 flex items-center justify-center bg-slate-700 rounded hover:bg-slate-600">+</button>
             </div>
          </div>
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Features Section */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <ChefHat className="w-3 h-3" /> Kitchen & Features
        </label>
        
        <div className="grid grid-cols-1 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Kitchen Style</label>
            <select 
              value={config.kitchenStyle}
              onChange={(e) => handleChange('kitchenStyle', e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option>Standard</option>
              <option>Open Concept</option>
              <option>Galley</option>
              <option>Island</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleChange('livingArea', !config.livingArea)}
              className={`flex-1 py-2 px-3 rounded-md border text-sm flex items-center justify-center gap-2 transition-colors ${config.livingArea ? 'bg-brand-900/30 border-brand-600 text-brand-200' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`}
            >
              <Sofa className="w-4 h-4" />
              Large Living
            </button>
             <button
              type="button"
              onClick={() => handleChange('garage', !config.garage)}
              className={`flex-1 py-2 px-3 rounded-md border text-sm flex items-center justify-center gap-2 transition-colors ${config.garage ? 'bg-brand-900/30 border-brand-600 text-brand-200' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`}
            >
              <Car className="w-4 h-4" />
              Garage
            </button>
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1">Visual Style</label>
            <select 
              value={config.theme}
              onChange={(e) => handleChange('theme', e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option>Modern Blue</option>
              <option>Technical CAD</option>
              <option>Architectural Sketch</option>
            </select>
          </div>
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Additional Notes */}
      <div className="space-y-3">
         <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3 h-3" /> Specific Requirements
        </label>
        <textarea
          rows={3}
          value={config.additionalNotes}
          onChange={(e) => handleChange('additionalNotes', e.target.value)}
          placeholder="e.g., Master bedroom in South-East corner, double vanity in main bath, walk-in pantry..."
          className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500 focus:outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-white shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
          isLoading 
            ? 'bg-slate-700 cursor-not-allowed' 
            : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 border border-brand-400/20'
        }`}
      >
        {isLoading ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating Blueprints...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Layout
          </>
        )}
      </button>
    </form>
  );
};