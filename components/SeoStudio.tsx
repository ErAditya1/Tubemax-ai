
import React, { useState } from 'react';
import { optimizeSeo } from '../services/gemini';

interface SeoResult {
  optimizedTitles: string[];
  enhancedDescription: string;
  recommendedTags: string[];
  seoStrength: number;
  justification: string;
}

const SeoStudio: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!formData.title) return;
    setLoading(true);
    try {
      const data = await optimizeSeo(formData.title, formData.description, formData.tags);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-black tracking-tight">SEO <span className="text-emerald-500">Studio</span></h1>
        <p className="text-slate-400 text-lg">Harness high-intent keywords and algorithmic triggers for maximum reach.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl border-slate-800/50 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-pen-nib text-emerald-500"></i>
              </div>
              <h3 className="font-bold text-slate-200 uppercase text-xs tracking-widest">Metadata Editor</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Video Title</label>
                <input 
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="The original title of your video..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Description Draft</label>
                <textarea 
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Paste your script summary or current description..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Target Keywords (Optional)</label>
                <input 
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  placeholder="Comma separated tags..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition"
                />
              </div>
            </div>

            <button 
              onClick={handleOptimize}
              disabled={loading || !formData.title}
              className="w-full bg-emerald-600 px-6 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg shadow-emerald-900/20 active:scale-95 text-white"
            >
              {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-sparkles"></i>}
              {loading ? 'Optimizing for Algorithm...' : 'Optimize Metadata'}
            </button>
          </div>
          
          <div className="glass p-6 rounded-3xl border-slate-800/50">
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-4 tracking-widest">Why SEO Matters</h4>
             <p className="text-sm text-slate-400 leading-relaxed">
               YouTube is the world's second-largest search engine. Proper metadata doesn't just help search; it informs the <strong>Suggested</strong> algorithm about your video's content, increasing impressions among relevant audiences.
             </p>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {!result && !loading && (
            <div className="glass p-12 rounded-3xl text-center text-slate-500 flex flex-col items-center justify-center h-full border-slate-800/50">
              <i className="fa-solid fa-magnifying-glass text-4xl opacity-20 mb-6"></i>
              <h3 className="text-xl font-bold text-slate-300 mb-2">Awaiting Data</h3>
              <p className="max-w-xs mx-auto text-sm">
                Fill in your video details to generate search-optimized titles, descriptions, and tags.
              </p>
            </div>
          )}

          {loading && (
            <div className="glass p-12 rounded-3xl text-center flex flex-col items-center justify-center h-full border-emerald-500/10">
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 animate-pulse border border-emerald-500/30">
                 <i className="fa-solid fa-microchip text-2xl text-emerald-500"></i>
              </div>
              <p className="text-slate-200 font-bold">SEO Engine Processing...</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              {/* SEO Score */}
              <div className="glass p-6 rounded-3xl border-emerald-500/20">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Search Strength</span>
                  <span className="text-2xl font-black text-emerald-400">{result.seoStrength}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000" style={{ width: `${result.seoStrength}%` }}></div>
                </div>
                <p className="mt-4 text-xs text-slate-400 leading-relaxed italic">
                  "{result.justification}"
                </p>
              </div>

              {/* Title Suggestions */}
              <div className="glass p-6 rounded-3xl border-slate-800/50">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-heading text-blue-500"></i> Optimized Titles
                </h3>
                <div className="space-y-3">
                  {result.optimizedTitles.map((title, i) => (
                    <div key={i} className="group relative">
                      <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 hover:border-blue-500/50 transition pr-12">
                        <p className="text-sm font-medium text-slate-200">{title}</p>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(title, `title-${i}`)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition"
                      >
                        <i className={`fa-solid ${copiedField === `title-${i}` ? 'fa-check text-emerald-500' : 'fa-copy'}`}></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Description */}
              <div className="glass p-6 rounded-3xl border-slate-800/50">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                    <i className="fa-solid fa-align-left text-amber-500"></i> Smart Description
                  </h3>
                  <button 
                    onClick={() => copyToClipboard(result.enhancedDescription, 'description')}
                    className="text-xs font-bold text-slate-500 hover:text-white transition flex items-center gap-2"
                  >
                    <i className={`fa-solid ${copiedField === 'description' ? 'fa-check text-emerald-500' : 'fa-copy'}`}></i>
                    {copiedField === 'description' ? 'Copied!' : 'Copy All'}
                  </button>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 max-h-64 overflow-y-auto custom-scrollbar">
                  <p className="text-xs text-slate-400 whitespace-pre-wrap leading-relaxed">
                    {result.enhancedDescription}
                  </p>
                </div>
              </div>

              {/* Recommended Tags */}
              <div className="glass p-6 rounded-3xl border-slate-800/50">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-tags text-purple-500"></i> Recommended Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.recommendedTags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-400">
                      {tag}
                    </span>
                  ))}
                  <button 
                    onClick={() => copyToClipboard(result.recommendedTags.join(', '), 'tags')}
                    className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-lg text-[10px] font-bold text-purple-500 hover:bg-purple-500 hover:text-white transition ml-auto"
                  >
                    {copiedField === 'tags' ? 'Copied List' : 'Copy Tag List'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeoStudio;
