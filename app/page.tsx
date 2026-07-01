"use client";

import anime from "animejs";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import FloatingBalloons from "../components/FloatingBalloons";
import InteractiveCake from "../components/InteractiveCake";

// --- The Memory Data ---
const memories = [
    {
        id: 1,
        type: "image",
        // Example photo
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        title: "Happy Birthday!",
        caption: "Welcome to your 23rd chapter.",
        note: "23 ✨",
        bgColor: "#FFF0F2",
        rotation: "-3deg",
        stickers: [
            { id: "sticker1", top: "10%", left: "4%", rotate: "-12deg" },
            { id: "sticker2", top: "8%", right: "5%", rotate: "15deg" },
            { id: "sticker3", top: "45%", left: "2%", rotate: "-8deg" },
            { id: "sticker4", top: "42%", right: "1%", rotate: "22deg" },
        ],
    },
    {
        id: 2,
        type: "video",
        // Example video
        mediaPath: "/assets/video_2026-07-01_20-51-02.mp4",
        title: "",
        caption: "",
        note: "",
        bgColor: "#FCE4EC",
        rotation: "2deg",
        stickers: [
            { id: "sticker5", top: "15%", left: "6%", rotate: "10deg" },
            { id: "sticker6", top: "5%", right: "8%", rotate: "-20deg" },
            { id: "sticker7", top: "50%", left: "4%", rotate: "14deg" },
            { id: "sticker8", top: "38%", right: "5%", rotate: "-15deg" },
        ],
    },
    {
        id: 3,
        type: "image",
        // Example photo
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        title: "Coffee Runs",
        caption: "Fueling our endless conversations.",
        note: "Always iced ☕",
        bgColor: "#F8BBD0",
        rotation: "-2deg",
        stickers: [
            { id: "sticker9", top: "8%", left: "8%", rotate: "-25deg" },
            { id: "sticker10", top: "12%", right: "2%", rotate: "18deg" },
            { id: "sticker11", top: "40%", left: "5%", rotate: "-5deg" },
            { id: "sticker12", top: "48%", right: "6%", rotate: "12deg" },
        ],
    },
    {
        id: 4,
        type: "image",
        // Example photo
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        title: "To Many More",
        caption: "Cheers to everything ahead of us.",
        note: "Forever & Always 💖",
        bgColor: "#F48FB1",
        rotation: "3deg",
        stickers: [
            { id: "sticker13", top: "12%", left: "3%", rotate: "15deg" },
            { id: "sticker14", top: "7%", right: "6%", rotate: "-12deg" },
            { id: "sticker15", top: "48%", left: "6%", rotate: "20deg" },
            { id: "sticker16", top: "45%", right: "2%", rotate: "-18deg" },
        ],
    },
];

// --- Custom Text Animations ---

// 1. Typewriter Effect for the Captions (Letters appear one by one)
const AnimatedTypewriter = ({
    text,
    delay = 0,
    className,
    style,
}: {
    text: string;
    delay?: number;
    className?: string;
    style?: any;
}) => {
    const characters = Array.from(text);
    return (
        <motion.p
            className={className}
            style={style}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
                hidden: { opacity: 1 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.04, delayChildren: delay }, // 0.04s per letter
                },
            }}
        >
            {characters.map((char, index) => (
                <motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                    {char}
                </motion.span>
            ))}
        </motion.p>
    );
};

