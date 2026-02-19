import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, List, Grid3X3, MousePointer2, Edit3, Repeat, Hash, Code2, Play, Terminal } from 'lucide-react';

// --- Episode 7 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 7</span>
            <h1 className="text-7xl font-black mb-6 leading-tight">
                Lists in <span className="text-python-blue text-glow">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl text-gray-300 font-medium"
            >
                Storing Multiple Values
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-8 flex items-center justify-center space-x-3 text-python-yellow/80"
            >
                <div className="h-px w-10 bg-python-yellow/30"></div>
                <span className="text-2xl font-medium tracking-wide">ഒരു വേരിയബിളിൽ പലതും ഒളിക്കാം</span>
                <div className="h-px w-10 bg-python-yellow/30"></div>
            </motion.div>
        </motion.div>
    </div>
);

const Slide2 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20">The Problem: Too Many Variables</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-4">
                    <div className="code-block p-10 text-3xl space-y-4">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>mark1 = 85</motion.div>
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>mark2 = 90</motion.div>
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>mark3 = 78</motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="pt-4 text-python-blue italic text-2xl border-t border-white/5"
                        >
                            # Still managing manually...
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
                        <div className="text-5xl mb-6">😰</div>
                        <p className="text-3xl font-bold text-white mb-4 leading-relaxed">
                            "What if there are <br /><span className="text-red-400">100 students?</span>"
                        </p>
                        <p className="text-xl text-gray-400">
                            Creating 100 variables is a nightmare!
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide3 = () => {
    const [typed, setTyped] = useState("");
    const code = "marks = [85, 90, 78]";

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
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <List className="mr-4 text-python-blue" /> Introducing <span className="text-python-blue font-mono ml-3 text-glow">List</span>
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6 flex items-center justify-center">
                    <div className="code-block p-10 text-4xl w-full max-w-lg overflow-hidden">
                        <pre className="flex items-center justify-center">
                            <span className="text-white">{typed.split('[')[0]}</span>
                            {typed.includes('[') && (
                                <motion.span
                                    initial={{ scale: 1.2, color: '#FFD43B' }}
                                    animate={{ scale: 1, color: '#3776AB' }}
                                    className="font-bold"
                                >
                                    [
                                </motion.span>
                            )}
                            <span className="text-white">
                                {typed.includes('[') ? typed.split('[')[1].split(']')[0] : ''}
                            </span>
                            {typed.includes(']') && (
                                <motion.span
                                    initial={{ scale: 1.2, color: '#FFD43B' }}
                                    animate={{ scale: 1, color: '#3776AB' }}
                                    className="font-bold"
                                >
                                    ]
                                </motion.span>
                            )}
                            <motion.span
                                animate={{ opacity: [1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block w-1 h-10 bg-python-blue ml-2"
                            />
                        </pre>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-6">
                    {[
                        { label: "Square Brackets [ ]", color: "text-python-blue", desc: "Defines the start & end" },
                        { label: "Comma Separated", color: "text-python-yellow", desc: "Values are separated by ," },
                        { label: "Any Data Type", color: "text-green-400", desc: "Can store numbers, strings, etc." },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 2 + idx * 0.4 }}
                            className="glass-card p-5 border-white/5 flex items-center space-x-6 hover:bg-white/10 transition-colors"
                        >
                            <div className={`w-3 h-3 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                            <div className="flex flex-col">
                                <span className={`text-2xl font-bold ${item.color}`}>{item.label}</span>
                                <span className="text-sm text-gray-500 uppercase tracking-widest">{item.desc}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    const listData = [85, 90, 78];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-python-yellow">Understanding Indexing</h2>

            <div className="relative w-full max-w-4xl py-10">
                <div className="flex items-center justify-center space-x-12">
                    {listData.map((val, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 + i * 0.3 }}
                                className="mb-4 text-python-yellow font-mono text-2xl font-bold"
                            >
                                Index {i}
                            </motion.div>

                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.3, type: 'spring' }}
                                className="w-32 h-32 rounded-3xl bg-python-blue/10 border-4 border-python-blue/40 flex items-center justify-center text-5xl font-black text-white shadow-2xl relative group overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-python-blue/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                {val}
                            </motion.div>
                        </div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 }}
                    className="mt-20 flex justify-center"
                >
                    <div className="glass-card flex items-center space-x-6 border-python-yellow/30 bg-python-yellow/5 p-8 max-w-2xl">
                        <div className="bg-python-yellow p-4 rounded-2xl shadow-lg ring-8 ring-python-yellow/10">
                            <MousePointer2 className="w-8 h-8 text-dark-navy" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-python-yellow mb-2">Starts from 0!</h3>
                            <p className="text-xl text-gray-300 leading-relaxed">
                                Always remember: The 1st item is at index <span className="font-mono text-white bg-white/10 px-2 rounded">0</span>, the 2nd is at <span className="font-mono text-white bg-white/10 px-2 rounded">1</span>, and so on.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Play className="mr-4 text-python-blue fill-python-blue" /> Accessing Elements
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p className="text-gray-400 mb-4 opacity-50"># Index: 0, 1, 2</p>
                        <p>marks = [<span className="text-python-yellow">85</span>, <span className="text-python-blue">90</span>, 78]</p>
                        <br />
                        <p><span className="text-python-blue">print</span>(marks[<span className="text-python-yellow">0</span>])</p>
                        <p><span className="text-python-blue">print</span>(marks[<span className="text-python-blue">1</span>])</p>
                    </div>
                </div>
                <div className="flex items-center justify-center relative">
                    <div className="w-full bg-black/80 rounded-3xl border-2 border-white/5 p-12 font-mono shadow-2xl overflow-hidden relative group">
                        <div className="absolute top-4 right-6 flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/30" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                            <div className="w-3 h-3 rounded-full bg-green-500/30" />
                        </div>
                        <p className="text-gray-500 text-sm mb-8 uppercase tracking-widest border-b border-white/10 pb-4">Terminal Output</p>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="bg-python-yellow/10 border-l-4 border-python-yellow p-4 mb-4 rounded-r-xl"
                        >
                            <p className="text-4xl text-python-yellow font-bold">85</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 2 }}
                            className="bg-python-blue/10 border-l-4 border-python-blue p-4 rounded-r-xl"
                        >
                            <p className="text-4xl text-python-blue font-bold">90</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Edit3 className="mr-4 text-python-blue" /> Updating List Values
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p>marks = [85, <span className="line-through text-red-400">90</span>, 78]</p>
                        <br />
                        <p className="bg-python-yellow/10 px-2 rounded">marks[1] = <span className="text-python-yellow font-bold">95</span></p>
                        <br />
                        <p><span className="text-python-blue">print</span>(marks)</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-8">
                    <div className="bg-black/40 p-10 rounded-3xl border-2 border-white/5 font-mono shadow-2xl">
                        <p className="text-gray-500 text-sm mb-6 uppercase tracking-widest">Modified List Result</p>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="text-4xl font-black text-white"
                        >
                            [85, <span className="text-python-yellow underline decoration-python-yellow decoration-4 underline-offset-8">95</span>, 78]
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 }}
                        className="flex items-center space-x-4 text-2xl text-python-blue font-medium bg-python-blue/5 p-6 rounded-2xl border border-python-blue/20"
                    >
                        <Grid3X3 className="w-8 h-8" />
                        <span>Lists are "Mutable" (Changeable)</span>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide7 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Repeat className="mr-4 text-python-blue text-glow" /> Looping Through List
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p>marks = [85, 90, 78]</p>
                        <br />
                        <p><span className="text-python-yellow font-bold hover:text-glow-yellow transition-all">for</span> mark <span className="text-python-yellow font-bold">in</span> marks:</p>
                        <p className="ml-10 text-white"><span className="text-python-blue">print</span>(mark)</p>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="text-xl text-gray-400 italic"
                    >
                        "One by one, each value in the list <br />is assigned to variable <span className="text-python-yellow font-bold">mark</span>."
                    </motion.p>
                </div>
                <div className="flex flex-col">
                    <div className="bg-black/95 p-8 rounded-3xl border-2 border-white/5 font-mono shadow-2xl min-h-[300px]">
                        <p className="text-gray-600 text-sm mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Loop Output</p>
                        {[85, 90, 78].map((val, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.5 + i * 0.5 }}
                                className="text-4xl text-green-400 font-black mb-4 flex items-center"
                            >
                                <ChevronRight className="w-8 h-8 mr-2 text-dark-navy bg-green-400 rounded-full" />
                                {val}
                            </motion.p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide8 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-python-yellow self-start ml-20 flex items-center">
                <Hash className="mr-4 text-python-blue" /> The <span className="text-python-blue font-mono ml-3 text-glow">len()</span> Function
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-12 text-3xl leading-relaxed">
                        <p>marks = [85, 90, 78, 65, 88]</p>
                        <br />
                        <p><span className="text-python-blue">print</span>(<span className="text-python-yellow font-bold">len</span>(marks))</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="glass-card mb-8 text-center border-python-blue/30 w-full"
                    >
                        <h3 className="text-6xl font-black text-python-blue mb-4">5</h3>
                        <p className="text-xl text-gray-400 uppercase tracking-widest">Total Elements</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="p-6 bg-python-yellow/5 border border-python-yellow/20 rounded-2xl w-full"
                    >
                        <p className="text-2xl text-gray-300 leading-relaxed font-medium">
                            <span className="text-python-yellow font-bold">len()</span> tells you exactly how many items are inside the list.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide9 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20 text-center">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mb-8"
            >
                <div className="w-24 h-24 bg-python-yellow rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-python-yellow/20 rotate-12">
                    <Code2 className="w-14 h-14 text-dark-navy" />
                </div>
                <h2 className="text-6xl font-black text-white mb-6">Mini Practice</h2>
                <div className="space-y-4 max-w-3xl mx-auto">
                    <p className="text-3xl text-python-yellow font-bold italic">
                        Challenge for you!
                    </p>
                    <div className="glass-card p-10 border-python-blue/30 mt-10">
                        <ol className="text-2xl text-left space-y-6 text-gray-200">
                            <li className="flex items-center">
                                <div className="w-10 h-10 bg-python-blue rounded-full flex items-center justify-center mr-6 text-sm flex-shrink-0">1</div>
                                Create a list called <span className="font-mono text-python-blue mx-2 font-bold">numbers</span> with any 5 numbers.
                            </li>
                            <li className="flex items-center">
                                <div className="w-10 h-10 bg-python-blue rounded-full flex items-center justify-center mr-6 text-sm flex-shrink-0">2</div>
                                Print each of these numbers using a <span className="font-mono text-python-yellow mx-2 font-bold">for</span> loop.
                            </li>
                        </ol>
                    </div>
                </div>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="mt-12 text-gray-500 font-mono tracking-tighter"
            >
                # Type your code in VS Code and run it! 🚀
            </motion.p>
        </div>
    );
};

// --- App Container ---

function Episode7() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 9;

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
        <Slide8 />,
        <Slide9 />,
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

export default Episode7;
