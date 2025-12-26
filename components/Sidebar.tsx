
import React from 'react';
import { AppSection } from '../types';

interface SidebarProps {
  currentSection: AppSection;
  setSection: (section: AppSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSection, setSection }) => {
  const menuItems = [
    { id: AppSection.DASHBOARD, icon: 'fa-chart-line', label: 'Dashboard' },
    { id: AppSection.ANALYZER, icon: 'fa-magnifying-glass-chart', label: 'Video Analyzer' },
    { id: AppSection.SEO_STUDIO, icon: 'fa-search', label: 'SEO Studio' },
    { id: AppSection.THUMBNAIL_LAB, icon: 'fa-image', label: 'Thumbnail Lab' },
    { id: AppSection.PLANNER, icon: 'fa-calendar-days', label: 'Content Planner' },
    { id: AppSection.DOCS, icon: 'fa-book', label: 'System Docs' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-20 md:w-64 bg-slate-900 border-r border-slate-800 z-50 transition-all duration-300">
      <div className="flex items-center justify-center h-20 border-b border-slate-800">
        <i className="fa-solid fa-play-circle text-4xl yt-red mr-0 md:mr-3"></i>
        <span className="hidden md:block text-xl font-bold tracking-tight">TubeMax<span className="text-red-500">AI</span></span>
      </div>
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setSection(item.id)}
            className={`w-full flex items-center p-3 rounded-xl transition-all ${
              currentSection === item.id 
                ? 'bg-red-600/10 text-red-500 border border-red-600/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-6 text-xl`}></i>
            <span className="hidden md:block ml-3 font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="absolute bottom-4 left-0 w-full p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3 text-slate-400 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <img src="https://picsum.photos/40/40" className="w-10 h-10 rounded-full border border-slate-700" alt="Avatar" />
          <div className="hidden md:block overflow-hidden">
            <p className="text-sm font-semibold truncate">Pro Creator</p>
            <p className="text-xs truncate">Gold Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
