import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Hash, Type, ToggleLeft, Activity, HelpCircle, CheckCircle2, AlertCircle, Database } from 'lucide-react';

// --- Episode 3 Slides Components ---

const Slide1 = () => (
    <div className="flex flex-col items-center justify-center h-full px-20 text-center">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="text-python-yellow font-bold tracking-widest uppercase text-sm mb-4 block">Episode 3</span>
            <h1 className="text-6xl font-black mb-6 leading-tight">
                Data Types in <span className="text-python-blue">Python</span>
            </h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-3xl text-gray-300"
            >
                Understanding Different Types of Data
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-python-yellow/80 font-medium mt-4"
            >
                വിവരങ്ങൾ വിവിധ തരത്തിലുള്ളവയാണ്
            </motion.p>
        </motion.div>
    </div>
);

const Slide2 = () => {
    const cards = [
        { label: "Number", value: "25", type: "Integer", icon: <Hash className="w-8 h-8" />, color: "#3776AB" },
        { label: "Decimal", value: "98.6", type: "Float", icon: <Activity className="w-8 h-8" />, color: "#4ade80" },
        { label: "Text", value: '"Hello"', type: "String", icon: <Type className="w-8 h-8" />, color: "#FFD43B" },
        { label: "True/False", value: "True", type: "Boolean", icon: <ToggleLeft className="w-8 h-8" />, color: "#f87171" },
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-center text-python-yellow">Real Life Example: Common Data</h2>
            <div className="grid grid-cols-4 gap-8 w-full max-w-5xl">
                {cards.map((card, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.4, duration: 0.5 }}
                        className="glass-card flex flex-col items-center p-8 border-t-4"
                        style={{ borderTopColor: card.color }}
                    >
                        <div className="mb-4" style={{ color: card.color }}>{card.icon}</div>
                        <span className="text-xs uppercase font-bold text-gray-500 mb-2 tracking-widest">{card.label}</span>
                        <div className="text-3xl font-mono font-bold mb-2">{card.value}</div>
                    </motion.div>
                ))}
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-16 text-2xl text-gray-300 font-medium text-center"
            >
                "Different kinds of information need different storage types."
            </motion.p>
        </div>
    );
};

