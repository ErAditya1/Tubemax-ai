
import React, { useState } from 'react';
import { analyzeVideo } from '../services/gemini';
import { AnalysisResult } from '../types';

const VideoAnalyzer: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    try {
      // Mock data for initial analysis prompt
      const data = await analyzeVideo(
        "Ultimate Guide to Growing on YouTube in 2025",
        "Learn how to optimize your channel using AI. This video covers SEO, retention, and thumbnails.",
        ["youtube growth", "ai tools", "seo tips"]
      );
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">AI Video Strategist</h1>
        <p className="text-slate-400 text-lg">Paste your video link or metadata to unlock organic growth secrets.</p>
      </div>

      <div className="glass p-2 rounded-2xl flex flex-col md:flex-row gap-2">
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="flex-1 bg-transparent px-4 py-3 outline-none text-slate-100 placeholder:text-slate-600"
        />
        <button 
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-yt-red px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
          Analyze Video
        </button>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Scores */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
            <ScoreCard label="SEO Optimization" score={result.seoScore} color="text-emerald-400" />
            <ScoreCard label="Retention Strategy" score={result.retentionScore} color="text-blue-400" />
            <ScoreCard label="Expected CTR" score={result.ctrScore} color="text-amber-400" />
          </div>

          {/* Detailed Results */}
          <div className="md:col-span-2 space-y-6">
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <i className="fa-solid fa-rocket text-red-500"></i>
                Viral Title Suggestions
              </h3>
              <div className="space-y-3">
                {result.suggestions.titles.map((title, i) => (
                  <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-red-500/50 transition cursor-pointer group">
                    <p className="font-medium group-hover:text-red-400">{title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <i className="fa-solid fa-hook text-blue-500"></i>
                High-Retention Hooks
              </h3>
              <div className="space-y-4">
                {result.suggestions.hooks.map((hook, i) => (
                  <div key={i} className="p-4 rounded-xl border-l-4 border-blue-500 bg-blue-500/5">
                    <p className="italic text-slate-300">{hook}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-bold mb-3">Pacing Insights</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{result.pacingAnalysis}</p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-bold mb-3 text-emerald-400">Keyword Gaps</h3>
              <div className="flex flex-wrap gap-2">
                {result.suggestions.keywordGaps.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-semibold border border-emerald-500/20">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-bold mb-3 text-amber-400">Thumbnail Edge</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{result.suggestions.thumbnailStrategy}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ScoreCard = ({ label, score, color }: { label: string, score: number, color: string }) => (
  <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
    <div className={`text-4xl font-black mb-2 ${color}`}>{score}%</div>
    <div className="text-slate-400 text-sm font-medium">{label}</div>
    <div className="w-full bg-slate-800 h-2 mt-4 rounded-full overflow-hidden">
      <div className={`h-full ${color.replace('text', 'bg')}`} style={{ width: `${score}%` }}></div>
    </div>
  </div>
);

export default VideoAnalyzer;
