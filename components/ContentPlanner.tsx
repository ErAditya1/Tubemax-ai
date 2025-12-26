
import React, { useState } from 'react';
import { generateContentIdeas } from '../services/gemini';
import { ContentIdea } from '../types';

const ContentPlanner: React.FC = () => {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);

  const handleGenerate = async () => {
    if (!niche) return;
    setLoading(true);
    try {
      const data = await generateContentIdeas(niche);
      setIdeas(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 animate-in zoom-in-95 duration-500">
      <header>
        <h1 className="text-3xl font-bold">AI Content Planner</h1>
        <p className="text-slate-400">Discover what's trending and plan your next viral hit.</p>
      </header>

      <div className="glass p-6 rounded-2xl space-y-4">
        <label className="block text-sm font-medium text-slate-400">Target Niche / Topic</label>
        <div className="flex gap-4">
          <input 
            type="text" 
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. AI Technology, Vegan Cooking, Fitness"
            className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:border-red-500 outline-none"
          />
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Get Ideas'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map((idea, i) => (
          <div key={i} className="glass p-6 rounded-2xl group hover:border-red-500/50 transition">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                idea.potential === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'
              }`}>
                {idea.potential} Potential
              </span>
              <button className="text-slate-500 hover:text-white"><i className="fa-solid fa-bookmark"></i></button>
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-red-400 transition">{idea.topic}</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              <span className="text-slate-200 font-semibold block mb-1">Hook Strategy:</span>
              {idea.hook}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Niche: {idea.niche}</span>
              <button className="text-sm font-bold flex items-center gap-2 text-slate-300 hover:text-white transition">
                Create Outline <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        ))}

        {!loading && ideas.length === 0 && (
          <div className="col-span-full py-20 text-center glass rounded-2xl border-dashed border-2 border-slate-700">
            <i className="fa-solid fa-lightbulb text-5xl text-slate-700 mb-4"></i>
            <h3 className="text-xl font-bold text-slate-500">Enter your niche to generate ideas</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentPlanner;
