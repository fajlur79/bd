"use client";

import anime from "animejs";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import FloatingBalloons from "../components/FloatingBalloons";
import InteractiveCake from "../components/InteractiveCake";

type MemoryItem = {
    id: string | number;
    type: "video" | "image";
    mediaPath: string;
    rotation?: string;
};

type Memory = {
    id: string | number;
    type: "image" | "video" | "multi" | "giftbox";
    mediaPath: string;
    title: string;
    caption: string;
    bgColor: string;
    rotation?: string;
    decorativeImages?: {
        id: string;
        mediaPath: string;
        position: "bottom-right" | "bottom-left";
        rotation: string;
    }[];
    stickers: {
        id: string;
        top: string;
        left?: string;
        right?: string;
        rotate: string;
        emoji: string;
    }[];
    items?: MemoryItem[];
};

const memories: Memory[] = [
    {
        id: "2-a",
        type: "image",
        mediaPath: "/assets/sticker5.gif",
        title: "yayyy........",
        caption: "",
        bgColor: "#FFF3E0",
        rotation: "2deg",
        stickers: [
            { id: "sticker5", top: "8%", left: "8%", rotate: "10deg", emoji: "🎬" },
            { id: "sticker6", top: "12%", right: "10%", rotate: "-20deg", emoji: "💫" },
        ],
        items: [],
    },
    {
        id: "2-b",
        type: "video",
        mediaPath: "/assets/video_2026-07-01_20-51-02.mp4",
        title: "Le paglu Dance Dance 😂",
        caption: ".",
        bgColor: "#FFF3E0",
        rotation: "3deg",
        stickers: [{ id: "sticker7", top: "88%", left: "6%", rotate: "14deg", emoji: "🍿" }],
        items: [],
    },
    {
        id: "2-c",
        type: "video",
        mediaPath: "/assets/video_2026-07-01_20-51-37.mp4",
        title: "👻👻👻👻👻",
        caption: "",
        bgColor: "#FFF3E0",
        rotation: "1deg",
        stickers: [{ id: "sticker8", top: "82%", right: "8%", rotate: "-15deg", emoji: "⭐" }],
        items: [],
    },
    {
        id: 1,
        type: "image",
        mediaPath: "/assets/images/photo_2026-07-06_16-17-34.jpg",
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
        title: "Happy Birthday!!!",
        caption: "Very very Happy Birthday to my dearest bestfriend....\nHope you have a great day!",
        bgColor: "#FCE4EC",
        rotation: "-3deg",
        stickers: [
            { id: "sticker1", top: "12%", left: "6%", rotate: "-12deg", emoji: "✨" },
            { id: "sticker2", top: "15%", right: "8%", rotate: "15deg", emoji: "🎉" },
            { id: "sticker3", top: "65%", left: "8%", rotate: "-18deg", emoji: "🌸" },
            { id: "sticker4", top: "70%", right: "6%", rotate: "22deg", emoji: "💌" },
        ],
        items: [],
    },
    {
        id: "gift-box",
        type: "giftbox",
        mediaPath: "",
        title: "Your Birthday Gift",
        caption: "",
        bgColor: "#E8F4F8",
        rotation: "0deg",
        stickers: [
            { id: "sticker-g1", top: "15%", left: "10%", rotate: "-15deg", emoji: "🎀" },
            { id: "sticker-g2", top: "75%", right: "12%", rotate: "20deg", emoji: "🎈" },
        ],
        items: [],
    },
    {
        id: 3,
        type: "image",
        mediaPath: "/assets/images/photo_2026-07-06_16-17-15.jpg",
        title: "Here's a little gift 🎁",
        caption:
            "I know it's not much of  a gift but amar gal khawar kono icche nei.\nToke kichu dile to abar tor mood kharab hoye jai.\ntai etai gift 😁\nYeah it's incomplete but I couldn't draw your face 🥲😭 R mniteo tor chehara draw korle puro photo tai kharap hoye jeto 😂😂😜🤪.\nJust kidding😁😁😁... It was a joke.\nI hope you like this gift😇",
        bgColor: "#efe5eb",
        rotation: "-2deg",
        stickers: [
            { id: "sticker9", top: "14%", left: "8%", rotate: "-25deg", emoji: "🌿" },
            { id: "sticker10", top: "18%", right: "6%", rotate: "18deg", emoji: "🥐" },
            { id: "sticker11", top: "74%", left: "10%", rotate: "-15deg", emoji: "" },
            { id: "sticker12", top: "78%", right: "8%", rotate: "12deg", emoji: "" },
        ],
        items: [],
    },
    {
        id: 4,
        type: "image",
        mediaPath: "/assets/images/photo_2026-07-04_16-46-07.jpg",
        title: "🥴🥴🥱",
        caption:
            "Onek holo R ki dekhbi 😮‍💨. Ta ta 👋👋👋\nI could be more creative but time e pachillam na 😵‍💫😵‍💫 \n& Toke bestfriend bola te jodi offend hoye thakis to Sorry!!. I don't know what to call you anymore so I addressed you how I always do , please don't be mad. And also sorry for my bad communication skills 😭\nBut to me you are always very special.\nso I tried to make your birthday a little special jodio ami jani na toke valo lagbe naki amar opor aro rege jabi.Anyways\nEnjoy your day 😸😸",
        bgColor: "#E3F2FD",
        rotation: "3deg",
        stickers: [
            { id: "sticker13", top: "12%", left: "6%", rotate: "15deg", emoji: "" },
            { id: "sticker14", top: "10%", right: "8%", rotate: "-12deg", emoji: "" },
            { id: "sticker15", top: "75%", left: "8%", rotate: "20deg", emoji: "" },
            { id: "sticker16", top: "70%", right: "6%", rotate: "-18deg", emoji: "" },
        ],
        items: [],
    },
];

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
            {characters.map((char, index) =>
                char === "\n" ? (
                    <br key={index} />
                ) : (
                    <motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                        {char}
                    </motion.span>
                ),
            )}
        </motion.p>
    );
};