const Slide3 = () => {
    const [typed, setTyped] = useState("");
    const code = "age = 18\nmark = 95";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTyped(code.slice(0, i));
            i++;
            if (i > code.length) clearInterval(interval);
        }, 80);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Integer (int)</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl min-h-[160px]">
                        <pre>{typed}<span className="inline-block w-1 h-8 bg-python-blue animate-pulse ml-1" /></pre>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                        className="bg-black/40 p-6 rounded-xl border border-white/10"
                    >
                        <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-2">Check Type:</p>
                        <p className="text-2xl font-mono text-python-blue">print(type(age))</p>
                        <p className="text-xl text-green-400 mt-2 font-mono">Output: &lt;class 'int'&gt;</p>
                    </motion.div>
                </div>
                <div className="space-y-6 flex flex-col justify-center">
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 2 }}
                        className="flex items-start space-x-4"
                    >
                        <CheckCircle2 className="text-python-blue mt-1" />
                        <p className="text-2xl text-gray-300">Whole numbers only</p>
                    </motion.div>
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 2.3 }}
                        className="flex items-start space-x-4"
                    >
                        <AlertCircle className="text-red-400 mt-1" />
                        <p className="text-2xl text-gray-300">No decimals allowed</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide4 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">Float</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl">
                        <pre className="text-python-blue">temperature = 98.6</pre>
                        <pre className="text-python-blue">price = 99.99</pre>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="bg-black/40 p-6 rounded-xl border border-white/10"
                    >
                        <p className="text-2xl font-mono text-python-blue">print(type(temperature))</p>
                        <p className="text-xl text-green-400 mt-1 font-mono">Output: &lt;class 'float'&gt;</p>
                    </motion.div>
                </div>
                <div className="flex flex-col justify-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="glass-card p-8 border-python-blue/30"
                    >
                        <h3 className="text-3xl font-bold mb-4 text-python-blue">Float Point</h3>
                        <p className="text-2xl text-gray-300">Numbers with <span className="text-python-yellow">decimal points</span>.</p>
                        <div className="mt-6 text-4xl font-mono text-center">98<span className="text-red-500 animate-pulse">.</span>6</div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide5 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-8 text-python-yellow self-start ml-20">String (str)</h2>
            <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
                <div className="space-y-6">
                    <div className="code-block p-10 text-3xl">
                        <pre className="text-python-yellow">name = "Arun"</pre>
                        <pre className="text-python-yellow">city = 'Kochi'</pre>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 }}
                        className="p-6 rounded-xl border-2 border-dashed border-red-500/30 bg-red-900/10"
                    >
                        <p className="text-xs text-red-400 font-bold uppercase tracking-widest mb-2">Wrong Example:</p>
                        <pre className="text-2xl font-mono text-red-500 line-through">name = Arun</pre>
                        <p className="text-sm text-red-400 mt-2 italic">Error: Name 'Arun' is not defined</p>
                    </motion.div>
                </div>
                <div className="flex flex-col justify-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="glass-card p-6"
                    >
                        <p className="text-2xl text-gray-300 leading-relaxed">
                            Text must be inside <span className="text-python-yellow font-bold">quotes</span>.
                        </p>
                        <div className="flex justify-center mt-4 space-x-8 text-4xl text-python-yellow">
                            <span>" "</span>
                            <span>' '</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const Slide6 = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Boolean (bool)</h2>
            <div className="grid grid-cols-2 gap-20 w-full max-w-4xl">
                <div className="space-y-6 flex flex-col justify-center">
                    <div className="code-block p-10 text-4xl">
                        <pre className="text-blue-400">is_student = True</pre>
                        <pre className="text-blue-400">is_logged = False</pre>
                    </div>
                </div>
                <div className="grid grid-rows-2 gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center justify-center glass-card bg-green-500/10 border-green-500/30"
                    >
                        <div className="text-5xl font-black text-green-400">True</div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex items-center justify-center glass-card bg-red-500/10 border-red-500/30"
                    >
                        <div className="text-5xl font-black text-red-400">False</div>
                    </motion.div>
                </div>
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-12 text-2xl text-gray-400 italic"
            >
                "Used for logical conditions and decision making."
            </motion.p>
        </div>
    );
};

const Slide7 = () => {
    const [step, setStep] = useState(0);
    const steps = [
        { code: "age = 18\nprint(type(age))", output: "<class 'int'>" },
        { code: 'name = "Arun"\nprint(type(name))', output: "<class 'str'>" }
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20">
            <h2 className="text-4xl font-bold mb-12 text-python-yellow">Discovery: Using type()</h2>
            <div className="w-full max-w-3xl space-y-8">
                {steps.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 1.5 }}
                        className="grid grid-cols-2 gap-6 items-center"
                    >
                        <div className="code-block p-6 text-2xl">
                            <pre>{item.code}</pre>
                        </div>
                        <div className="bg-black/80 p-6 rounded-xl border-l-4 border-python-blue font-mono">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Result</p>
                            <p className="text-xl text-white">{item.output}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const Slide8 = () => {
    const tasks = [
        { var: "score = 87", type: "Integer" },
        { var: "height = 5.9", type: "Float" },
        { var: 'college = "MG College"', type: "String" },
        { var: "passed = True", type: "Boolean" },
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full px-20 text-center">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mb-12"
            >
                <HelpCircle className="w-20 h-20 text-python-yellow mx-auto mb-4" />
                <h2 className="text-4xl font-bold text-python-yellow">Mini Practice</h2>
                <p className="text-xl text-gray-400 mt-2">What is the type of each variable?</p>
            </motion.div>

            <div className="grid grid-cols-2 gap-8 w-full max-w-4xl">
                {tasks.map((task, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 + idx * 0.5 }}
                        className="glass-card p-6 flex items-center justify-between"
                    >
                        <code className="text-2xl font-mono text-python-blue">{task.var}</code>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 4 + idx * 0.3 }}
                            className="bg-python-yellow/20 text-python-yellow px-4 py-1 rounded text-sm font-bold border border-python-yellow/30"
                        >
                            {task.type}
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

// --- App Container ---

function Episode3() {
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
        <div className="h-full w-full flex flex-col">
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

export default Episode3;
