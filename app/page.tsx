"use client";

import anime from "animejs";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import FloatingBalloons from "../components/FloatingBalloons";
import InteractiveCake from "../components/InteractiveCake";

// --- The Memory Data ---
const memories = [
    // 1. MEMORY LANE IS NOW FIRST (Moved from index 1 to index 0)
    {
        id: 2,
        type: "multi",
        mediaPath: "",
        title: "Memory Lane",
        caption: "So many good times.",
        bgColor: "#FCE4EC",
        rotation: "0deg",
        items: [
            { id: "2-a", type: "video", mediaPath: "/assets/video_2026-07-01_20-51-02.mp4", rotation: "2deg" },
            {
                id: "2-b",
                type: "image",
                mediaPath:
                    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop",
                rotation: "-3deg",
            },
            {
                id: "2-c",
                type: "image",
                mediaPath:
                    "https://images.unsplash.com/photo-1533174000220-db6fce47072c?q=80&w=800&auto=format&fit=crop",
                rotation: "1deg",
            },
        ],
        stickers: [
            { id: "sticker5", top: "8%", left: "8%", rotate: "10deg", emoji: "🎬" },
            { id: "sticker6", top: "12%", right: "10%", rotate: "-20deg", emoji: "💫" },
            { id: "sticker7", top: "88%", left: "6%", rotate: "14deg", emoji: "🍿" },
            { id: "sticker8", top: "82%", right: "8%", rotate: "-15deg", emoji: "⭐" },
        ],
    },
    // 2. CHAPTER 23 IS NOW SECOND (Moved from index 0 to index 1)
    {
        id: 1,
        type: "image",
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        decorativeImages: [
            {
                id: "dec-right",
                mediaPath: "/assets/images/20260702002743.png",
                position: "bottom-right",
                rotation: "-5deg",
            },
            {
                id: "dec-left",
                mediaPath: "/assets/images/20260702010703.png",
                position: "bottom-left",
                rotation: "-25deg",
            },
        ],
        title: "Chapter 23",
        caption: "Welcome to your new beginning.",
        bgColor: "#FFF0F2",
        rotation: "-3deg",
        stickers: [
            { id: "sticker1", top: "12%", left: "6%", rotate: "-12deg", emoji: "✨" },
            { id: "sticker2", top: "15%", right: "8%", rotate: "15deg", emoji: "🎉" },
            { id: "sticker3", top: "75%", left: "8%", rotate: "-18deg", emoji: "🌸" },
            { id: "sticker4", top: "70%", right: "6%", rotate: "22deg", emoji: "💌" },
        ],
        items: [],
    },
    // 3. THE GIFT BOX
    {
        id: "gift-box",
        type: "giftbox",
        mediaPath: "",
        title: "A Special Gift",
        caption: "Tap to open your surprise!",
        bgColor: "#E8F4F8",
        rotation: "0deg",
        stickers: [
            { id: "sticker-g1", top: "15%", left: "10%", rotate: "-15deg", emoji: "🎀" },
            { id: "sticker-g2", top: "75%", right: "12%", rotate: "20deg", emoji: "🎈" },
        ],
        items: [],
    },
    // 4. COFFEE RUNS
    {
        id: 3,
        type: "image",
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        title: "Coffee Runs",
        caption: "Fueling our endless conversations.",
        bgColor: "#F8BBD0",
        rotation: "-2deg",
        stickers: [
            { id: "sticker9", top: "14%", left: "8%", rotate: "-25deg", emoji: "☕" },
            { id: "sticker10", top: "18%", right: "6%", rotate: "18deg", emoji: "🤎" },
            { id: "sticker11", top: "74%", left: "10%", rotate: "-15deg", emoji: "🌿" },
            { id: "sticker12", top: "78%", right: "8%", rotate: "12deg", emoji: "🥐" },
        ],
        items: [],
    },
    // 5. TO MANY MORE
    {
        id: 4,
        type: "image",
        mediaPath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        title: "To Many More",
        caption: "Cheers to everything ahead of us.",
        bgColor: "#F48FB1",
        rotation: "3deg",
        stickers: [
            { id: "sticker13", top: "12%", left: "6%", rotate: "15deg", emoji: "🥂" },
            { id: "sticker14", top: "10%", right: "8%", rotate: "-12deg", emoji: "🌟" },
            { id: "sticker15", top: "75%", left: "8%", rotate: "20deg", emoji: "🚀" },
            { id: "sticker16", top: "70%", right: "6%", rotate: "-18deg", emoji: "💖" },
        ],
        items: [],
    },
];

// --- Custom Text Animations ---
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
                visible: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: delay } },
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

