import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Terminal, Box, Database, Code, CheckCircle2, AlertCircle } from 'lucide-react';

// --- Episode 2 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 2</span>
            <h1 className="text-6xl font-black mb-6 leading-tight">
                Variables in <span className="text-python-blue">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-3xl text-gray-300"
            >
                Storing Information
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-python-yellow/80 font-medium mt-4"
            >
                വിവരങ്ങൾ സൂക്ഷിച്ചുവെക്കാം
            </motion.p>
        </motion.div>
    </div>
);

const Slide2 = () => {
    const boxes = [
        { label: "age", value: "18", color: "#3776AB" },
        { label: "name", value: "Arun", color: "#FFD43B" },
        { label: "mark", value: "95", color: "#4ade80" },
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-center text-python-yellow">Real Life Example: Box Concept</h2>
            <div className="flex space-x-12">
                {boxes.map((box, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: idx * 0.5, duration: 0.5 }}
                            className="relative w-48 h-48 border-4 rounded-xl flex items-center justify-center text-center"
                            style={{ borderColor: box.color }}
                        >
                            <div className="absolute -top-10 left-0 w-full text-center font-mono text-xl font-bold" style={{ color: box.color }}>
                                {box.label}
                            </div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.5 + 0.3, duration: 0.5 }}
                                className="text-4xl font-bold"
                            >
                                {box.value}
                            </motion.div>
                        </motion.div>
                    </div>
                ))}
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-16 text-2xl text-gray-300 italic"
            >
                "A variable is like a box that stores information."
            </motion.p>
        </div>
    );
};

