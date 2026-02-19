import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, GitMerge, CloudRain, Sun, CheckCircle2, AlertCircle, ArrowRight, Terminal, HelpCircle, Code2 } from 'lucide-react';

// --- Episode 5 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 5</span>
            <h1 className="text-6xl font-black mb-6 leading-tight">
                Conditional Statements in <span className="text-python-blue">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-3xl text-gray-300"
            >
                Making Decisions
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-python-yellow/80 font-medium mt-4"
            >
                തീരുമാനങ്ങൾ എടുക്കാൻ പഠിക്കാം
            </motion.p>
        </motion.div>
    </div>
);

const Slide2 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-center text-python-yellow">Real Life Example: The Rain Decision</h2>
            <div className="relative w-full max-w-4xl h-80 flex items-center justify-center">
                {/* Decision Node */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="z-10 bg-python-blue p-8 rounded-2xl shadow-xl flex flex-col items-center border-2 border-white/20"
                >
                    <CloudRain className="w-12 h-12 mb-2" />
                    <p className="text-2xl font-bold">Is it Raining?</p>
                </motion.div>

                {/* Path: Yes */}
                <svg className="absolute w-full h-full pointer-events-none">
                    <motion.path
                        d="M 400 160 L 200 160 L 200 240"
                        fill="none"
                        stroke="#FFD43B"
                        strokeWidth="4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    />
                    <motion.path
                        d="M 400 160 L 600 160 L 600 240"
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth="4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1.6, duration: 0.8 }}
                    />
                </svg>

                {/* Outcome 1: Yes */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6 }}
                    className="absolute left-10 bottom-0 glass-card p-6 border-python-yellow/40 flex items-center space-x-4"
                >
                    <div className="text-python-yellow font-black text-xl">YES →</div>
                    <p className="text-xl font-medium">Take Umbrella ☂️</p>
                </motion.div>

                {/* Outcome 2: No */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.4 }}
                    className="absolute right-10 bottom-0 glass-card p-6 border-white/10 flex items-center space-x-4 grayscale opacity-50"
                >
                    <div className="text-gray-400 font-black text-xl">NO →</div>
                    <p className="text-xl font-medium">No Umbrella ☀️</p>
                </motion.div>
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="mt-16 text-2xl text-gray-400 italic"
            >
                "Decision making is the core of any intelligent program."
            </motion.p>
        </div>
    );
};