// 2. Handwriting Stagger Effect for the Polaroid Note (Words fade/scale in smoothly)
const AnimatedHandwriting = ({
    text,
    delay = 0,
    className,
    style,
}: {
    text: string;
    delay?: number;
    className?: string;
    style?: any;
}) => {
    const words = text.split(" ");
    return (
        <motion.div
            className={className}
            style={style}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
                hidden: { opacity: 1 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.2, delayChildren: delay },
                },
            }}
        >
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    className="inline-block mr-2"
                    variants={{
                        hidden: { opacity: 0, y: 5, scale: 0.9 },
                        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
};

export default function Home() {
    const [currentPhase, setCurrentPhase] = useState<1 | 2 | 3>(1);
    const [memoryIndex, setMemoryIndex] = useState(0);
    const polaroidRef = useRef<HTMLDivElement>(null);

    const currentMemory = memories[memoryIndex];

    // Phase 2 Orchestration
    useEffect(() => {
        if (currentPhase === 2) {
            anime({ targets: "#flash-overlay", opacity: [1, 0], duration: 1500, easing: "easeOutExpo", delay: 300 });
            anime({
                targets: "body",
                backgroundColor: ["#FFF0F2", memories[0].bgColor],
                duration: 2500,
                easing: "easeInOutQuad",
                delay: 300,
            });

            setTimeout(() => {
                const duration = 3000;
                const end = Date.now() + duration;
                const frame = () => {
                    confetti({
                        particleCount: 7,
                        angle: 60,
                        spread: 80,
                        origin: { x: 0, y: 0.8 },
                        colors: ["#FFB7B2", "#FFE194", "#FFF5F5", "#FFC0CB"],
                        zIndex: 9999,
                    });
                    confetti({
                        particleCount: 7,
                        angle: 120,
                        spread: 80,
                        origin: { x: 1, y: 0.8 },
                        colors: ["#FFB7B2", "#FFE194", "#FFF5F5", "#FFC0CB"],
                        zIndex: 9999,
                    });
                    if (Date.now() < end) requestAnimationFrame(frame);
                };
                frame();
            }, 300);

            const timer = setTimeout(() => setCurrentPhase(3), 4500);
            return () => clearTimeout(timer);
        }
    }, [currentPhase]);

    const handleBlowOut = () => setCurrentPhase(2);

    const handleNextMemory = () => {
        if (polaroidRef.current) {
            anime({ targets: polaroidRef.current, scale: [0.95, 1], duration: 400, easing: "easeOutElastic(1, .8)" });
        }
        if (memoryIndex < memories.length - 1) {
            setMemoryIndex(prev => prev + 1);
        }
    };

    const handlePrevMemory = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (memoryIndex > 0) {
            if (polaroidRef.current) {
                anime({
                    targets: polaroidRef.current,
                    rotateZ: [parseFloat(currentMemory.rotation) - 5, parseFloat(currentMemory.rotation)],
                    duration: 400,
                    easing: "easeOutQuad",
                });
            }
            setMemoryIndex(prev => prev - 1);
        }
    };

    const isLastMemory = memoryIndex === memories.length - 1;

    return (
        <main
            className="relative w-full h-[100dvh] overflow-hidden flex flex-col items-center transition-colors duration-1000"
            style={{
                backgroundColor:
                    currentPhase === 1 ? "#FFF0F2" : currentPhase === 3 ? currentMemory.bgColor : undefined,
            }}
        >
            {/* PHASE 1 & 2 */}
            {currentPhase <= 2 && (
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 transition-opacity duration-1000"
                    style={{ opacity: currentPhase === 1 ? 1 : 0, pointerEvents: currentPhase === 1 ? "auto" : "none" }}
                >
                    <h1
                        className="font-dancing text-5xl md:text-7xl text-[#2D2323] mb-12 opacity-90 animate-pulse drop-shadow-sm"
                        style={{ fontFamily: "var(--font-dancing)" }}
                    >
                        Make a wish...
                    </h1>
                    <div className="mb-12">
                        <InteractiveCake onBlowOut={handleBlowOut} />
                    </div>
                    <p
                        className="text-[#2D2323]/60 tracking-[0.2em] text-xs uppercase text-center max-w-[200px]"
                        style={{ fontFamily: "var(--font-quicksand)" }}
                    >
                        Tap and hold the cake to blow out the candles
                    </p>
                </div>
            )}

            {currentPhase === 2 && (
                <div id="flash-overlay" className="absolute inset-0 bg-[#12121F] z-50 pointer-events-none" />
            )}

            {/* PHASE 3: The Interactive Polaroid Stack */}
            {currentPhase === 3 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center animate-in fade-in duration-1000 z-10">
                    {memoryIndex === 0 && <FloatingBalloons />}

                    {/* THE STICKER LAYER */}
                    {currentMemory.stickers.map(sticker => (
                        <div
                            key={`${currentMemory.id}-${sticker.id}`}
                            className="absolute z-0 w-16 h-16 md:w-20 md:h-20 bg-white/40 border-2 border-dashed border-white/60 rounded-lg flex items-center justify-center backdrop-blur-sm shadow-sm animate-in zoom-in duration-500"
                            style={{
                                top: sticker.top,
                                left: sticker.left,
                                right: sticker.right,
                                transform: `rotate(${sticker.rotate})`,
                            }}
                        >
                            <span
                                className="text-[10px] md:text-xs text-[#2D2323]/50 font-bold"
                                style={{ fontFamily: "var(--font-quicksand)" }}
                            >
                                {sticker.id}
                            </span>
                        </div>
                    ))}

                    {/* THE CLICKABLE POLAROID */}
                    <div
                        ref={polaroidRef}
                        onClick={handleNextMemory}
                        className="relative z-10 w-64 md:w-80 lg:w-96 bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-500 mb-6 cursor-pointer group select-none"
                        style={{ transform: `rotate(${currentMemory.rotation})` }}
                    >
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-white/40 backdrop-blur-md border border-white/50 shadow-sm transform rotate-2 z-20" />

                        <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 relative">
                            {currentMemory.type === "video" ? (
                                <video
                                    key={currentMemory.id}
                                    src={currentMemory.mediaPath}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover animate-in fade-in duration-500"
                                    style={{ backgroundColor: "#FFB7B2" }}
                                />
                            ) : (
                                <img
                                    key={currentMemory.id}
                                    src={currentMemory.mediaPath}
                                    alt="Memory"
                                    className="w-full h-full object-cover animate-in fade-in duration-500"
                                    style={{ backgroundColor: "#FFB7B2" }}
                                />
                            )}

                            {!isLastMemory && (
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                    <span
                                        className="text-white opacity-0 group-hover:opacity-100 font-medium tracking-widest uppercase transition-opacity duration-300"
                                        style={{ fontFamily: "var(--font-quicksand)" }}
                                    >
                                        Next
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Handwritten Note utilizing the new Staggered Animation */}
                        <AnimatedHandwriting
                            key={`note-${currentMemory.id}`}
                            text={currentMemory.note}
                            delay={0.2} // Wait slightly before writing
                            className="absolute bottom-4 md:bottom-5 left-0 w-full text-center text-2xl md:text-3xl text-[#2D2323]"
                            style={{ fontFamily: "var(--font-dancing)" }}
                        />
                    </div>

                    {/* Title and Caption Text Block */}
                    <div className="h-24 flex flex-col items-center justify-start z-10 w-full px-6 text-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`text-block-${currentMemory.id}`}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="flex flex-col items-center w-full"
                            >
                                {/* Main Title - Standard Fade Up */}
                                <h1
                                    className="text-4xl md:text-6xl text-[#2D2323] mb-1 drop-shadow-sm"
                                    style={{ fontFamily: "var(--font-dancing)" }}
                                >
                                    {currentMemory.title}
                                </h1>

                                {/* Caption - New Typewriter Effect */}
                                <AnimatedTypewriter
                                    text={currentMemory.caption}
                                    delay={0.3} // Starts typing right after the title fades in
                                    className="text-[#2D2323]/70 text-[11px] md:text-sm tracking-[0.2em] uppercase mt-2 h-6"
                                    style={{ fontFamily: "var(--font-quicksand)" }}
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Previous Button */}
                    <div className="h-10 mt-2 relative z-20 flex items-center justify-center">
                        {memoryIndex > 0 && (
                            <button
                                onClick={handlePrevMemory}
                                className="text-xs uppercase tracking-widest text-[#2D2323]/50 hover:text-[#2D2323] transition-colors px-4 py-2 flex items-center gap-2 animate-in fade-in"
                                style={{ fontFamily: "var(--font-quicksand)" }}
                            >
                                <span>←</span> Previous
                            </button>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}
