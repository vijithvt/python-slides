import React, { useState } from 'react';
import Episode1 from './Episode1';
import Episode2 from './Episode2';
import Episode3 from './Episode3';
import Episode4 from './Episode4';
import Episode5 from './Episode5';
import Episode6 from './Episode6';
import Episode7 from './Episode7';
import Episode8 from './Episode8';
import { Terminal, Code, Home, Database, MousePointer2, GitMerge, RefreshCw, List, Zap } from 'lucide-react';

function App() {
  const [currentEpisode, setCurrentEpisode] = useState(1);
  const [showMenu, setShowMenu] = useState(false);

  const episodes = [
    { id: 1, title: 'Introduction', component: <Episode1 />, icon: <Code /> },
    { id: 2, title: 'Variables', component: <Episode2 />, icon: <Terminal /> },
    { id: 3, title: 'Data Types', component: <Episode3 />, icon: <Database /> },
    { id: 4, title: 'User Input', component: <Episode4 />, icon: <MousePointer2 /> },
    { id: 5, title: 'Conditionals', component: <Episode5 />, icon: <GitMerge /> },
    { id: 6, title: 'Loops', component: <Episode6 />, icon: <RefreshCw /> },
    { id: 7, title: 'Lists', component: <Episode7 />, icon: <List /> },
    { id: 8, title: 'List Methods', component: <Episode8 />, icon: <Zap /> },
  ];

  const activeEpisode = episodes.find(e => e.id === currentEpisode);

  return (
    <div className="min-h-screen flex flex-col bg-dark-navy font-sans select-none overflow-hidden relative">
      {/* Background Subtle Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(55,118,171,0.05),transparent)] pointer-events-none" />

      {/* 1. CENTER WATERMARK */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <h2 className="text-white opacity-[0.05] font-bold text-[15vw] select-none whitespace-nowrap tracking-tighter uppercase">
          VIJITH V T
        </h2>
      </div>

      {/* 2. TOP HEADER (Series Identity) */}
      <div className="absolute top-10 left-10 z-[110] flex items-center space-x-6">
        <div className="flex flex-col">
          <p className="text-[#cbd5e1] opacity-75 text-[14px] font-medium tracking-[0.5px]">
            Python Programming Series | Vijith V T
          </p>
        </div>
      </div>

      {/* Episode Selector (Repositioned/Refined) */}
      <div className="absolute top-[80px] left-10 z-[120]">
        <div
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => setShowMenu(!showMenu)}
        >
          <div className="bg-python-blue/20 p-2 rounded-lg border border-python-blue/30 group-hover:bg-python-blue/40 transition-all">
            {activeEpisode?.icon || <Code className="text-python-blue w-5 h-5" />}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-python-yellow font-mono uppercase tracking-widest leading-none mb-1">
              Episode {currentEpisode}
            </span>
            <span className="text-white font-bold text-sm leading-none opacity-80 group-hover:opacity-100 transition-opacity">
              {activeEpisode?.title}
            </span>
          </div>
        </div>

        {/* Mini Dropdown Menu */}
        {showMenu && (
          <div className="absolute top-full mt-4 left-0 w-64 glass-card p-4 border-python-blue/30 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200 shadow-2xl">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-4">Select Episode</p>
            <div className="space-y-2">
              {episodes.map(ep => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setCurrentEpisode(ep.id);
                    setShowMenu(false);
                  }}
                  className={`w-full flex items-center space-x-4 p-3 rounded-xl transition-all ${currentEpisode === ep.id
                    ? 'bg-python-blue text-white shadow-lg'
                    : 'hover:bg-white/5 text-gray-400'
                    }`}
                >
                  <div className={currentEpisode === ep.id ? 'text-white' : 'text-python-blue'}>
                    {ep.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-mono opacity-60">Episode {ep.id}</p>
                    <p className="font-bold">{ep.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. CENTER-BOTTOM FOOTER */}
      <footer className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[110] pointer-events-none">
        <p className="text-[#94a3b8] opacity-60 text-[12px] font-medium tracking-wide whitespace-nowrap">
          © 2026 Vijith V T
        </p>
      </footer>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {activeEpisode?.component}
      </main>
    </div>
  );
}

export default App;
