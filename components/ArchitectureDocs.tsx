
import React from 'react';

const ArchitectureDocs: React.FC = () => {
  return (
    <div className="p-6 md:p-8 space-y-12 max-w-4xl mx-auto pb-20">
      <section className="space-y-4">
        <h1 className="text-4xl font-extrabold text-white">System Architecture & Specs</h1>
        <p className="text-slate-400 text-lg">Detailed technical blueprint for TubeMax AI application.</p>
      </section>

      <section className="glass p-8 rounded-3xl space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-layer-group text-blue-500"></i>
          1. High-Level Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-200 underline decoration-blue-500">Frontend (Client)</h3>
            <ul className="list-disc list-inside text-slate-400 space-y-2 text-sm">
              <li>React 18 + TypeScript</li>
              <li>Tailwind CSS for responsive UI</li>
              <li>Recharts for analytics visualization</li>
              <li>HashRouter for SP navigation</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-200 underline decoration-red-500">Backend (Mocked for Demo)</h3>
            <ul className="list-disc list-inside text-slate-400 space-y-2 text-sm">
              <li>Node.js / Express Runtime</li>
              <li>Gemini API (Google GenAI) integration</li>
              <li>YouTube Data API V3 (Read-only)</li>
              <li>PostgreSQL for user/video relational data</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="glass p-8 rounded-3xl space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-database text-emerald-500"></i>
          2. Database Schema (PostgreSQL)
        </h2>
        <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-blue-300 overflow-x-auto">
          <pre>{`
Table Users {
  id: uuid pk
  email: varchar unique
  youtube_channel_id: varchar
  subscription_tier: enum (Free, Pro, Elite)
  created_at: timestamp
}

Table Videos {
  id: uuid pk
  user_id: uuid fk
  yt_video_id: varchar
  title: varchar
  seo_score: int
  retention_score: int
  analysis_payload: jsonb
  created_at: timestamp
}

Table AnalysisHistory {
  id: uuid pk
  video_id: uuid fk
  metric_type: varchar (CTR, WatchTime, SEO)
  previous_val: float
  new_val: float
  snapshot_at: timestamp
}
          `}</pre>
        </div>
      </section>

      <section className="glass p-8 rounded-3xl space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-code text-amber-500"></i>
          3. API Endpoints
        </h2>
        <div className="space-y-4 text-sm">
          <div className="p-4 bg-slate-900 rounded-lg">
            <span className="bg-blue-500 text-white px-2 py-1 rounded text-[10px] font-bold mr-3 uppercase">GET</span>
            <code className="text-slate-300">/api/v1/analytics/channel/:id</code>
            <p className="mt-2 text-slate-500 text-xs">Fetches aggregated organic performance from YouTube API.</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg">
            <span className="bg-emerald-500 text-white px-2 py-1 rounded text-[10px] font-bold mr-3 uppercase">POST</span>
            <code className="text-slate-300">/api/v1/analyze/video</code>
            <p className="mt-2 text-slate-500 text-xs">Triggers Gemini AI analysis workflow with metadata payload.</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg">
            <span className="bg-amber-500 text-white px-2 py-1 rounded text-[10px] font-bold mr-3 uppercase">POST</span>
            <code className="text-slate-300">/api/v1/planner/ideas</code>
            <p className="mt-2 text-slate-500 text-xs">Generates niche-specific content ideas based on trends.</p>
          </div>
        </div>
      </section>

      <section className="glass p-8 rounded-3xl space-y-6 border-l-4 border-red-500">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-shield-halved text-red-500"></i>
          4. Security & Compliance
        </h2>
        <div className="text-slate-400 space-y-4 text-sm leading-relaxed">
          <p><strong className="text-white">YouTube ToS:</strong> No automated engagement (no fake views, bots, or scriptable interactions). The app only provides recommendations for human creators.</p>
          <p><strong className="text-white">Data Privacy:</strong> OAuth2 for channel access. Read-only permissions ensure account security. No scraping is used; only official APIs.</p>
          <p><strong className="text-white">Ethical AI:</strong> Recommendations are strictly focused on quality and relevance to improve real user experience (which Google's algorithm favors).</p>
        </div>
      </section>
    </div>
  );
};

export default ArchitectureDocs;
