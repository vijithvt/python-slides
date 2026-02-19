import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Terminal, Laptop, Cpu, Rocket, Code, GraduationCap } from 'lucide-react';

// --- Slides Components ---

const Slide1 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <div className="grid grid-cols-2 gap-12 items-center w-full">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Introduction</span>
        <h1 className="text-6xl font-black mb-6 leading-tight">
          What is <span className="text-python-blue">Programming?</span>
        </h1>
        <p className="text-2xl text-gray-300 mb-2">Teaching Computers to Think</p>
        <p className="text-xl text-python-yellow/80 font-medium">മലയാളം സീരീസ്</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex justify-center"
      >
        <svg viewBox="0 0 400 400" className="w-full max-w-md">
          {/* Simple Human Instruction to Robot SVG */}
          <rect x="50" y="150" width="80" height="120" rx="10" fill="#3776AB" />
          <circle cx="90" cy="120" r="30" fill="#3776AB" />
          <path d="M130 180 L180 180" stroke="#FFD43B" strokeWidth="4" strokeDasharray="8 4" />
          <rect x="220" y="140" width="100" height="150" rx="20" fill="#FFD43B" />
          <circle cx="270" cy="110" r="25" fill="#FFD43B" />
          <rect x="245" y="160" width="10" height="10" fill="#0b1e2d" />
          <rect x="285" y="160" width="10" height="10" fill="#0b1e2d" />
        </svg>
      </motion.div>
    </div>
  </div>
);

const Slide2 = () => {
  const steps = [
    "Boil water in a pan",
    "Add tea powder and ginger",
    "Pour milk and add sugar",
    "Strain and serve hot ☕"
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-center text-python-yellow">Real Life Example: Making Tea</h2>
      <div className="w-full max-w-2xl space-y-6">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.5, duration: 0.5 }}
            className="glass-card flex items-center space-x-6"
          >
            <div className="bg-python-blue w-10 h-10 rounded-full flex items-center justify-center font-bold">
              {idx + 1}
            </div>
            <p className="text-2xl">{step}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide3 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="mb-8"
    >
      <div className="bg-white p-6 rounded-3xl shadow-2xl">
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" alt="Python" className="w-32 h-32" />
      </div>
    </motion.div>
    <h2 className="text-5xl font-bold mb-8 text-python-blue">What is Python?</h2>
    <div className="max-w-3xl text-center space-y-6">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-3xl leading-relaxed"
      >
        Python is a <span className="text-python-yellow">programming language</span> used to tell computers what to do.
      </motion.p>
      <motion.ul className="text-left inline-block space-y-4 text-xl text-gray-400">
        {["• Simple and easy to learn", "• Open source and free", "• Most popular language in the world"].map((bullet, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + i * 0.3 }}
          >
            {bullet}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  </div>
);

const Slide4 = () => {
  const cards = [
    { icon: <Laptop className="w-12 h-12" />, title: "Web Development" },
    { icon: <Cpu className="w-12 h-12" />, title: "AI & Machine Learning" },
    { icon: <Terminal className="w-12 h-12" />, title: "Automation" },
    { icon: <Rocket className="w-12 h-12" />, title: "Game Development" },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-16 text-python-yellow">Where Python is Used</h2>
      <div className="grid grid-cols-4 gap-8 w-full">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="glass-card flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default"
          >
            <div className="text-python-blue mb-6">{card.icon}</div>
            <h3 className="text-xl font-semibold leading-snug">{card.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide5 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <h2 className="text-4xl font-bold mb-12">Why Python?</h2>
    <div className="grid grid-cols-2 gap-12 w-full">
      <div className="space-y-4">
        <h3 className="text-xl font-mono text-gray-500 uppercase tracking-widest text-center">C++ Syntax</h3>
        <div className="code-block h-64 flex items-center">
          <pre className="text-pink-400">
            {`#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World";\n  return 0;\n}`}
          </pre>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-mono text-python-blue uppercase tracking-widest text-center">Python Syntax</h3>
        <div className="code-block h-64 border-python-blue/50 flex items-center justify-center">
          <pre className="text-python-yellow text-4xl font-bold">
            {`print("Hello World")`}
          </pre>
        </div>
      </motion.div>
    </div>
  </div>
);

const Slide6 = () => {
  const [text, setText] = useState("");
  const fullText = 'print("Hello World")';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-python-yellow">Your First Python Program</h2>
      <div className="w-full max-w-3xl">
        <div className="code-block mb-8 text-3xl p-10 min-h-[120px] flex items-center">
          <span className="text-white">{text}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-1 h-10 bg-python-blue ml-1"
          />
        </div>
        <AnimatePresence>
          {text === fullText && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-900/20 border border-green-500/30 rounded-xl p-6"
            >
              <p className="text-gray-400 font-mono text-sm mb-2 uppercase tracking-widest">Output:</p>
              <p className="text-white text-2xl font-mono">Hello World</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide7 = () => {
  const roadmap = [
    { title: "Variables", icon: <Code /> },
    { title: "Loops", icon: <Terminal /> },
    { title: "Functions", icon: <Cpu /> },
    { title: "OOP", icon: <GraduationCap /> },
    { title: "Projects", icon: <Rocket /> },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-16 text-python-yellow text-center">What You Will Learn in This Series</h2>
      <div className="relative w-full max-w-4xl">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2" />
        <div className="flex justify-between relative z-10">
          {roadmap.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.3, type: "spring" }}
                className="w-16 h-16 bg-python-blue rounded-full mb-4 flex items-center justify-center text-white"
              >
                {item.icon}
              </motion.div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.3 + 0.3 }}
                className="text-lg font-semibold"
              >
                {item.title}
              </motion.span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- App Container ---

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 7;

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slides = [
    <Slide1 />,
    <Slide2 />,
    <Slide3 />,
    <Slide4 />,
    <Slide5 />,
    <Slide6 />,
    <Slide7 />,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-dark-navy font-sans select-none overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(55,118,171,0.05),transparent)] pointer-events-none" />

      {/* Header / Brand */}
      <header className="absolute top-10 left-10 z-50 flex items-center space-x-4">
        <div className="bg-python-blue p-2 rounded-lg">
          <Code className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white leading-none">പൈത്തൺ പ്രോഗ്രാമിംഗ്</h1>
          <p className="text-xs text-python-yellow font-mono uppercase tracking-tighter">Malayalam Series</p>
        </div>
      </header>

      {/* Main Slide Area */}
      <main className="flex-1 flex items-center justify-center relative">
        <div className="slide-container bg-dark-navy/50 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="h-full w-full"
            >
              {slides[currentSlide]}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Controls */}
      <footer className="absolute bottom-10 left-0 w-full flex justify-between px-10 items-center z-50">
        <div className="text-gray-500 font-mono text-sm">
          Slide {currentSlide + 1} / {totalSlides}
        </div>
        <div className="flex space-x-4">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-3 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-20 transition-all border border-white/10"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="p-3 rounded-full bg-python-blue/20 hover:bg-python-blue/40 transition-all border border-python-blue/50"
          >
            <ChevronRight className="text-python-blue" />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
