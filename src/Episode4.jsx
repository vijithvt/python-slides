import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Input, MessageSquare, RefreshCcw, Type, Zap, CheckCircle2, AlertCircle, Terminal } from 'lucide-react';

// --- Episode 4 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 4</span>
            <h1 className="text-6xl font-black mb-6 leading-tight">
                User Input in <span className="text-python-blue">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-3xl text-gray-300"
            >
                Making Programs Interactive
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-python-yellow/80 font-medium mt-4"
            >
                യൂസറിൽ നിന്നും വിവരങ്ങൾ വാങ്ങാം
            </motion.p>
        </motion.div>
    </div>
);

const Slide2 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-center text-python-yellow self-start ml-20">Problem Without Input</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl">
                        <pre className="text-python-blue">print("My name is Arun")</pre>
                        <pre className="text-python-blue">print("My age is 18")</pre>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center space-y-8">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-10 bg-red-500/5 border-red-500/20 text-center"
                    >
                        <RefreshCcw className="w-16 h-16 text-red-400 mx-auto mb-6 animate-spin-slow" />
                        <p className="text-2xl text-gray-300 leading-relaxed italic">
                            "This program <span className="text-red-400 font-bold underline">always</span> prints the same output."
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide3 = () => {
    const [typed, setTyped] = useState("");
    const code = 'name = input("Enter your name: ")';

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTyped(code.slice(0, i));
            i++;
            if (i > code.length) clearInterval(interval);
        }, 60);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Introducing <span className="text-python-blue font-mono">input()</span></h2>
            <div className="w-full max-w-4xl space-y-12">
                <div className="code-block p-10 text-4xl text-center">
                    <pre>
                        {typed.split('input').map((part, i) => (
                            <React.Fragment key={i}>
                                {part}
                                {i === 0 && typed.includes('input') && <span className="text-python-yellow font-bold">input</span>}
                            </React.Fragment>
                        ))}
                        <span className="inline-block w-1 h-10 bg-python-blue animate-pulse ml-1" />
                    </pre>
                </div>
                <div className="grid grid-cols-2 gap-8 mt-12">
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="glass-card flex items-start space-x-4 border-python-blue/30"
                    >
                        <Zap className="text-python-blue shrink-0 mt-1" />
                        <p className="text-xl text-gray-300">Takes data from the user during execution.</p>
                    </motion.div>
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1.8 }}
                        className="glass-card flex items-start space-x-4 border-python-yellow/30"
                    >
                        <Type className="text-python-yellow shrink-0 mt-1" />
                        <p className="text-xl text-gray-300">Text inside quotes is the <span className="text-python-yellow">prompt message</span>.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    const [phase, setPhase] = useState(0);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Printing User Input</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-8 text-2xl font-mono">
                        <p className="text-python-blue">name = <span className="text-python-yellow">input</span>("Enter your name: ")</p>
                        <p className="text-python-blue mt-4">print("Hello", name)</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setPhase(1)}
                        className="bg-python-blue text-white px-8 py-3 rounded-xl font-bold flex items-center space-x-2 mx-auto"
                    >
                        <Terminal className="w-5 h-5" />
                        <span>Run Program</span>
                    </motion.button>
                </div>
                <div className="flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        {phase === 1 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-black/60 border border-white/20 rounded-xl overflow-hidden shadow-2xl"
                            >
                                <div className="bg-white/10 px-4 py-2 border-b border-white/10 flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <span className="text-[10px] text-gray-500 font-mono ml-4">Terminal Output</span>
                                </div>
                                <div className="p-8 font-mono text-xl space-y-4">
                                    <p className="text-white">Enter your name: <span className="bg-python-blue/30 px-2 animate-pulse">Vijith</span></p>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1 }}
                                        className="text-green-400"
                                    >
                                        Hello Vijith
                                    </motion.p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-red-400 self-start ml-20 flex items-center">
                <AlertCircle className="mr-4" /> Important Note
            </h2>
            <div className="w-full max-w-4xl glass-card p-12 border-red-500/20 bg-red-500/5">
                <h3 className="text-3xl text-center mb-8 font-bold">
                    <span className="text-python-blue font-mono">input()</span> Always Returns a <span className="text-python-yellow">String</span>
                </h3>
                <div className="grid grid-cols-2 gap-8 items-center">
                    <div className="code-block p-6 text-2xl">
                        <pre className="text-python-blue">age = input("Enter age: ")</pre>
                        <pre className="text-python-blue">print(type(age))</pre>
                    </div>
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="bg-black/80 p-8 rounded-xl border-l-4 border-python-yellow shadow-inner text-center"
                    >
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-2 font-mono">Output:</p>
                        <p className="text-4xl font-mono text-python-yellow">&lt;class 'str'&gt;</p>
                    </motion.div>
                </div>
                <p className="mt-8 text-center text-xl text-gray-400 italic">
                    Even if you type a number, Python treats it as text "18".
                </p>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Converting to Integer</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6 flex flex-col justify-center">
                    <div className="code-block p-10 text-3xl">
                        <p className="text-python-blue">
                            age = <span className="text-python-yellow font-bold">int</span>(<span className="text-python-yellow">input</span>("Enter age: "))
                        </p>
                        <p className="text-python-blue mt-4">print(type(age))</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="glass-card p-8 border-python-blue/40 flex items-center space-x-6"
                    >
                        <div className="bg-python-blue text-white p-4 rounded-2xl">
                            <RefreshCcw className="w-10 h-10" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-python-blue font-mono">int()</h3>
                            <p className="text-lg text-gray-300">Converts the input <span className="text-python-yellow">string</span> into an <span className="text-python-yellow">integer</span>.</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                        className="bg-black/40 p-6 rounded-xl border border-green-500/30 font-mono text-center"
                    >
                        <p className="text-xs text-gray-600 mb-1">New Output:</p>
                        <p className="text-2xl text-green-400 font-bold">&lt;class 'int'&gt;</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide7 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Mini Interactive Program</h2>
            <div className="w-full max-w-3xl glass-card p-12 border-python-blue/20 bg-python-blue/5">
                <div className="code-block p-8 text-2xl font-mono leading-relaxed mb-10">
                    <p>name = <span className="text-python-yellow">input</span>("Enter your name: ")</p>
                    <p>age = <span className="text-python-yellow font-bold">int</span>(<span className="text-python-yellow">input</span>("Enter your age: "))</p>
                    <br />
                    <p>print("Hello", name)</p>
                    <p>print("Next year you will be", age + 1)</p>
                </div>

                <div className="flex justify-around items-center space-x-6 h-12">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-gray-500 text-sm font-mono flex items-center"
                    >
                        <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> Supports Math only after conversion
                    </motion.div>
                </div>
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
                <div className="w-20 h-20 bg-python-yellow rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-python-yellow/20">
                    <Zap className="w-12 h-12 text-black" />
                </div>
                <h2 className="text-5xl font-black text-python-yellow mb-4">Mini Practice</h2>
                <p className="text-2xl text-gray-300">Sum of Two Numbers</p>
            </motion.div>

            <div className="w-full max-w-4xl glass-card p-10 mt-8 border-python-blue/30 backdrop-blur-xl">
                <div className="text-left mb-8">
                    <p className="text-xl text-gray-400 mb-6 flex items-center">
                        <Terminal className="w-6 h-6 mr-3 text-python-blue" />
                        Task: Take two numbers from the user and print their total.
                    </p>
                    <div className="code-block p-8 text-2xl font-mono">
                        <p className="text-python-blue">num1 = <span className="text-python-yellow font-bold">int</span>(<span className="text-python-yellow">input</span>("Enter first number: "))</p>
                        <p className="text-python-blue">num2 = <span className="text-python-yellow font-bold">int</span>(<span className="text-python-yellow">input</span>("Enter second number: "))</p>
                        <p className="text-python-yellow mt-4 opacity-40"># Your print logic here...</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                    className="p-6 bg-green-500/10 rounded-xl border border-green-500/30 text-left"
                >
                    <p className="text-sm font-bold text-green-400 uppercase tracking-widest mb-2 flex items-center">
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Solution Hint
                    </p>
                    <p className="text-xl font-mono text-white">print("Total is", num1 + num2)</p>
                </motion.div>
            </div>
        </div>
    );
};

// --- App Container ---

function Episode4() {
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

export default Episode4;