const Slide3 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20">
        <h2 className="text-4xl font-bold mb-16 text-python-yellow">How Computer Sees It</h2>
        <div className="grid grid-cols-2 gap-20 w-full max-w-4xl">
            <div className="space-y-8">
                <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h3 className="text-python-blue font-mono mb-2 uppercase text-xs tracking-widest">Variable Name</h3>
                    <p className="text-3xl font-bold font-mono">age</p>
                </div>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="flex justify-center"
                >
                    <motion.div
                        animate={{ x: [0, 20, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <ChevronRight className="w-12 h-12 text-python-yellow" />
                    </motion.div>
                </motion.div>
            </div>

            <div className="space-y-4">
                <h3 className="text-gray-500 font-mono mb-2 uppercase text-xs tracking-widest text-center">RAM / Memory Blocks</h3>
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-16 border border-white/10 rounded-lg flex items-center px-6 relative overflow-hidden">
                        <span className="text-xs font-mono text-gray-600 mr-4">0x7ff{i}</span>
                        {i === 2 && (
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ delay: 1.5, duration: 0.5 }}
                                className="absolute inset-0 bg-python-blue/20 flex items-center justify-center"
                            >
                                <span className="text-python-blue font-bold text-xl">18</span>
                            </motion.div>
                        )}
                        <div className="flex-1" />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const Slide4 = () => {
    const [typed, setTyped] = useState("");
    const code = "age = 18\nname = \"Arun\"\nmark = 95";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTyped(code.slice(0, i));
            i++;
            if (i > code.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Python Syntax</h2>
            <div className="w-full max-w-2xl">
                <div className="code-block p-10 text-3xl mb-12 min-h-[220px]">
                    <pre>{typed}</pre>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 }}
                        className="glass-card flex flex-col items-center text-center p-4 border-python-blue/30"
                    >
                        <span className="text-xs text-python-blue uppercase font-bold mb-2">Left Side</span>
                        <p className="font-semibold text-lg">Variable Name</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.5 }}
                        className="glass-card flex flex-col items-center text-center p-4 border-white/20"
                    >
                        <span className="text-xs text-white uppercase font-bold mb-2">Symbol</span>
                        <p className="font-semibold text-lg">Assignment (=)</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 3 }}
                        className="glass-card flex flex-col items-center text-center p-4 border-python-yellow/30"
                    >
                        <span className="text-xs text-python-yellow uppercase font-bold mb-2">Right Side</span>
                        <p className="font-semibold text-lg">Value</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    const steps = [
        { code: "age = 18\nprint(age)", output: "18" },
        { code: "name = \"Arun\"\nprint(name)", output: "Arun" }
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Print Variables</h2>
            <div className="grid grid-cols-2 gap-12 w-full">
                {steps.map((step, idx) => (
                    <div key={idx} className="space-y-6">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: idx * 1 }}
                            className="code-block"
                        >
                            <pre className="text-xl">{step.code}</pre>
                        </motion.div>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: idx * 1 + 0.5 }}
                            className="bg-black/60 p-4 rounded-lg border-l-4 border-green-500 font-mono"
                        >
                            <p className="text-xs text-gray-500 mb-1">OUTPUT</p>
                            <p className="text-xl">{step.output}</p>
                        </motion.div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Rules for Naming Variables</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-4">
                    {[
                        "Cannot start with number",
                        "No special symbols except underscore",
                        "Case sensitive (age != Age)",
                        "Should be meaningful"
                    ].map((rule, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.4 }}
                            className="flex items-start space-x-3 text-2xl py-2"
                        >
                            <CheckCircle2 className="text-green-500 mt-1 shrink-0" />
                            <span>{rule}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-mono text-center text-gray-500 uppercase tracking-widest">Wrong Examples</h3>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                        className="space-y-4"
                    >
                        <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl flex items-center justify-between">
                            <span className="font-mono text-2xl text-red-400 line-through">1age = 18</span>
                            <AlertCircle className="text-red-500" />
                        </div>
                        <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl flex items-center justify-between">
                            <span className="font-mono text-2xl text-red-400 line-through">@mark = 95</span>
                            <AlertCircle className="text-red-500" />
                        </div>
                        <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl flex items-center justify-between">
                            <span className="font-mono text-2xl text-red-400 line-through">my-name = 10</span>
                            <AlertCircle className="text-red-500" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide7 = () => {
    const [input, setInput] = useState("");
    const target = "city = \"Kochi\"\nyear = 2026\nprint(city)\nprint(year)";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setInput(target.slice(0, i));
            i++;
            if (i > target.length) clearInterval(interval);
        }, 60);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow">Mini Practice</h2>
            <div className="w-full max-w-3xl glass-card p-10 border-python-blue/30">
                <p className="text-gray-400 font-mono mb-6 italic">// Task: Create variables for city and year, then print them.</p>
                <div className="font-mono text-3xl mb-8 min-h-[200px]">
                    <pre>{input}<span className="inline-block w-2 h-8 bg-python-yellow animate-pulse ml-1" /></pre>
                </div>
                <AnimatePresence>
                    {input === target && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-green-500/20 p-6 rounded-lg border border-green-500/40"
                        >
                            <p className="text-xs text-green-400 uppercase tracking-widest mb-2 font-bold flex items-center">
                                <CheckCircle2 className="w-4 h-4 mr-2" /> Execution Success
                            </p>
                            <div className="font-mono text-2xl text-white">
                                <p>Kochi</p>
                                <p>2026</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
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
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(55,118,171,0.05),transparent)] pointer-events-none" />

            {/* Header */}
            <header className="absolute top-10 left-10 z-50 flex items-center space-x-4">
                <div className="bg-python-blue p-2 rounded-lg">
                    <Terminal className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-white leading-none">പൈത്തൺ പ്രോഗ്രാമിംഗ്</h1>
                    <p className="text-xs text-python-yellow font-mono uppercase tracking-tighter">Episode 02 • Variables</p>
                </div>
            </header>

            {/* Slide Content */}
            <main className="flex-1 flex items-center justify-center relative">
                <div className="slide-container bg-dark-navy/30">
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

            {/* Footer Controls */}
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
