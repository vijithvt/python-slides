import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Terminal, Laptop, Cpu, Rocket,
  Code, GraduationCap, Coffee, Info, History, Globe,
  Zap, Download, CheckCircle2, Box, Layers, Play
} from 'lucide-react';

// --- Episode 1 Slides Components ---

const Slide1 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <div className="grid grid-cols-2 gap-12 items-center w-full">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 1</span>
        <h1 className="text-6xl font-black mb-6 leading-tight">
          What is <span className="text-python-blue text-glow">Programming?</span>
        </h1>
        <p className="text-3xl text-gray-300 mb-2">Teaching Computers to Think</p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xl text-python-yellow/80 font-medium"
        >
          മലയാളം സീരീസ് ലേക്ക് സ്വാഗതം
        </motion.p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="flex justify-center"
      >
        <svg viewBox="0 0 400 400" className="w-full max-w-md drop-shadow-2xl">
          <motion.rect
            initial={{ y: 20 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            x="50" y="150" width="80" height="120" rx="15" fill="#3776AB"
          />
          <motion.circle
            initial={{ y: 20 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            cx="90" cy="120" r="35" fill="#3776AB"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            d="M140 180 Q180 180 210 180" stroke="#FFD43B" strokeWidth="4" strokeDasharray="8 4" fill="none"
          />
          <motion.rect
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            x="220" y="140" width="110" height="160" rx="25" fill="#FFD43B"
          />
          <circle cx="275" cy="105" r="30" fill="#FFD43B" />
          <rect x="250" y="155" width="12" height="12" rx="2" fill="#0b1e2d" />
          <rect x="290" y="155" width="12" height="12" rx="2" fill="#0b1e2d" />
        </svg>
      </motion.div>
    </div>
  </div>
);

const Slide2 = () => {
  const steps = [
    "Boil water in a pan",
    "Add tea powder",
    "Add sugar",
    "Add milk"
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-center text-python-yellow flex items-center">
        <Coffee className="mr-4" /> Real Life Example: Making Tea
      </h2>
      <div className="w-full max-w-2xl space-y-6">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.6, duration: 0.5 }}
            className="glass-card flex items-center space-x-6 hover:bg-white/10 transition-colors"
          >
            <div className="bg-python-blue w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg">
              {idx + 1}
            </div>
            <p className="text-2xl font-medium">{step}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide3 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <div className="grid grid-cols-2 gap-16 items-center w-full max-w-5xl">
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10 }}
        className="flex justify-center"
      >
        <div className="bg-white/95 p-10 rounded-[3rem] shadow-2xl relative group">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" alt="Python" className="w-48 h-48 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute -bottom-4 -right-4 bg-python-blue text-white p-4 rounded-2xl shadow-xl font-black text-xl">v3.12+</div>
        </div>
      </motion.div>
      <div className="space-y-8">
        <h2 className="text-6xl font-black text-python-blue text-glow">What is Python?</h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-3xl leading-relaxed text-gray-300"
        >
          Python is a <span className="text-python-yellow font-bold">high-level</span> programming language used to tell computers what to do.
        </motion.p>
        <div className="grid grid-cols-2 gap-4">
          {["Simple", "Powerful", "Beginner Friendly", "Used Worldwide"].map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.2 }}
              className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center space-x-3"
            >
              <div className="w-2 h-2 rounded-full bg-python-yellow" />
              <span className="text-xl font-medium">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Slide4 = () => {
  const facts = [
    { label: "Creator", value: "Guido van Rossum", icon: <Info /> },
    { label: "First Released", value: "1991", icon: <History /> },
    { label: "Named After", value: '"Monty Python"', icon: <Zap /> },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-16 text-python-yellow self-start ml-20 underline decoration-python-blue underline-offset-8">History of Python</h2>
      <div className="relative w-full max-w-4xl py-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-python-blue/20 rounded-full" />
        <div className="space-y-12">
          {facts.map((fact, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.5, duration: 0.8 }}
              className={`flex items-center w-full ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <div className={`w-1/2 px-10 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <h3 className="text-python-yellow text-sm font-black uppercase tracking-widest mb-1">{fact.label}</h3>
                <p className="text-3xl font-bold">{fact.value}</p>
              </div>
              <div className="relative z-10 w-12 h-12 bg-dark-navy border-4 border-python-blue rounded-full flex items-center justify-center text-python-blue shadow-[0_0_20px_rgba(55,118,171,0.3)]">
                {fact.icon}
              </div>
              <div className="w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Slide5 = () => {
  const cards = [
    { icon: <Globe className="w-10 h-10" />, title: "Web Development", desc: "Django, Flask" },
    { icon: <Cpu className="w-10 h-10" />, title: "AI & ML", desc: "TensorFlow, PyTorch" },
    { icon: <Zap className="w-10 h-10" />, title: "Automation", desc: "Scripts, Selenium" },
    { icon: <Layers className="w-10 h-10" />, title: "Data Science", desc: "Pandas, NumPy" },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-16 text-python-yellow">Where Python is Used</h2>
      <div className="grid grid-cols-4 gap-8 w-full max-w-6xl">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="glass-card flex flex-col items-center text-center group hover:border-python-blue/50 transition-all cursor-default"
          >
            <div className="text-python-blue mb-6 p-4 bg-python-blue/5 rounded-2xl group-hover:scale-110 transition-transform">{card.icon}</div>
            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
            <p className="text-gray-500 font-mono text-sm">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide6 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <h2 className="text-4xl font-bold mb-12 text-python-yellow">Why Python is Beginner Friendly</h2>
    <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
      <div className="space-y-4">
        <h3 className="text-xl font-mono text-gray-500 uppercase tracking-widest text-center">C Language</h3>
        <div className="code-block h-64 flex items-center justify-center border-red-500/10">
          <pre className="text-red-400 text-2xl">
            {`#include <stdio.h>\n\nint main() {\n    printf("Hello World");\n    return 0;\n}`}
          </pre>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-mono text-python-blue uppercase tracking-widest text-center">Python</h3>
        <div className="code-block h-64 border-python-blue/40 bg-python-blue/5 flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 bg-python-blue/20 rounded-bl-xl text-[10px] font-black text-python-blue uppercase tracking-widest">Recommended</div>
          <pre className="text-python-yellow text-4xl font-black text-glow-yellow">
            {`print("Hello World")`}
          </pre>
        </div>
      </motion.div>
    </div>
    <p className="mt-12 text-2xl text-gray-400 font-medium italic">"Python syntax is almost like plain English."</p>
  </div>
);

const Slide7 = () => {
  const steps = [
    "Go to python.org",
    "Download latest version",
    'Tick "Add Python to PATH"',
    "Click Install Now"
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-python-yellow flex items-center">
        <Download className="mr-4" /> How to Install Python
      </h2>
      <div className="grid grid-cols-2 gap-16 w-full max-w-5xl items-center">
        <div className="space-y-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.4 }}
              className="flex items-center space-x-6"
            >
              <div className="w-10 h-10 rounded-full bg-python-blue flex items-center justify-center font-bold flex-shrink-0">{idx + 1}</div>
              <p className="text-2xl font-medium">{step}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2 }}
          className="glass-card border-python-yellow/20 bg-python-yellow/5 p-10 text-center"
        >
          <CheckCircle2 className="w-20 h-20 text-python-yellow mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-white mb-2">CRITICAL STEP!</h3>
          <p className="text-xl text-gray-400">Always tick <span className="text-python-yellow font-bold underline underline-offset-4">Add Python to PATH</span> during installation.</p>
        </motion.div>
      </div>
    </div>
  );
};

const Slide8 = () => {
  const [text, setText] = useState("");
  const fullText = "python --version";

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
      <h2 className="text-4xl font-bold mb-12 text-python-yellow">Checking Python Installation</h2>
      <div className="w-full max-w-3xl">
        <div className="code-block mb-8 text-4xl p-12 min-h-[140px] flex items-center bg-black/80">
          <span className="text-python-blue font-bold mr-4">$</span>
          <span className="text-white">{text}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-1 h-12 bg-python-blue ml-1"
          />
        </div>
        <AnimatePresence>
          {text === fullText && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8"
            >
              <p className="text-gray-500 font-mono text-sm mb-2 uppercase tracking-widest">Expected Output:</p>
              <p className="text-green-400 text-3xl font-mono font-bold tracking-tight">Python 3.12.x</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide9 = () => {
  const ides = [
    { name: "VS Code", tag: "Professional", desc: "Most popular choice" },
    { name: "PyCharm", tag: "Powerful", desc: "Full features IDE" },
    { name: "Jupyter", tag: "Interactive", desc: "Great for Data Science" },
    { name: "IDLE", tag: "Simple", desc: "Built-in with Python" },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-16 text-python-yellow">Choosing an IDE</h2>
      <div className="grid grid-cols-4 gap-6 w-full max-w-6xl">
        {ides.map((ide, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="glass-card hover:translate-y-[-10px] transition-all p-8 flex flex-col h-full border-white/5 bg-white/5"
          >
            <span className="text-python-blue text-xs font-black uppercase tracking-widest mb-4 bg-python-blue/10 w-fit px-3 py-1 rounded-full">{ide.tag}</span>
            <h3 className="text-2xl font-black mb-4">{ide.name}</h3>
            <p className="text-gray-400 text-lg leading-snug">{ide.desc}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-16 text-xl text-gray-500">We will be using <span className="text-python-yellow font-bold">VS Code</span> in this series.</p>
    </div>
  );
};

const Slide10 = () => {
  const steps = [
    "Install Visual Studio Code",
    'Search & Install "Python" Extension',
    "Select Python Interpreter (v3.12+)"
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-python-yellow flex items-center">
        <Terminal className="mr-4 text-python-blue" /> VS Code Setup
      </h2>
      <div className="w-full max-w-3xl space-y-8">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.5 }}
            className="glass-card p-6 border-white/10 flex items-center group hover:bg-white/10"
          >
            <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center mr-8 text-green-500 flex-shrink-0 group-hover:bg-green-500 group-hover:text-dark-navy transition-all">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-200">{step}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide11 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <h2 className="text-4xl font-bold mb-12 text-python-yellow">Jupyter Notebook</h2>
    <div className="grid grid-cols-2 gap-12 w-full max-w-5xl items-center">
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-6 bg-python-blue/5 border border-python-blue/20 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-python-blue mb-2">Great for Data Science</h3>
          <p className="text-lg text-gray-400 leading-relaxed">Execute code in small pieces (cells) and see results instantly.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 bg-python-yellow/5 border border-python-yellow/20 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-python-yellow mb-2">Interactive Learning</h3>
          <p className="text-lg text-gray-400">Combines documentation (Markdown) and live code in one file.</p>
        </motion.div>
      </div>
      <div className="bg-black/60 rounded-[2rem] border-2 border-white/5 p-8 shadow-2xl relative overflow-hidden h-[400px]">
        <div className="space-y-4">
          <div className="text-[10px] text-gray-600 font-mono flex justify-between border-b border-white/5 pb-2">
            <span>main.ipynb</span>
            <span>[Cell 1]</span>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border-l-4 border-python-blue font-mono text-sm">
            print("Testing Cell 1")
          </div>
          <div className="text-green-400/60 font-mono text-xs pl-4 pb-4">
            &gt; Testing Cell 1
          </div>
          <div className="text-[10px] text-gray-600 font-mono border-b border-white/5 pb-2">
            <span>[Cell 2]</span>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
            className="bg-white/5 p-4 rounded-xl border-l-4 border-python-yellow font-mono text-sm"
          >
            x = 10 + 20
          </motion.div>
        </div>
      </div>
    </div>
  </div>
);

const Slide12 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <h2 className="text-4xl font-bold mb-12 text-python-yellow">Virtual Environment (venv)</h2>
    <div className="grid grid-cols-2 gap-16 w-full max-w-5xl items-center">
      <div className="space-y-8">
        <div className="glass-card border-python-blue/30 bg-python-blue/5">
          <p className="text-2xl text-gray-200 leading-relaxed">
            It creates a <span className="text-python-blue font-black underline underline-offset-4 Decoration-2">Private Folder</span> for your project dependencies, so they don't mix up with other projects.
          </p>
        </div>
        <p className="text-xl text-gray-500 italic">"Isolate your projects like separate rooms in a house."</p>
      </div>
      <div className="relative h-80 flex items-center justify-center">
        <div className="w-40 h-40 bg-white/5 border-2 border-white/20 rounded-[2rem] flex items-center justify-center text-xs text-gray-500 font-black flex-col">
          <Box className="mb-2 opacity-20" />
          SYSTEM PYTHON
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-0 left-0 w-32 h-32 bg-python-blue/10 border-2 border-python-blue/50 rounded-3xl flex items-center justify-center text-[10px] font-black text-python-blue flex-col shadow-xl"
        >
          <Layers className="mb-2 w-5 h-5" />
          PROJECT A (venv)
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute top-0 right-0 w-32 h-32 bg-python-yellow/10 border-2 border-python-yellow/50 rounded-3xl flex items-center justify-center text-[10px] font-black text-python-yellow flex-col shadow-xl"
        >
          <Layers className="mb-2 w-5 h-5" />
          PROJECT B (venv)
        </motion.div>
      </div>
    </div>
  </div>
);

const Slide13 = () => (
  <div className="flex flex-col items-center justify-center h-full px-20">
    <h2 className="text-4xl font-bold mb-10 text-python-yellow self-start ml-20 flex items-center">
      <Code className="mr-4 text-python-blue" /> venv Commands
    </h2>
    <div className="grid grid-cols-2 gap-12 w-full max-w-6xl">
      <div className="glass-card border-python-blue/30 overflow-hidden group hover:bg-white/5 transition-all">
        <h3 className="bg-python-blue/20 p-4 font-black uppercase tracking-widest text-sm border-b border-python-blue/20">1. Create Environment</h3>
        <div className="p-8">
          <div className="code-block text-xl bg-black">
            python -m venv <span className="text-python-yellow">myenv</span>
          </div>
        </div>
      </div>
      <div className="glass-card border-green-500/30 overflow-hidden group hover:bg-white/5 transition-all">
        <h3 className="bg-green-500/20 p-4 font-black uppercase tracking-widest text-sm border-b border-green-500/20">2. Activate Environment</h3>
        <div className="p-8 space-y-6">
          <div>
            <p className="text-xs text-gray-500 mb-2 font-mono uppercase tracking-widest">Windows:</p>
            <div className="code-block text-sm bg-black border-white/5">
              myenv\Scripts\activate
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2 font-mono uppercase tracking-widest">Mac / Linux:</p>
            <div className="code-block text-sm bg-black border-white/5">
              source myenv/bin/activate
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide14 = () => {
  const [typed, setTyped] = useState("");
  const code = 'print("Hello World")';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(code.slice(0, i));
      i++;
      if (i > code.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-4xl font-bold mb-12 text-python-yellow text-glow-yellow">Your First Python Code</h2>
      <div className="w-full max-w-3xl space-y-12">
        <div className="code-block p-12 text-4xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-python-blue/40" />
          <span className="text-white font-mono">{typed}</span>
          <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity }} className="inline-block w-1 h-10 bg-python-blue ml-1 align-middle" />
        </div>
        <AnimatePresence>
          {typed === code && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-black p-10 rounded-[2rem] border-2 border-white/10 shadow-inner"
            >
              <p className="text-[10px] text-gray-600 mb-4 uppercase tracking-[0.5em] font-black border-b border-white/5 pb-2">Resulting Output</p>
              <p className="text-5xl font-black text-python-blue text-center">Hello World</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide15 = () => {
  const roadmap = [
    "Variables", "Data Types", "Conditions", "Loops", "Lists", "Functions", "Projects"
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full px-20">
      <h2 className="text-5xl font-black mb-16 text-python-yellow text-glow-yellow">The Learning Path</h2>
      <div className="relative w-full max-w-5xl py-20 px-10">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-python-blue/10 via-python-blue/50 to-python-blue/10 -translate-y-1/2 rounded-full" />

        <div className="flex justify-between items-center relative z-10 w-full">
          {roadmap.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.2, type: 'spring' }}
                className={`w-14 h-14 rounded-full mb-6 flex items-center justify-center shadow-lg transition-all duration-300 border-2 ${idx % 2 === 0
                  ? 'bg-python-blue border-white/20 group-hover:scale-125'
                  : 'bg-dark-navy border-python-blue group-hover:scale-125'
                  }`}
              >
                <span className={`text-xs font-black ${idx % 2 === 0 ? 'text-white' : 'text-python-blue'}`}>
                  {idx + 1}
                </span>
              </motion.div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 + 0.5 }}
                className="text-sm font-black uppercase tracking-widest text-gray-400 group-hover:text-python-yellow transition-colors"
              >
                {item}
              </motion.span>
            </div>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="mt-16 flex items-center space-x-3 text-python-blue font-bold px-8 py-3 bg-python-blue/10 rounded-full border border-python-blue/30"
      >
        <GraduationCap className="w-6 h-6" />
        <span className="text-xl uppercase tracking-widest">Ready to start the journey?</span>
      </motion.div>
    </div>
  );
};

// --- App Container ---

function Episode1() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 15;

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
    <Slide1 />, <Slide2 />, <Slide3 />, <Slide4 />, <Slide5 />,
    <Slide6 />, <Slide7 />, <Slide8 />, <Slide9 />, <Slide10 />,
    <Slide11 />, <Slide12 />, <Slide13 />, <Slide14 />, <Slide15 />
  ];

  return (
    <div className="h-full w-full flex flex-col overflow-hidden">
      <main className="flex-1 flex items-center justify-center relative">
        <div className="slide-container bg-dark-navy/20">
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

      <footer className="absolute bottom-10 left-0 w-full flex justify-between px-10 items-center z-50">
        <div className="text-gray-500 font-mono text-sm">
          Step {currentSlide + 1} / {totalSlides}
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

export default Episode1;
