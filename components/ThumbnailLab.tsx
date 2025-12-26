
import React, { useState, useRef, useCallback } from 'react';
import { analyzeThumbnail } from '../services/gemini';
import { ThumbnailAnalysisResult } from '../types';

const ThumbnailLab: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<ThumbnailAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File is too large. Max size is 5MB.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setResult(null);
    };
    reader.onerror = () => {
      setError('Failed to read file. Try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setLoading(true);
    setError(null);
    try {
      const parts = selectedImage.split(',');
      const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
      const base64Data = parts[1];
      const data = await analyzeThumbnail(base64Data, mimeType);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('AI Analysis failed. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Thumbnail <span className="text-red-500">Vision Lab</span></h1>
        <p className="text-slate-400 text-lg">Use Google Gemini Vision to audit your visuals for maximum CTR.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Upload Section */}
        <div className="space-y-6">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`glass relative h-96 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden group ${
              isDragging ? 'border-red-500 bg-red-500/5 scale-[1.02]' : 
              selectedImage ? 'border-red-500/30' : 'border-slate-800 hover:border-slate-600'
            }`}
          >
            {selectedImage ? (
              <div className="relative w-full h-full p-4">
                <img src={selectedImage} alt="Preview" className="w-full h-full object-contain rounded-xl shadow-2xl shadow-black/50" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                   <p className="text-white font-bold bg-slate-900/80 px-4 py-2 rounded-full">Change Image</p>
                </div>
              </div>
            ) : (
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-cloud-arrow-up text-3xl text-slate-400 group-hover:text-red-500 transition-colors"></i>
                </div>
                <p className="text-slate-200 font-bold text-xl mb-2">Drop your thumbnail here</p>
                <p className="text-slate-500 font-medium">Or click to browse your files</p>
                <div className="mt-6 flex justify-center gap-3">
                   <span className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs text-slate-400 border border-slate-700">PNG</span>
                   <span className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs text-slate-400 border border-slate-700">JPG</span>
                   <span className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs text-slate-400 border border-slate-700">WEBP</span>
                </div>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl flex items-center gap-3 animate-in shake duration-300">
              <i className="fa-solid fa-circle-exclamation"></i>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <div className="flex gap-4">
            <button 
              onClick={() => { setSelectedImage(null); setResult(null); setError(null); }}
              className="flex-1 px-6 py-4 rounded-2xl bg-slate-900 text-slate-400 font-bold hover:bg-slate-800 hover:text-white transition flex items-center justify-center gap-2"
              disabled={!selectedImage || loading}
            >
              <i className="fa-solid fa-trash-can text-sm"></i>
              Reset
            </button>
            <button 
              onClick={handleAnalyze}
              className="flex-[2] bg-yt-red px-6 py-4 rounded-2xl font-bold hover:bg-red-700 transition flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg shadow-red-900/20 active:scale-95"
              disabled={!selectedImage || loading}
            >
              {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
              {loading ? 'Analyzing Design Metrics...' : 'Analyze Thumbnail'}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6 min-h-[500px]">
          {!result && !loading && (
            <div className="glass p-12 rounded-3xl text-center text-slate-500 flex flex-col items-center justify-center h-full border-slate-800/50">
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 border border-slate-800">
                 <i className="fa-solid fa-chart-line text-2xl opacity-40"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-300 mb-2">No Analysis Yet</h3>
              <p className="max-w-xs mx-auto leading-relaxed">
                Upload a thumbnail concept to get AI feedback on visual hierarchy, emotion, and CTR potency.
              </p>
            </div>
          )}

          {loading && (
            <div className="glass p-12 rounded-3xl text-center flex flex-col items-center justify-center h-full animate-pulse border-red-500/10">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-red-500/20 rounded-full animate-ping absolute inset-0"></div>
                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center relative border border-red-500/30">
                   <i className="fa-solid fa-brain text-3xl text-red-500"></i>
                </div>
              </div>
              <p className="text-slate-200 font-bold text-xl mb-2">Gemini is Thinking...</p>
              <div className="space-y-2 max-w-xs mx-auto">
                <p className="text-slate-500 text-sm">Evaluating color temperature...</p>
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-3xl text-center border-emerald-500/20">
                  <div className="text-emerald-500 font-bold text-[10px] uppercase tracking-widest mb-1">CTR Potency</div>
                  <div className="text-5xl font-black text-emerald-400">{result.overallScore}%</div>
                  <div className="mt-3 flex justify-center">
                    <div className="h-1.5 w-full bg-slate-800 rounded-full">
                       <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${result.overallScore}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="glass p-6 rounded-3xl text-center border-blue-500/20">
                  <div className="text-blue-500 font-bold text-[10px] uppercase tracking-widest mb-1">Readability</div>
                  <div className="text-5xl font-black text-blue-400">{result.contrastScore}%</div>
                  <div className="mt-3 flex justify-center">
                    <div className="h-1.5 w-full bg-slate-800 rounded-full">
                       <div className="h-full bg-blue-500 rounded-full" style={{ width: `${result.contrastScore}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass p-6 rounded-3xl border-slate-800/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-palette text-red-500"></i>
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                    Design Audit
                  </h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Dominant Vibe</span>
                    <span className="text-red-400 font-semibold">{result.emotionDetected}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed bg-slate-900/40 p-4 rounded-2xl border border-slate-800">
                    {result.colorAnalysis}
                  </p>
                </div>
              </div>

              <div className="glass p-6 rounded-3xl border-slate-800/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-eye text-blue-500"></i>
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                    Attention Mapping
                  </h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {result.visualHierarchy}
                </p>
              </div>

              <div className="glass p-6 rounded-3xl border-l-4 border-amber-500 bg-amber-500/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-flask-vial text-amber-500"></i>
                  </div>
                  <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest">
                    A/B Test Hypotheses
                  </h3>
                </div>
                <ul className="space-y-3">
                  {result.abTestIdeas.map((idea, i) => (
                    <li key={i} className="text-sm text-slate-300 flex gap-3 group">
                      <div className="w-5 h-5 bg-slate-800 rounded-md flex items-center justify-center text-[10px] font-bold text-amber-500 mt-0.5 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                        {i + 1}
                      </div>
                      <span className="flex-1">{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThumbnailLab;
