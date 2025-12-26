
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { analyzeChannel } from '../services/gemini';
import { ChannelInfo, ChannelMetrics } from '../types';

const defaultChartData = [
  { name: 'Mon', views: 4000, watchTime: 2400 },
  { name: 'Tue', views: 3000, watchTime: 1398 },
  { name: 'Wed', views: 2000, watchTime: 9800 },
  { name: 'Thu', views: 2780, watchTime: 3908 },
  { name: 'Fri', views: 1890, watchTime: 4800 },
  { name: 'Sat', views: 2390, watchTime: 3800 },
  { name: 'Sun', views: 3490, watchTime: 4300 },
];

const Dashboard: React.FC = () => {
  const [handle, setHandle] = useState('https://youtube.com/@ashishkumarvermabbk');
  const [loading, setLoading] = useState(false);
  const [channelInfo, setChannelInfo] = useState<ChannelInfo | null>(null);
  const [metrics, setMetrics] = useState<ChannelMetrics | null>(null);

  const fetchChannelData = async (targetHandle: string) => {
    setLoading(true);
    try {
      const data = await analyzeChannel(targetHandle);
      setChannelInfo(data.info);
      setMetrics(data.metrics);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannelData(handle);
  }, []);

  const handleUpdate = () => {
    fetchChannelData(handle);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
             <i className="fa-solid fa-chart-simple text-red-500"></i>
             Channel <span className="text-slate-500 font-medium">Dashboard</span>
          </h1>
          <p className="text-slate-400">Auditing: <span className="text-red-400 font-mono font-bold">{channelInfo?.handle || handle}</span></p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-80">
            <i className="fa-solid fa-link absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
            <input 
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="Enter Channel URL or @handle"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-3 focus:border-red-500 outline-none transition text-sm font-medium"
            />
          </div>
          <button 
            onClick={handleUpdate}
            disabled={loading}
            className="px-6 py-3 bg-yt-red rounded-xl font-bold hover:bg-red-700 transition flex items-center justify-center gap-2 shadow-lg shadow-red-900/20 active:scale-95 disabled:opacity-50"
          >
            {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-arrows-rotate"></i>}
            {loading ? 'Analyzing...' : 'Audit Channel'}
          </button>
        </div>
      </header>

      {channelInfo && (
        <div className="glass p-6 rounded-3xl border-slate-800/50 animate-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-3xl font-bold text-red-500 shrink-0 shadow-2xl">
              {channelInfo.title.charAt(0)}
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-black">{channelInfo.title}</h2>
                <span className="px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-500/20">
                  {channelInfo.niche}
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                {channelInfo.description}
              </p>
              <div className="flex gap-6 pt-2">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Subscribers</p>
                  <p className="text-lg font-black text-slate-200">{channelInfo.subscriberCount}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Videos</p>
                  <p className="text-lg font-black text-slate-200">{channelInfo.videoCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Impressions', value: metrics?.impressions || '1.2M', growth: '+12%', color: 'text-blue-500', icon: 'fa-eye' },
          { label: 'Click-Through Rate', value: metrics?.ctr || '8.4%', growth: '+2.1%', color: 'text-emerald-500', icon: 'fa-mouse-pointer' },
          { label: 'Avg. Watch Duration', value: metrics?.avgWatchTime || '4:12', growth: '+15%', color: 'text-amber-500', icon: 'fa-clock' },
          { label: 'Subscribers', value: metrics?.subscribers || '42,910', growth: '+850', color: 'text-purple-500', icon: 'fa-users' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl border-slate-800/50 group hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-slate-800 ${stat.color} group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              <span className="text-emerald-500 text-sm font-medium">{stat.growth}</span>
            </div>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl border-slate-800/50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <i className="fa-solid fa-wave-square text-red-500"></i>
              Organic Reach vs. Impressions
            </h3>
            <span className="text-xs text-slate-500 font-medium">Updated just now</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics?.chartData || defaultChartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} tick={{fontSize: 12}} dy={10} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} tick={{fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', padding: '12px' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="views" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border-slate-800/50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <i className="fa-solid fa-chart-bar text-blue-500"></i>
              Watch Time Trends
            </h3>
            <span className="text-xs text-slate-500 font-medium">Niche Benchmark: High</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics?.chartData || defaultChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} tick={{fontSize: 12}} dy={10} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} tick={{fontSize: 12}} dx={-10} />
                <Tooltip 
                   cursor={{fill: '#1e293b', opacity: 0.4}}
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', padding: '12px' }}
                />
                <Bar dataKey="watchTime" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Action CTA */}
      <div className="glass p-8 rounded-3xl border-slate-800/50 bg-gradient-to-br from-red-500/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
           <h3 className="text-xl font-bold">Improve Your {channelInfo?.niche || 'Content'} Performance</h3>
           <p className="text-slate-400 text-sm">Our AI detected potential for a 22% increase in CTR on your latest concepts.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <button className="flex-1 md:flex-none px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition active:scale-95">Run Deep Audit</button>
           <button className="flex-1 md:flex-none px-6 py-3 bg-slate-900 border border-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-800 transition active:scale-95">Compare Niche</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
