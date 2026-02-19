import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RefreshCw, Repeat, HelpCircle, Code2, Terminal, ArrowRight, Play, Layers } from 'lucide-react';

// --- Episode 6 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 6</span>
            <h1 className="text-7xl font-black mb-6 leading-tight">
                Loops in <span className="text-python-blue text-glow">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl text-gray-300 font-medium"
            >
                Repeating Code (for, while)
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-8 flex items-center justify-center space-x-3 text-python-yellow/80"
            >
                <div className="h-px w-10 bg-python-yellow/30"></div>
                <span className="text-2xl font-medium tracking-wide">ഒരേ കാര്യം ആവർത്തിക്കാം</span>
                <div className="h-px w-10 bg-python-yellow/30"></div>
            </motion.div>
        </motion.div>
    </div>
);

const Slide2 = () => {
    const items = ["print(\"Hello\")", "print(\"Hello\")", "print(\"Hello\")", "print(\"Hello\")", "print(\"Hello\")"];
    
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20">The Problem: Manual Repetition</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-4">
                    <div className="code-block p-8 text-2xl space-y-2">
                        {items.map((code, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="font-mono text-gray-300"
                            >
                                {code}
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="pt-4 text-python-blue italic text-xl"
                        >
                            # ... and so on
                        </motion.div>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center text-center space-y-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.5, type: 'spring' }}
                        className="bg-red-500/10 border-2 border-red-500/30 p-10 rounded-3xl"
                    >
                        <HelpCircle className="w-16 h-16 text-red-500 mb-6 mx-auto" />
                        <p className="text-3xl font-bold text-white mb-4">
                            "What if we need to print 100 times?"
                        </p>
                        <p className="text-xl text-gray-400">
                            Copy-pasting is not the solution!
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide3 = () => {
    const [typed, setTyped] = useState("");
    const code = "for i in range(5):\n    print(\"Hello\")";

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
            <h2 className="text-4xl font-bold mb-10 text-python-yellow self-start ml-20 flex items-center">
                <RefreshCw className="mr-4 text-python-blue" /> Introducing <span className="text-python-blue font-mono ml-3">for</span> Loop
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl min-h-[250px] flex items-center">
                        <pre className="w-full">
                            {typed.split('\n').map((line, lid) => (
                                <div key={lid} className="flex h-10 items-center">
                                    {line.startsWith('for') ? (
                                        <>
                                            <span className="text-python-yellow font-bold">for</span>
                                            {line.includes('range') ? (
                                                <>
                                                    <span className="text-white">{line.substring(3, line.indexOf('range'))}</span>
                                                    <span className="text-python-blue font-bold">range</span>
                                                    <span className="text-white">{line.substring(line.indexOf('range') + 5)}</span>
                                                </>
                                            ) : (
                                                <span className="text-white">{line.substring(3)}</span>
                                            )}
                                        </>
                                    ) : line.startsWith('    ') ? (
                                        <>
                                            <span className="w-12 border-l-2 border-python-blue/30 h-8 ml-2 mr-2" />
                                            <span className="text-white">{line.trim()}</span>
                                        </>
                                    ) : (
                                        <span className="text-white">{line}</span>
                                    )}
                                </div>
                            ))}
                            <motion.span 
                                animate={{ opacity: [1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block w-1 h-8 bg-python-blue ml-1" 
                            />
                        </pre>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-4">
                    {[
                        { label: "for keyword", color: "text-python-yellow", desc: "Start the loop" },
                        { label: "range(5)", color: "text-python-blue", desc: "Repeat 5 times" },
                        { label: "Colon : ", color: "text-white", desc: "Must end header" },
                        { label: "Indentation", color: "text-green-400", desc: "Code inside the loop" },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 2 + idx * 0.4 }}
                            className="glass-card p-4 border-white/5 flex items-center space-x-6 hover:bg-white/10 transition-colors"
                        >
                            <div className={`w-3 h-3 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                            <div className="flex flex-col">
                                <span className={`text-xl font-bold ${item.color}`}>{item.label}</span>
                                <span className="text-sm text-gray-400 uppercase tracking-wider">{item.desc}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    const sequence = [0, 1, 2, 3, 4];
    
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-python-yellow">Understanding <span className="text-python-blue font-mono">range(5)</span></h2>
            
            <div className="relative w-full max-w-4xl py-20 flex flex-col items-center">
                <div className="flex items-center justify-between w-full mb-20 space-x-4">
                    {sequence.map((num, i) => (
                        <React.Fragment key={i}>
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: i * 0.3 }}
                                className="w-24 h-24 rounded-2xl bg-python-blue/10 border-2 border-python-blue/40 flex items-center justify-center text-4xl font-bold text-python-blue relative overflow-hidden group"
                            >
                                <motion.div 
                                    className="absolute inset-0 bg-python-blue/5 opacity-0 group-hover:opacity-100 transition-opacity"
                                />
                                {num}
                            </motion.div>
                            {i < sequence.length - 1 && (
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '4rem' }}
                                    transition={{ delay: i * 0.3 + 0.15, duration: 0.5 }}
                                    className="h-1 bg-python-yellow/30 rounded-full"
                                />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 }}
                        className="glass-card flex items-start space-x-4 border-python-blue/20"
                    >
                        <div className="bg-python-blue p-2 rounded-lg mt-1">
                            <Play className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Starts from 0</h3>
                            <p className="text-gray-400">By default, Python starts counting from zero.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.5 }}
                        className="glass-card flex items-start space-x-4 border-red-400/20"
                    >
                        <div className="bg-red-400 p-2 rounded-lg mt-1">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Stops before 5</h3>
                            <p className="text-gray-400">It generates 5 numbers, but the last number is not included.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Repeat className="mr-4" /> Using Loop Variable <span className="font-mono text-python-blue ml-3">(i)</span>
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p><span className="text-python-yellow font-bold">for</span> i <span className="text-python-yellow font-bold">in</span> <span className="text-python-blue font-bold">range</span>(5):</p>
                        <p className="ml-10 text-white"><span className="text-python-blue">print</span>(i)</p>
                    </div>
                </div>
                <div className="flex flex-col">
                    <div className="bg-black p-8 rounded-2xl border-2 border-white/5 font-mono shadow-2xl relative">
                        <div className="absolute top-4 right-6 flex space-x-2">
                             <div className="w-3 h-3 rounded-full bg-red-500/50" />
                             <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                             <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <p className="text-gray-500 text-sm mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Output</p>
                        {[0, 1, 2, 3, 4].map((n, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + i * 0.4 }}
                                className="text-3xl text-green-400 font-bold mb-1"
                            >
                                {n}
                            </motion.p>
                        ))}
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3.5 }}
                        className="mt-8 text-xl text-gray-400 italic text-center"
                    >
                        "The variable <span className="text-python-yellow font-bold">i</span> takes each value from the range one by one."
                    </motion.p>
                </div>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Layers className="mr-4 text-python-blue" /> <span className="text-python-blue font-mono ml-3">while</span> Loop Introduction
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-2xl font-mono leading-relaxed bg-black/60 shadow-inner">
                        <p className="text-python-blue italic mb-4"># Runs as long as condition is TRUE</p>
                        <p>count = 0</p>
                        <br />
                        <p><span className="text-python-yellow font-bold">while</span> count &lt; 5:</p>
                        <p className="ml-10 text-white"><span className="text-python-blue">print</span>("Hello")</p>
                        <p className="ml-10 text-white">count = count + 1</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-8 border-python-yellow/20 relative overflow-hidden group hover:border-python-yellow/40 transition-all"
                    >
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-python-yellow mb-3">The Condition</h3>
                            <p className="text-lg text-gray-300">
                                Checks <span className="font-mono text-white">count &lt; 5</span> before every loop iteration.
                            </p>
                        </div>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-8 border-python-blue/20 bg-python-blue/5 hover:border-python-blue/40 transition-all"
                    >
                        <h3 className="text-2xl font-bold text-python-blue mb-3">Updating Variable</h3>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            Crucial step! If we don't update <span className="font-mono text-white">count</span>, the loop runs <span className="text-red-400 font-bold italic">forever</span> (Infinite Loop).
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

// --- App Container ---

function Episode6() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 6;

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

            {/* Footer Navigation */}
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

export default Episode6;
