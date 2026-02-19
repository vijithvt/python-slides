import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, PlusCircle, MinusCircle, Trash2, ArrowUpDown, Code2, Terminal, Play, HelpCircle, Layers } from 'lucide-react';

// --- Episode 8 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 8</span>
            <h1 className="text-7xl font-black mb-6 leading-tight">
                List <span className="text-python-blue text-glow">Methods</span> in Python
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl text-gray-300 font-medium"
            >
                Lists Can Change
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-8 flex items-center justify-center space-x-3 text-python-yellow/80"
            >
                <div className="h-px w-10 bg-python-yellow/30"></div>
                <span className="text-2xl font-medium tracking-wide">ലിസ്റ്റ് മാറ്റം വരുത്താം</span>
                <div className="h-px w-10 bg-python-yellow/30"></div>
            </motion.div>
        </motion.div>
    </div>
);

const Slide2 = () => {
    const [typed, setTyped] = useState("");
    const code = "marks = [85, 90, 78]\nmarks.append(95)\n\nprint(marks)";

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
                <PlusCircle className="mr-4 text-python-blue" /> <span className="text-python-yellow font-mono mx-2">append()</span> – Adding Elements
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl min-h-[250px]">
                        <pre className="font-mono">
                            {typed.split('\n').map((line, lid) => (
                                <div key={lid} className="h-10">
                                    {line.includes('.append') ? (
                                        <>
                                            <span className="text-white">{line.split('.append')[0]}</span>
                                            <span className="text-python-yellow font-bold">.append</span>
                                            <span className="text-white">{line.split('.append')[1]}</span>
                                        </>
                                    ) : line.startsWith('print') ? (
                                        <>
                                            <span className="text-python-blue">print</span>
                                            <span className="text-white">{line.substring(5)}</span>
                                        </>
                                    ) : (
                                        <span className="text-white">{line}</span>
                                    )}
                                </div>
                            ))}
                            <motion.span
                                animate={{ opacity: [1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block w-1 h-8 bg-python-blue ml-1 align-middle"
                            />
                        </pre>
                    </div>
                </div>
                <div className="flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2 }}
                        className="glass-card p-8 border-python-blue/30 relative"
                    >
                        <div className="absolute -top-4 -left-4 bg-python-blue text-white p-2 rounded-lg">
                            <HelpCircle className="w-5 h-5" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">What it does?</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            The <span className="text-python-yellow font-bold">append()</span> method adds an item to the <span className="text-python-blue font-bold">end</span> of the existing list.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide3 = () => {
    const [step, setStep] = useState(0);
    const list = [85, 90, 78];

    useEffect(() => {
        const timeout = setTimeout(() => setStep(1), 1500);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-16 text-python-yellow">Visualizing <span className="text-python-yellow font-mono">append(95)</span></h2>

            <div className="flex flex-col items-center space-y-12">
                <div className="flex items-center space-x-6">
                    {list.map((num, i) => (
                        <div key={i} className="w-28 h-28 rounded-2xl border-4 border-python-blue/40 bg-python-blue/5 flex items-center justify-center text-4xl font-bold text-white shadow-xl">
                            {num}
                        </div>
                    ))}

                    <AnimatePresence>
                        {step === 1 && (
                            <motion.div
                                initial={{ scale: 0, x: -50, opacity: 0 }}
                                animate={{ scale: 1, x: 0, opacity: 1 }}
                                transition={{ type: 'spring', damping: 12, stiffness: 100 }}
                                className="w-28 h-28 rounded-2xl border-4 border-python-yellow/60 bg-python-yellow/20 flex flex-col items-center justify-center text-4xl font-black text-python-yellow shadow-2xl relative"
                            >
                                <motion.div
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="absolute -top-10 text-sm uppercase tracking-widest font-bold"
                                >
                                    NEW
                                </motion.div>
                                95
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="w-full max-w-2xl mt-8">
                    <div className="flex justify-center items-center space-x-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: step === 1 ? 1 : 0.5 }}
                            className="bg-black/60 p-6 rounded-2xl border border-white/10 font-mono text-3xl"
                        >
                            <span className="text-gray-500">Result:</span> [85, 90, 78{step === 1 ? <span className="text-python-yellow">, 95</span> : ''}]
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <MinusCircle className="mr-4 text-red-400" /> <span className="text-python-yellow font-mono mx-2">remove()</span> – Removing by Value
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p>marks = [85, <span className="text-red-400">90</span>, 78]</p>
                        <br />
                        <p>marks.<span className="text-python-yellow font-bold">remove</span>(<span className="text-red-400">90</span>)</p>
                        <br />
                        <p><span className="text-python-blue">print</span>(marks)</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card border-red-400/20 bg-red-400/5 p-8"
                    >
                        <h3 className="text-2xl font-bold text-red-400 mb-4">How it works?</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            It searches for the <span className="text-white font-bold underline underline-offset-4 decoration-red-400">Value</span> you specify and deletes it from the list.
                        </p>
                    </motion.div>
                    <div className="bg-black p-6 rounded-xl border border-white/5 font-mono">
                        <p className="text-gray-500 text-xs mb-2 uppercase tracking-widest">Output</p>
                        <p className="text-2xl text-green-400">[85, 78]</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <Trash2 className="mr-4 text-python-blue" /> <span className="text-python-yellow font-mono mx-2">pop()</span> – Removing by Index
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p className="text-gray-500 text-sm mb-2 italic"># Index: 0, <span className="text-python-blue underline">1</span>, 2</p>
                        <p>marks = [85, <span className="text-python-blue">90</span>, 78]</p>
                        <br />
                        <p>marks.<span className="text-python-yellow font-bold">pop</span>(<span className="text-python-blue underline decoration-2">1</span>)</p>
                        <br />
                        <p><span className="text-python-blue">print</span>(marks)</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card border-python-blue/30 p-8"
                    >
                        <h3 className="text-2xl font-bold text-python-blue mb-4">Precision Control</h3>
                        <p className="text-xl text-gray-300">
                            Deletes the item at the <span className="text-white font-bold">Specific Index</span>.
                        </p>
                    </motion.div>

                    <div className="bg-black p-6 rounded-xl border border-white/5 font-mono">
                        <p className="text-gray-500 text-xs mb-2 uppercase tracking-widest">Terminal Output</p>
                        <p className="text-2xl text-green-400">[85, 78]</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">remove() vs pop()</h2>
            <div className="w-full max-w-4xl glass-card p-0 overflow-hidden border-python-blue/20 shadow-2xl">
                <table className="w-full text-left text-2xl">
                    <thead>
                        <tr className="bg-python-blue/20 border-b border-white/10 text-python-blue uppercase tracking-widest text-sm font-black">
                            <th className="p-8">Feature</th>
                            <th className="p-8 border-l border-white/10">remove()</th>
                            <th className="p-8 border-l border-white/10">pop()</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-200">
                        <tr className="border-b border-white/5 bg-white/5">
                            <td className="p-8 font-bold">Target</td>
                            <td className="p-8 border-l border-white/5 text-python-yellow">Value (e.g. 90)</td>
                            <td className="p-8 border-l border-white/5 text-python-blue">Index (e.g. 1)</td>
                        </tr>
                        <tr className="border-b border-white/5">
                            <td className="p-8 font-bold">Defaults</td>
                            <td className="p-8 border-l border-white/5">—</td>
                            <td className="p-8 border-l border-white/5 opacity-70">Removes <span className="italic text-white underline underline-offset-4">Last</span> if empty</td>
                        </tr>
                        <tr className="bg-white/5">
                            <td className="p-8 font-bold">Returns</td>
                            <td className="p-8 border-l border-white/5 opacity-70">None</td>
                            <td className="p-8 border-l border-white/5 text-green-400">The Removed Item</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const Slide7 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow self-start ml-20 flex items-center">
                <ArrowUpDown className="mr-4 text-python-blue" /> <span className="text-python-yellow font-mono mx-2">sort()</span> – Sorting List
            </h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl leading-relaxed">
                        <p>num = [<span className="text-red-400">78</span>, <span className="text-python-yellow">90</span>, <span className="text-python-blue">85</span>]</p>
                        <br />
                        <p className="bg-python-blue/10 px-2 rounded w-fit">num.<span className="text-python-yellow font-bold">sort()</span></p>
                        <br />
                        <p><span className="text-python-blue">print</span>(num)</p>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-10">
                    <div className="relative">
                        <div className="flex space-x-4 mb-4">
                            {[78, 90, 85].map((n, i) => (
                                <div key={i} className="w-16 h-16 rounded-xl border border-white/10 flex items-center justify-center text-sm opacity-50">{n}</div>
                            ))}
                        </div>
                        <div className="flex justify-center -ml-10">
                            <motion.div
                                animate={{ y: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                                className="w-1 h-8 bg-python-yellow"
                            />
                        </div>
                        <div className="flex space-x-4 mt-4">
                            {[78, 85, 90].map((n, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 1 + i * 0.2 }}
                                    className="w-16 h-16 rounded-xl border-2 border-python-blue/40 bg-python-blue/10 flex items-center justify-center text-xl font-bold"
                                >
                                    {n}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                        className="glass-card p-6 border-white/5 text-gray-400 italic text-xl"
                    >
                        "Arranges items in <span className="text-white not-italic font-bold">Ascending Order</span> (Smallest to Largest)."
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
                initial={{ rotate: -5, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                className="mb-8"
            >
                <div className="w-24 h-24 bg-python-blue border-4 border-white/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                    <Layers className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-6xl font-black text-python-yellow mb-4 underline decoration-python-blue underline-offset-8">Coding Challenge</h2>
                <p className="text-2xl text-gray-300 max-w-2xl mx-auto mb-10">
                    Apply what you've learned!
                </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-8 w-full max-w-4xl">
                <div className="glass-card p-8 border-python-blue/30 text-left">
                    <h3 className="text-xl font-bold text-python-blue mb-6 border-b border-python-blue/20 pb-4 flex items-center">
                        <Play className="w-4 h-4 mr-2" /> Task List
                    </h3>
                    <ul className="space-y-4 text-gray-300 font-medium">
                        <li className="flex items-center space-x-3"><div className="w-2 h-2 rounded-full bg-python-yellow" /><span>Create a list of 5 numbers.</span></li>
                        <li className="flex items-center space-x-3"><div className="w-2 h-2 rounded-full bg-python-yellow" /><span>Add a new number using <b>append()</b>.</span></li>
                        <li className="flex items-center space-x-3"><div className="w-2 h-2 rounded-full bg-python-yellow" /><span>Remove the 2nd number using <b>pop()</b>.</span></li>
                        <li className="flex items-center space-x-3"><div className="w-2 h-2 rounded-full bg-python-yellow" /><span>Sort the entire list.</span></li>
                    </ul>
                </div>
                <div className="code-block p-8 text-xl flex items-center">
                    <pre className="text-left w-full h-full text-gray-500">
                        {`# Your code here...
nums = [?, ?, ?, ?, ?]
nums.`}<span className="text-python-yellow">append</span>(...)
                        {`nums.`}<span className="text-python-yellow">pop</span>(1)
                        {`nums.`}<span className="text-python-yellow">sort</span>()
                        {`print(nums)`}
                    </pre>
                </div>
            </div>
        </div>
    );
};

// --- App Container ---

function Episode8() {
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

export default Episode8;
