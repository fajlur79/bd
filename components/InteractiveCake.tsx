"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function InteractiveCake({ onBlowOut }: { onBlowOut: () => void }) {
    const [displayAge, setDisplayAge] = useState(0);
    const [isPressing, setIsPressing] = useState(false);

    const targetAge = 23;
    const holdDuration = 2.5;

    const progress = useMotionValue(0);
    const widthPercent = useTransform(progress, v => `${v}%`);

    const holdAnimationRef = useRef<any>(null);
    const resetAnimationRef = useRef<any>(null);
    const hasTriggeredRef = useRef(false);
    const pressingRef = useRef(false);

    const startPress = () => {
        if (hasTriggeredRef.current || pressingRef.current) return;

        pressingRef.current = true;
        setIsPressing(true);

        if (resetAnimationRef.current) resetAnimationRef.current.stop();

        const currentProgress = progress.get();
        const remainingPercentage = (targetAge - currentProgress) / targetAge;
        const remainingDuration = holdDuration * Math.max(remainingPercentage, 0);

        if (holdAnimationRef.current) holdAnimationRef.current.stop();

        holdAnimationRef.current = animate(progress, targetAge, {
            duration: remainingDuration,
            ease: "linear",
            onUpdate: latest => setDisplayAge(Math.floor(latest)),
            onComplete: () => {
                if (!hasTriggeredRef.current) {
                    hasTriggeredRef.current = true;
                    pressingRef.current = false;
                    setIsPressing(false);
                    setDisplayAge(targetAge);
                    setTimeout(() => onBlowOut(), 500);
                }
            },
        });
    };

    const stopPress = () => {
        if (!pressingRef.current || hasTriggeredRef.current) return;

        pressingRef.current = false;
        setIsPressing(false);

        if (holdAnimationRef.current) holdAnimationRef.current.stop();
        if (resetAnimationRef.current) resetAnimationRef.current.stop();

        resetAnimationRef.current = animate(progress, 0, {
            duration: 0.35,
            ease: "easeOut",
            onUpdate: latest => setDisplayAge(Math.floor(latest)),
        });
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!e.isPrimary) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        startPress();
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!e.isPrimary) return;
        e.preventDefault();
        stopPress();
    };

    const handlePointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!e.isPrimary) return;
        stopPress();
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!e.isPrimary) return;
        stopPress();
    };

    const handlePointerOut = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (!e.isPrimary) return;
        if (isPressing) stopPress();
    };

    useEffect(() => {
        return () => {
            if (holdAnimationRef.current) holdAnimationRef.current.stop();
            if (resetAnimationRef.current) resetAnimationRef.current.stop();
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center gap-8 select-none w-full max-w-sm mx-auto px-4">
            {/* THE CAKE DISPLAY */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center pointer-events-none">
                <img
                    src="/assets/birthday-cake.gif"
                    alt="Birthday Cake"
                    className={`w-full h-full object-contain drop-shadow-2xl transition-transform duration-[2500ms] ease-out ${
                        isPressing ? "scale-110" : "scale-100"
                    }`}
                    draggable={false}
                />
            </div>

            {/* THE PROGRESS BAR */}
            <div className="w-full pointer-events-none">
                <div className="flex justify-between items-end px-2 mb-2">
                    <span
                        className="text-[#2D2323]/50 text-[10px] tracking-widest uppercase font-bold"
                        style={{ fontFamily: "var(--font-quicksand)" }}
                    >
                        Making a wish
                    </span>
                    <div
                        className="flex items-baseline gap-1 text-[#2D2323]"
                        style={{ fontFamily: "var(--font-dancing)" }}
                    >
                        <span className="text-3xl font-bold tracking-wider">{displayAge}</span>
                        {/* <span className="text-lg opacity-60">/ 100</span> */}
                    </div>
                </div>

                <div className="w-full bg-[#2D2323]/10 rounded-full h-3 relative overflow-hidden">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#FFB7B2] to-[#FF8BE6] shadow-[0_0_10px_rgba(255,139,230,0.4)]"
                        style={{ width: widthPercent }}
                    />
                </div>
            </div>

            {/* UNIFORM HOLD BUTTON & TEXT SECTION */}
            <div className="flex flex-col items-center justify-center gap-3 mt-2">
                <button
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onPointerLeave={handlePointerLeave}
                    onPointerOut={handlePointerOut}
                    onContextMenu={e => {
                        e.preventDefault();
                        return false;
                    }}
                    className="relative w-24 h-12 shadow-lg flex items-center justify-center transition-all duration-300 overflow-hidden group bg-gradient-to-r from-gray-100 via-gray-50 to-gray-200 border border-gray-300 hover:brightness-105 rounded-full"
                    style={{
                        touchAction: "manipulation",
                        WebkitUserSelect: "none",
                        userSelect: "none",
                        transform: isPressing ? "scale(0.96)" : "scale(1)",
                    }}
                >
                    <span className="text-2xl drop-shadow-sm transition-transform duration-300 group-hover:-rotate-12 pointer-events-none">
                        🔪
                    </span>
                </button>

                {/* TEXT UNDERNEATH THE BUTTON */}
                <span
                    className="font-bold tracking-widest uppercase text-xs text-[#2D2323]/60 transition-colors duration-300"
                    style={{ fontFamily: "var(--font-quicksand)" }}
                >
                    {displayAge === 0 ? "Hold to Cut" : displayAge >= targetAge ? "Perfect!" : "Keep Cutting..."}
                </span>
            </div>
        </div>
    );
}