const Slide3 = () => {
    const [typed, setTyped] = useState("");
    const code = "age = 18\n\nif age >= 18:\n    print(\"You can vote\")";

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
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Basic <span className="text-python-blue font-mono">if</span> Statement</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl min-h-[220px]">
                        <pre>
                            {typed.split('\n').map((line, lid) => (
                                <div key={lid} className="flex">
                                    {line.startsWith('if') ? (
                                        <><span className="text-python-yellow font-bold">if</span>{line.substring(2)}</>
                                    ) : line.startsWith('    ') ? (
                                        <><span className="w-12 border-l-2 border-python-blue/30 h-8 ml-2 mr-2" />{line.trim()}</>
                                    ) : line}
                                </div>
                            ))}
                            <span className="inline-block w-1 h-8 bg-python-blue animate-pulse ml-1" />
                        </pre>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-4">
                    {[
                        { label: "if keyword", color: "text-python-yellow" },
                        { label: "Condition (age >= 18)", color: "text-white" },
                        { label: "The Colon : (Crucial!)", color: "text-python-blue" },
                        { label: "Indentation (Space before logic)", color: "text-green-400" },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 2 + idx * 0.4 }}
                            className="glass-card p-4 border-white/5 flex items-center space-x-4"
                        >
                            <div className={`w-2 h-2 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                            <span className={`text-xl font-medium ${item.color}`}>{item.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20 text-center">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Understanding Indentation</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-4">
                    <h3 className="text-green-400 font-bold text-xl uppercase tracking-widest flex items-center justify-center">
                        <CheckCircle2 className="mr-2" /> Correct
                    </h3>
                    <div className="code-block p-8 text-2xl border-green-500/30 bg-green-500/5">
                        <pre className="text-left">
                            {'if age >= 18:\n'}
                            <span className="bg-python-blue/20 px-2 rounded">    </span>
                            {'print("Eligible")'}
                        </pre>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-red-400 font-bold text-xl uppercase tracking-widest flex items-center justify-center">
                        <AlertCircle className="mr-2" /> Wrong
                    </h3>
                    <div className="code-block p-8 text-2xl border-red-500/30 bg-red-500/5 relative overflow-hidden">
                        <pre className="text-left line-through opacity-50">
                            {'if age >= 18:\n'}
                            {'print("Eligible")'}
                        </pre>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 flex items-center justify-center bg-red-500/10 pointer-events-none"
                        >
                            <div className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">IndentationError</div>
                        </motion.div>
                    </div>
                </div>
            </div>
            <p className="mt-12 text-2xl text-gray-400 max-w-2xl">
                "In Python, spaces are part of the logic. After a colon, the next line <span className="text-python-yellow underline underline-offset-4">must</span> be indented."
            </p>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20">The <span className="text-python-blue font-mono">if – else</span> Structure</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-2xl leading-relaxed">
                        <p><span className="text-gray-400">age = int(input("Enter age: "))</span></p>
                        <br />
                        <p><span className="text-python-yellow font-bold">if</span> age &gt;= 18:</p>
                        <p className="ml-8"><span className="text-python-blue">print</span>("You can vote")</p>
                        <p><span className="text-python-yellow font-bold">else</span>:</p>
                        <p className="ml-8"><span className="text-python-blue">print</span>("You cannot vote")</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-8 border-python-blue/30"
                    >
                        <h3 className="text-2xl font-bold text-python-blue mb-4">What is 'else'?</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            If the <span className="text-python-yellow">if</span> condition is false, the <span className="text-python-yellow">else</span> block will automatically run.
                        </p>
                    </motion.div>
                    <div className="flex justify-center">
                        <GitMerge className="w-16 h-16 text-python-yellow opacity-40" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20"><span className="text-python-blue font-mono">elif</span> (Multiple Decisions)</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-8 text-2xl font-mono leading-relaxed">
                        <p className="opacity-50 text-sm italic mb-4"># Program for Grade Checking</p>
                        <p>marks = int(input("Enter marks: "))</p>
                        <br />
                        <p><span className="text-python-yellow font-bold">if</span> marks &gt;= 90:</p>
                        <p className="ml-8 text-green-400">print("Grade A")</p>
                        <p><span className="text-python-yellow font-bold">elif</span> marks &gt;= 60:</p>
                        <p className="ml-8 text-python-blue">print("Grade B")</p>
                        <p><span className="text-python-yellow font-bold">else</span>:</p>
                        <p className="ml-8 text-red-400">print("Grade C")</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="space-y-4 w-full">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-bold">1</div>
                            <p className="text-gray-300 text-lg">Checks 1st condition (<span className="text-python-yellow">if</span>)</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-bold">2</div>
                            <p className="text-gray-300 text-lg">If 1st fails, checks 2nd (<span className="text-python-yellow">elif</span>)</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-bold">3</div>
                            <p className="text-gray-300 text-lg">If all fail, runs <span className="text-python-yellow">else</span></p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide7 = () => {
    const operators = [
        { sym: ">", desc: "Greater than" },
        { sym: "<", desc: "Less than" },
        { sym: ">=", desc: "Greater than or equal" },
        { sym: "<=", desc: "Less than or equal" },
        { sym: "==", desc: "Equal to" },
        { sym: "!=", desc: "Not equal" },
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-python-yellow">Comparison Operators</h2>
            <div className="grid grid-cols-2 gap-x-20 gap-y-6 w-full max-w-4xl">
                {operators.map((op, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center space-x-8 glass-card bg-python-blue/5 border-python-blue/20 hover:border-python-blue/50 transition-all p-6"
                    >
                        <span className="text-4xl font-mono font-black text-python-blue w-16">{op.sym}</span>
                        <span className="text-2xl text-gray-300">{op.desc}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const Slide8 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20 text-center">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mb-8"
            >
                <div className="w-20 h-20 bg-python-blue rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-python-blue/20">
                    <Code2 className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-5xl font-black text-python-yellow mb-4">Mini Practice</h2>
                <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
                    Take a number from the user and check if it is <span className="text-green-400">Positive</span>, <span className="text-red-400">Negative</span>, or Zero.
                </p>
            </motion.div>

            <div className="w-full max-w-3xl glass-card p-10 mt-8 border-python-blue/30 backdrop-blur-xl text-left">
                <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-4 flex items-center">
                    <Terminal className="w-4 h-4 mr-2" /> Program Template
                </p>
                <div className="code-block p-8 text-2xl font-mono">
                    <p>num = <span className="text-python-yellow">int</span>(<span className="text-python-yellow">input</span>("Enter a number: "))</p>
                    <br />
                    <p className="opacity-40 italic"># Write your if-elif-else logic below...</p>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="mt-8 p-6 bg-python-blue/10 border-l-4 border-python-blue rounded-r-xl"
                >
                    <p className="text-sm font-bold text-python-blue mb-2 uppercase tracking-widest">Logic Hint</p>
                    <p className="text-lg text-gray-300 font-mono italic">"if num &gt; 0, then positive. elif num &lt; 0, then negative. else, it is zero."</p>
                </motion.div>
            </div>
        </div>
    );
};

// --- App Container ---

function Episode5() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 8;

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

export default Episode5;
