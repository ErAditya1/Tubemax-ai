
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VideoAnalyzer from './components/VideoAnalyzer';
import ContentPlanner from './components/ContentPlanner';
import ArchitectureDocs from './components/ArchitectureDocs';
import ThumbnailLab from './components/ThumbnailLab';
import SeoStudio from './components/SeoStudio';
import { AppSection } from './types';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.DASHBOARD);

  // Simple hash-based routing emulation for this environment
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppSection;
      if (Object.values(AppSection).includes(hash)) {
        setCurrentSection(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSectionChange = (section: AppSection) => {
    setCurrentSection(section);
    window.location.hash = section;
  };

  const renderContent = () => {
    switch (currentSection) {
      case AppSection.DASHBOARD:
        return <Dashboard />;
      case AppSection.ANALYZER:
        return <VideoAnalyzer />;
      case AppSection.PLANNER:
        return <ContentPlanner />;
      case AppSection.DOCS:
        return <ArchitectureDocs />;
      case AppSection.THUMBNAIL_LAB:
        return <ThumbnailLab />;
      case AppSection.SEO_STUDIO:
        return <SeoStudio />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 overflow-x-hidden">
      <Sidebar 
        currentSection={currentSection} 
        setSection={handleSectionChange} 
      />
      
      <main className="flex-1 ml-20 md:ml-64 min-h-screen relative">
        <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
               <i className="fa-solid fa-play-circle text-2xl yt-red"></i>
            </div>
            <h2 className="text-sm font-semibold text-slate-400 hidden md:block">
              {currentSection.toUpperCase()}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-white transition">
              <i className="fa-solid fa-bell"></i>
            </button>
            <div className="h-8 w-px bg-slate-800"></div>
            <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg hover:border-slate-500 transition">
              <i className="fa-solid fa-gem text-amber-400"></i>
              <span className="text-xs font-bold">Upgrade to Elite</span>
            </button>
          </div>
        </header>

        <div className="pb-20">
          {renderContent()}
        </div>

        {/* Floating AI Assistant Trigger */}
        <button className="fixed bottom-6 right-6 w-14 h-14 bg-red-600 rounded-full shadow-2xl shadow-red-600/40 flex items-center justify-center text-white text-2xl hover:scale-110 active:scale-95 transition-all z-50">
          <i className="fa-solid fa-comment-dots"></i>
        </button>
      </main>
    </div>
  );
};

export default App;