export default function Home() {
    const [currentPhase, setCurrentPhase] = useState<1 | 2 | 3>(1);
    const [memoryIndex, setMemoryIndex] = useState(0);
    const [showBirthdayText, setShowBirthdayText] = useState(false);
    const [isGiftOpening, setIsGiftOpening] = useState(false);

    const polaroidRef = useRef<HTMLDivElement>(null);
    const currentMemory = memories[memoryIndex];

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
                const duration = 3500;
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

            setTimeout(() => setShowBirthdayText(true), 1500);
            setTimeout(() => setShowBirthdayText(false), 5000);
            const timer = setTimeout(() => setCurrentPhase(3), 6200);

            return () => clearTimeout(timer);
        }
    }, [currentPhase]);

    const handleBlowOut = () => setCurrentPhase(2);

    const handleNextMemory = () => {
        if (polaroidRef.current && currentMemory.type !== "giftbox") {
            anime({ targets: polaroidRef.current, scale: [0.95, 1], duration: 400, easing: "easeOutElastic(1, .8)" });
        }
        if (memoryIndex < memories.length - 1) {
            document.getElementById("memory-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" });
            setMemoryIndex(prev => prev + 1);
        }
    };

    const handlePrevMemory = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (memoryIndex > 0) {
            if (polaroidRef.current && currentMemory.type !== "giftbox") {
                anime({
                    targets: polaroidRef.current,
                    rotateZ: [parseFloat(currentMemory.rotation ?? "0") - 5, parseFloat(currentMemory.rotation ?? "0")],
                    duration: 400,
                    easing: "easeOutQuad",
                });
            }
            document.getElementById("memory-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" });
            setMemoryIndex(prev => prev - 1);
        }
    };

    const isLastMemory = memoryIndex === memories.length - 1;

    return (
        <main
            className="relative w-full h-[100dvh] overflow-hidden transition-colors duration-1000"
            style={{
                backgroundColor:
                    currentPhase === 1 ? "#FFF0F2" : currentPhase === 3 ? currentMemory.bgColor : undefined,
            }}
        >
            {/* PHASE 1 */}
            {currentPhase === 1 && (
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
                </div>
            )}

            {/* PHASE 2 */}
            {currentPhase === 2 && (
                <>
                    <div id="flash-overlay" className="absolute inset-0 bg-[#12121F] z-50 pointer-events-none" />
                    <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none px-4">
                        <AnimatePresence>
                            {showBirthdayText && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="text-center"
                                >
                                    <AnimatedTypewriter
                                        text="Happy Birthday!"
                                        className="font-dancing text-[5rem] md:text-[8rem] text-[#2D2323] drop-shadow-xl"
                                        style={{ fontFamily: "var(--font-dancing)", lineHeight: "1.2" }}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </>
            )}

            {/* PHASE 3 */}
            {currentPhase === 3 && (
                <>
                    {/* NAVIGATION HINT (Fixed at top) */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
                        className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                    >
                        <span
                            className="bg-white/60 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/60 text-[#2D2323]/80 text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold animate-pulse"
                            style={{ fontFamily: "var(--font-quicksand)" }}
                        >
                            {currentMemory.type === "giftbox" ? "Tap Gift to Open" : "Tap Photo for Next"}
                        </span>
                    </motion.div>

                    {/* FOREGROUND FIXED LAYER: Stickers sit ABOVE the scrapbook (z-30) */}
                    <div className="absolute inset-0 pointer-events-none z-30">
                        {currentMemory.stickers.map((sticker, i) => (
                            <motion.div
                                key={`${currentMemory.id}-${sticker.id}`}
                                className="absolute flex items-center justify-center select-none"
                                style={{ top: sticker.top, left: sticker.left, right: sticker.right }}
                                initial={{ opacity: 0, scale: 0, rotate: parseFloat(sticker.rotate) - 30 }}
                                animate={{ opacity: 1, scale: 1, rotate: parseFloat(sticker.rotate), y: [0, -10, 0] }}
                                transition={{
                                    opacity: { duration: 0.5, ease: "easeOut" },
                                    scale: { type: "spring", bounce: 0.5, duration: 0.8 },
                                    y: { duration: 3 + (i % 2), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                }}
                            >
                                <div className="text-4xl md:text-6xl cursor-default pointer-events-auto hover:scale-110 transition-transform drop-shadow-lg">
                                    {sticker.emoji}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* FOREGROUND SCROLL LAYER (z-10) */}
                    <div
                        id="memory-scroll-container"
                        className="absolute inset-0 overflow-y-auto overflow-x-hidden z-10 animate-in fade-in duration-1000 custom-scrollbar"
                    >
                        <div className="min-h-full w-full flex flex-col items-center justify-center py-20 px-4 md:px-12">
                            {/* --- THE GIFT BOX RENDERER --- */}
                            {currentMemory.type === "giftbox" ? (
                                <div className="relative z-10 flex flex-col items-center justify-center min-h-[50vh] w-full">
                                    <motion.div
                                        onClick={() => {
                                            if (isGiftOpening) return;
                                            setIsGiftOpening(true);

                                            confetti({
                                                particleCount: 150,
                                                spread: 100,
                                                origin: { y: 0.4 },
                                                colors: ["#FFB7B2", "#FFE194", "#FFF5F5", "#FFC0CB"],
                                                zIndex: 9999,
                                            });

                                            setTimeout(() => {
                                                handleNextMemory();
                                                setIsGiftOpening(false);
                                            }, 1200);
                                        }}
                                        className="relative flex flex-col items-center justify-center cursor-pointer group"
                                        animate={
                                            isGiftOpening
                                                ? { scale: [1, 1.2, 0], rotate: [0, -10, 10, -10, 0] }
                                                : { scale: 1, rotate: 0 }
                                        }
                                        transition={
                                            isGiftOpening ? { duration: 0.8, ease: "easeInOut" } : { duration: 0 }
                                        }
                                    >
                                        <span className="text-[120px] md:text-[160px] drop-shadow-2xl group-hover:scale-110 transition-transform duration-300">
                                            🎁
                                        </span>

                                        {!isGiftOpening && (
                                            <div
                                                className="mt-6 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-lg border border-white/50 text-[#2D2323] text-sm uppercase tracking-widest font-bold animate-pulse"
                                                style={{ fontFamily: "var(--font-quicksand)" }}
                                            >
                                                Tap to Open
                                            </div>
                                        )}
                                    </motion.div>
                                </div>
                            ) : currentMemory.type === "multi" ? (
                                /* --- THE MULTI CLICKABLE POLAROID --- */
                                <div
                                    ref={polaroidRef}
                                    onClick={handleNextMemory}
                                    className="relative z-10 flex flex-col md:flex-row items-center justify-center md:flex-wrap lg:flex-nowrap md:gap-6 lg:gap-10 mb-6 cursor-pointer group select-none w-full max-w-7xl mt-8 md:mt-12"
                                >
                                    {currentMemory.items?.map((item, idx) => (
                                        <div
                                            key={item.id}
                                            className={`relative bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-500 w-64 md:w-72 lg:w-80 flex-shrink-0 ${idx > 0 ? "-mt-12 md:mt-0" : ""}`}
                                            style={{ transform: `rotate(${item.rotation})`, zIndex: idx }}
                                        >
                                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-white/40 backdrop-blur-md border border-white/50 shadow-sm transform rotate-2 z-20" />
                                            <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 relative">
                                                {item.type === "video" ? (
                                                    <video
                                                        src={item.mediaPath}
                                                        autoPlay
                                                        loop
                                                        muted
                                                        playsInline
                                                        className="w-full h-full object-cover animate-in fade-in duration-500"
                                                        style={{ backgroundColor: "#FFB7B2" }}
                                                    />
                                                ) : (
                                                    <img
                                                        src={item.mediaPath}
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
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                /* --- THE STANDARD SINGLE POLAROID --- */
                                <div
                                    ref={polaroidRef}
                                    onClick={handleNextMemory}
                                    className="relative z-10 w-64 md:w-80 lg:w-96 bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-500 mb-6 cursor-pointer group select-none mt-8 md:mt-12"
                                    style={{ transform: `rotate(${currentMemory.rotation})` }}
                                >
                                    {/* --- THE BACKGROUND DRAWINGS --- */}
                                    {currentMemory.decorativeImages?.map(img => (
                                        <img
                                            key={img.id}
                                            src={img.mediaPath}
                                            alt="Decorative Background"
                                            className={`absolute w-32 md:w-48 z-[-1] pointer-events-none transition-transform duration-500 group-hover:scale-105 ${
                                                img.position === "bottom-right"
                                                    ? "-bottom-16 -right-20 md:-bottom-24 md:-right-32"
                                                    : "-bottom-16 -left-20 md:-bottom-24 md:-left-32"
                                            }`}
                                            style={{ transform: `rotate(${img.rotation})` }}
                                        />
                                    ))}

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
                                </div>
                            )}

                            {/* Title and Caption Text Block */}
                            <div className="h-24 flex flex-col items-center justify-start z-10 w-full px-6 text-center mt-8">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={`text-block-${currentMemory.id}`}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                        className="flex flex-col items-center w-full"
                                    >
                                        <h1
                                            className="text-4xl md:text-6xl text-[#2D2323] mb-1 drop-shadow-sm"
                                            style={{ fontFamily: "var(--font-dancing)" }}
                                        >
                                            {currentMemory.title}
                                        </h1>
                                        <AnimatedTypewriter
                                            text={currentMemory.caption}
                                            delay={0.3}
                                            className="text-[#2D2323]/70 text-[11px] md:text-sm tracking-[0.2em] uppercase mt-2 h-6"
                                            style={{ fontFamily: "var(--font-quicksand)" }}
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Previous Button */}
                            <div className="h-10 mt-6 relative z-20 flex items-center justify-center">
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
                    </div>

                    {/* TOP FIXED OVERLAY: Balloons floating above everything else */}
                    {memoryIndex === 1 && (
                        <div className="absolute inset-0 pointer-events-none z-50">
                            <FloatingBalloons />
                        </div>
                    )}
                </>
            )}
        </main>
    );
}