export default function Home() {
    const [currentPhase, setCurrentPhase] = useState<1 | 2 | 3>(1);
    const [memoryIndex, setMemoryIndex] = useState(0);
    const [showBirthdayText, setShowBirthdayText] = useState(false);
    const [isGiftOpening, setIsGiftOpening] = useState(false);
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [transitionText, setTransitionText] = useState("");

    // --- NEW: Global Assets Load Tracker ---
    const [loadedAssets, setLoadedAssets] = useState<Record<string, boolean>>({});

    const handleAssetLoad = (path: string) => {
        setLoadedAssets(prev => {
            if (prev[path]) return prev; // Avoid unnecessary re-renders
            return { ...prev, [path]: true };
        });
    };

    const polaroidRef = useRef<HTMLDivElement>(null);
    const currentMemory = memories[memoryIndex];
    const buttonAppearanceDelay = 0.3 + (currentMemory.caption?.length || 0) * 0.04 + 0.2;

    // Evaluate instantly if the current memory's assets are successfully preloaded
    const isAssetLoaded = useMemo(() => {
        if (currentMemory.type === "giftbox") return true;

        let mainReady = false;
        if (currentMemory.type === "multi") {
            mainReady = currentMemory.items?.every(item => loadedAssets[item.mediaPath]) ?? false;
        } else {
            mainReady = !!loadedAssets[currentMemory.mediaPath];
        }

        const decsReady = currentMemory.decorativeImages?.every(dec => loadedAssets[dec.mediaPath]) ?? true;

        return mainReady && decsReady;
    }, [currentMemory, loadedAssets]);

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
        if (isTransitioning || !isAssetLoaded) return; // Prevent navigation if assets haven't loaded yet

        if (memoryIndex < memories.length - 1) {
            const nextIndex = memoryIndex + 1;
            const nextMemory = memories[nextIndex];

            if (nextMemory.id === 1) {
                setIsTransitioning(true);
                setTransitionText("Ready for the main event?");

                setTimeout(() => setTransitionText("3..."), 1500);
                setTimeout(() => setTransitionText("2..."), 2300);
                setTimeout(() => setTransitionText("1..."), 3100);

                setTimeout(() => {
                    setMemoryIndex(nextIndex);
                    document.getElementById("memory-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" });

                    confetti({
                        particleCount: 150,
                        spread: 100,
                        origin: { y: 0.5 },
                        colors: ["#FFB7B2", "#FFE194", "#FFF5F5", "#FFC0CB"],
                        zIndex: 9999,
                    });
                }, 3900);

                setTimeout(() => {
                    setIsTransitioning(false);
                }, 4400);

                return;
            }
        }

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
        if (!isAssetLoaded) return;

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
            {/* --- GLOBAL HIDDEN PRELOADER --- */}
            {/* Starts downloading Next.js optimized images immediately on visit */}
            <div className="absolute top-0 left-0 w-[1px] h-[1px] overflow-hidden opacity-0 pointer-events-none z-[-1]">
                {memories.map(memory => (
                    <React.Fragment key={`preload-mem-${memory.id}`}>
                        {/* Main Image/Video */}
                        {memory.type === "image" && memory.mediaPath && (
                            <div className="relative w-full h-full">
                                <Image
                                    src={memory.mediaPath}
                                    alt="preload"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority
                                    unoptimized={memory.mediaPath.endsWith(".gif")}
                                    onLoad={() => handleAssetLoad(memory.mediaPath)}
                                />
                            </div>
                        )}
                        {memory.type === "video" && memory.mediaPath && (
                            <video
                                src={memory.mediaPath}
                                preload="auto"
                                muted
                                playsInline
                                onLoadedData={() => handleAssetLoad(memory.mediaPath)}
                            />
                        )}

                        {/* Decorative Images */}
                        {memory.decorativeImages?.map(dec => (
                            <Image
                                key={`preload-dec-${dec.id}`}
                                src={dec.mediaPath}
                                alt="preload"
                                width={200}
                                height={200}
                                priority
                                onLoad={() => handleAssetLoad(dec.mediaPath)}
                            />
                        ))}

                        {/* Multi Items */}
                        {memory.type === "multi" &&
                            memory.items?.map(item => (
                                <React.Fragment key={`preload-item-${item.id}`}>
                                    {item.type === "image" ? (
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={item.mediaPath}
                                                alt="preload"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                                priority
                                                unoptimized={item.mediaPath.endsWith(".gif")}
                                                onLoad={() => handleAssetLoad(item.mediaPath)}
                                            />
                                        </div>
                                    ) : (
                                        <video
                                            src={item.mediaPath}
                                            preload="auto"
                                            muted
                                            playsInline
                                            onLoadedData={() => handleAssetLoad(item.mediaPath)}
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                    </React.Fragment>
                ))}
            </div>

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
                                        text="Happy Birthday!! 🎉 🎉🥳"
                                        className="font-dancing text-[5rem] md:text-[8rem] text-[#2D2323] drop-shadow-xl"
                                        style={{ fontFamily: "var(--font-dancing)", lineHeight: "1.2" }}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </>
            )}

            {currentPhase === 3 && (
                <>
                    <AnimatePresence>
                        {isTransitioning && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    backgroundColor: [
                                        "rgba(255, 183, 178, 0.95)",
                                        "rgba(238, 219, 171, 0.95)",
                                        "rgba(252, 228, 236, 0.95)",
                                        "rgba(238, 187, 183, 0.95)",
                                    ],
                                }}
                                exit={{ opacity: 0 }}
                                transition={{
                                    opacity: { duration: 0.4 },
                                    backgroundColor: { duration: 3, repeat: Infinity, ease: "linear" },
                                }}
                                className="fixed inset-0 z-[200] flex items-center justify-center backdrop-blur-xl"
                            >
                                <AnimatePresence mode="wait">
                                    <motion.h2
                                        key={transitionText}
                                        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                        exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                        className="text-[#2D2323] text-5xl md:text-7xl font-bold text-center px-4 tracking-widest drop-shadow-md"
                                        style={{
                                            fontFamily: transitionText.includes("Ready")
                                                ? "var(--font-dancing)"
                                                : "var(--font-quicksand)",
                                        }}
                                    >
                                        {transitionText}
                                    </motion.h2>
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {isAssetLoaded && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                                className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                            >
                                <span
                                    className="bg-white/60 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/60 text-[#2D2323]/80 text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold animate-pulse"
                                    style={{ fontFamily: "var(--font-quicksand)" }}
                                >
                                    {currentMemory.type === "giftbox"
                                        ? "Tap Gift to Open"
                                        : currentMemory.id === 3
                                          ? "Tap Photo to View"
                                          : currentMemory.id === 4
                                            ? "Last but not least"
                                            : "Tap Photo for Next"}
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="absolute inset-0 pointer-events-none z-30">
                        <AnimatePresence>
                            {isAssetLoaded &&
                                currentMemory.stickers.map((sticker, i) => (
                                    <motion.div
                                        key={`${currentMemory.id}-${sticker.id}`}
                                        className="absolute flex items-center justify-center select-none"
                                        style={{ top: sticker.top, left: sticker.left, right: sticker.right }}
                                        initial={{ opacity: 0, scale: 0, rotate: parseFloat(sticker.rotate) - 30 }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                            rotate: parseFloat(sticker.rotate),
                                            y: [0, -10, 0],
                                        }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{
                                            opacity: { duration: 0.5, ease: "easeOut" },
                                            scale: { type: "spring", bounce: 0.5, duration: 0.8 },
                                            y: {
                                                duration: 3 + (i % 2),
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: i * 0.2,
                                            },
                                        }}
                                    >
                                        <div className="text-4xl md:text-6xl cursor-default pointer-events-auto hover:scale-110 transition-transform drop-shadow-lg">
                                            {sticker.emoji}
                                        </div>
                                    </motion.div>
                                ))}
                        </AnimatePresence>
                    </div>

                    <div
                        id="memory-scroll-container"
                        className="absolute inset-0 overflow-y-auto overflow-x-hidden z-10 animate-in fade-in duration-1000 custom-scrollbar"
                    >
                        <div className="min-h-full w-full flex flex-col items-center justify-start pt-24 md:pt-32 pb-20 px-4 md:px-12">
                            <div className="w-full flex items-center justify-center min-h-[450px] md:min-h-[550px]">
                                {currentMemory.type === "giftbox" ? (
                                    <div className="relative z-10 flex flex-col items-center justify-center w-full">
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
                                    <div
                                        ref={polaroidRef}
                                        onClick={handleNextMemory}
                                        className="relative z-10 flex flex-col md:flex-row items-center justify-center md:flex-wrap lg:flex-nowrap md:gap-6 lg:gap-10 cursor-pointer group select-none w-full max-w-7xl"
                                    >
                                        {currentMemory.items?.map((item, idx) => (
                                            <div
                                                key={item.id}
                                                className={`relative bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-500 w-64 md:w-72 lg:w-80 flex-shrink-0 ${idx > 0 ? "-mt-12 md:mt-0" : ""}`}
                                                style={{ transform: `rotate(${item.rotation})`, zIndex: idx }}
                                            >
                                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-white/40 backdrop-blur-md border border-white/50 shadow-sm transform rotate-2 z-20" />
                                                <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 relative">
                                                    {/* SPINNER FOR MULTI ITEM */}
                                                    {!isAssetLoaded && (
                                                        <div className="absolute inset-0 z-30 flex items-center justify-center bg-gray-100">
                                                            <div className="w-8 h-8 border-4 border-[#2D2323]/20 border-t-[#2D2323]/60 rounded-full animate-spin" />
                                                        </div>
                                                    )}

                                                    {item.type === "video" ? (
                                                        <video
                                                            src={item.mediaPath}
                                                            autoPlay
                                                            loop
                                                            muted
                                                            playsInline
                                                            onLoadedData={() => handleAssetLoad(item.mediaPath)}
                                                            className={`w-full h-full object-cover transition-opacity duration-700 ${isAssetLoaded ? "opacity-100" : "opacity-0"}`}
                                                            style={{ backgroundColor: "#FFB7B2" }}
                                                        />
                                                    ) : (
                                                        <Image
                                                            src={item.mediaPath}
                                                            alt="Memory Item"
                                                            fill
                                                            sizes="(max-width: 768px) 100vw, 50vw"
                                                            priority
                                                            onLoad={() => handleAssetLoad(item.mediaPath)}
                                                            unoptimized={item.mediaPath.endsWith(".gif")}
                                                            className={`object-cover transition-opacity duration-700 ${isAssetLoaded ? "opacity-100" : "opacity-0"}`}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div
                                        ref={polaroidRef}
                                        onClick={() => {
                                            if (currentMemory.id === 3) {
                                                setIsViewerOpen(true);
                                            } else {
                                                handleNextMemory();
                                            }
                                        }}
                                        className="relative z-10 w-64 md:w-80 lg:w-96 bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.15)] transition-all duration-500 cursor-pointer group select-none"
                                        style={{ transform: `rotate(${currentMemory.rotation})` }}
                                    >
                                        {/* Decorative Background Images */}
                                        {currentMemory.decorativeImages?.map(img => (
                                            <Image
                                                key={img.id}
                                                src={img.mediaPath}
                                                alt="Decorative Background"
                                                width={200}
                                                height={200}
                                                onLoad={() => handleAssetLoad(img.mediaPath)}
                                                className={`absolute w-32 md:w-48 z-[-1] pointer-events-none transition-all duration-700 group-hover:scale-105 ${isAssetLoaded ? "opacity-100" : "opacity-0"} ${
                                                    img.position === "bottom-right"
                                                        ? "-bottom-16 -right-20 md:-bottom-24 md:-right-32"
                                                        : "-bottom-16 -left-20 md:-bottom-24 md:-left-32"
                                                }`}
                                                style={{ transform: `rotate(${img.rotation})` }}
                                            />
                                        ))}

                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-white/40 backdrop-blur-md border border-white/50 shadow-sm transform rotate-2 z-20" />

                                        <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 relative">
                                            {/* LOADING SPINNER */}
                                            {!isAssetLoaded && (
                                                <div className="absolute inset-0 z-30 flex items-center justify-center bg-gray-100">
                                                    <div className="w-10 h-10 border-4 border-[#2D2323]/20 border-t-[#2D2323]/60 rounded-full animate-spin" />
                                                </div>
                                            )}

                                            {currentMemory.type === "video" ? (
                                                <video
                                                    key={currentMemory.id}
                                                    src={currentMemory.mediaPath}
                                                    autoPlay
                                                    loop
                                                    muted
                                                    playsInline
                                                    onLoadedData={() => handleAssetLoad(currentMemory.mediaPath)}
                                                    className={`w-full h-full object-cover transition-opacity duration-700 ${isAssetLoaded ? "opacity-100" : "opacity-0"}`}
                                                    style={{ backgroundColor: "#FFB7B2" }}
                                                />
                                            ) : (
                                                <Image
                                                    key={currentMemory.id}
                                                    src={currentMemory.mediaPath}
                                                    alt="Memory"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    priority
                                                    onLoad={() => handleAssetLoad(currentMemory.mediaPath)}
                                                    unoptimized={currentMemory.mediaPath.endsWith(".gif")}
                                                    className={`object-cover transition-opacity duration-700 ${isAssetLoaded ? "opacity-100" : "opacity-0"}`}
                                                />
                                            )}

                                            {!isLastMemory && isAssetLoaded && (
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                                    <span
                                                        className="text-white opacity-0 group-hover:opacity-100 font-medium tracking-widest uppercase transition-opacity duration-300"
                                                        style={{ fontFamily: "var(--font-quicksand)" }}
                                                    >
                                                        {currentMemory.id === 3 ? "View" : ""}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col items-center justify-start z-10 w-full px-6 text-center mt-8 mb-6 min-h-[150px]">
                                <AnimatePresence mode="wait">
                                    {isAssetLoaded && (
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
                                            {currentMemory.caption && (
                                                <AnimatedTypewriter
                                                    text={currentMemory.caption}
                                                    delay={0.3}
                                                    className="text-[#2D2323] text-[11px] md:text-sm tracking-[0.2em] uppercase mt-2 leading-relaxed"
                                                    style={{ fontFamily: "var(--font-quicksand)" }}
                                                />
                                            )}

                                            {currentMemory.id === 3 && (
                                                <motion.button
                                                    key={`next-btn-${currentMemory.id}`}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: buttonAppearanceDelay, duration: 0.5 }}
                                                    onClick={handleNextMemory}
                                                    className="mt-6 bg-[#2D2323] text-white px-6 py-2.5 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase shadow-lg hover:bg-[#2D2323]/80 hover:-translate-y-1 transition-all z-40 pointer-events-auto relative"
                                                    style={{ fontFamily: "var(--font-quicksand)" }}
                                                >
                                                    Next➔
                                                </motion.button>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="min-h-[40px] mt-4 relative z-20 flex items-center justify-center pb-8">
                                <AnimatePresence>
                                    {memoryIndex > 0 && isAssetLoaded && (
                                        <motion.button
                                            key={`prev-btn-${currentMemory.id}`}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ delay: buttonAppearanceDelay, duration: 0.5 }}
                                            onClick={handlePrevMemory}
                                            className="text-xs uppercase tracking-widest text-[#2D2323]/50 hover:text-[#2D2323] transition-colors px-4 py-2 flex items-center gap-2"
                                            style={{ fontFamily: "var(--font-quicksand)" }}
                                        >
                                            <span>←</span> Previous
                                        </motion.button>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {currentMemory.id === 1 && isAssetLoaded && (
                        <div className="absolute inset-0 pointer-events-none z-50">
                            <FloatingBalloons />
                        </div>
                    )}

                    <AnimatePresence>
                        {isViewerOpen && currentMemory.id === 3 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm cursor-zoom-out"
                                onClick={() => setIsViewerOpen(false)}
                            >
                                <button
                                    className="absolute top-6 right-6 text-white/70 hover:text-white text-5xl p-2 z-50 transition-colors"
                                    onClick={() => setIsViewerOpen(false)}
                                >
                                    &times;
                                </button>
                                <motion.img
                                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                    animate={{ scale: 1, opacity: 1, y: 0 }}
                                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                    src={currentMemory.mediaPath}
                                    alt="Enlarged view"
                                    className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] cursor-default"
                                    onClick={e => e.stopPropagation()}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </main>
    );
}
