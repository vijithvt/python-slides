import React, { useState } from 'react';
import Episode1 from './Episode1';
import Episode2 from './Episode2';
import Episode3 from './Episode3';
import Episode4 from './Episode4';
import { Terminal, Code, Home, Database, Input } from 'lucide-react';

function App() {
  const [currentEpisode, setCurrentEpisode] = useState(1);
  const [showMenu, setShowMenu] = useState(false);

  const episodes = [
    { id: 1, title: 'Introduction', component: <Episode1 />, icon: <Code /> },
    { id: 2, title: 'Variables', component: <Episode2 />, icon: <Terminal /> },
    { id: 3, title: 'Data Types', component: <Episode3 />, icon: <Database /> },
    { id: 4, title: 'User Input', component: <Episode4 />, icon: <Input /> },
  ];

  const activeEpisode = episodes.find(e => e.id === currentEpisode);

  return (
    <div className="min-h-screen flex flex-col bg-dark-navy font-sans select-none overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(55,118,171,0.05),transparent)] pointer-events-none" />

      {/* Header / Brand with Episode Selector */}
      <header className="absolute top-10 left-10 z-[100] flex items-center space-x-6">
        <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setShowMenu(!showMenu)}>
          <div className="bg-python-blue p-2 rounded-lg">
            {activeEpisode?.icon || <Code className="text-white w-6 h-6" />}
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">പൈത്തൺ പ്രോഗ്രാമിംഗ്</h1>
            <p className="text-xs text-python-yellow font-mono uppercase tracking-tighter">
              Episode {currentEpisode} • {activeEpisode?.title}
            </p>
          </div>
        </div>

        {/* Mini Dropdown Menu */}
        {showMenu && (
          <div className="absolute top-full mt-4 left-0 w-64 glass-card p-4 border-python-blue/30 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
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
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative">
        {activeEpisode?.component}
      </main>
    </div>
  );
}

export default App;
