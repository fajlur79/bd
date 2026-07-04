"use client";

import anime from "animejs";
import { useEffect, useMemo } from "react";

export default function FloatingBalloons() {
    // Vibrant, rich balloon colors
    const balloonColors = [
        "#FF595E", // Cherry Red
        "#FFCA3A", // Sun Yellow
        "#8AC926", // Spring Green
        "#1982C4", // Ocean Blue
        "#6A4C93", // Royal Purple
        "#FF9800", // Tangerine
        "#FF8BE6", // Bubblegum Pink
    ];

    const balloons = useMemo(() => {
        return Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            color: balloonColors[i % balloonColors.length],
            left: `${Math.random() * 95}%`, // Spread across the screen
            scale: 0.6 + Math.random() * 0.6, // Variable depths
        }));
    }, []);

    useEffect(() => {
        const elements = document.querySelectorAll(".floating-balloon");

        elements.forEach(el => {
            // Assign a consistent baseline speed for each balloon
            const fullDuration = anime.random(6000, 12000);

            const launchBalloon = (isInitialLaunch = false) => {
                // If it's the first render, scatter them randomly across the screen height.
                // Otherwise, start them perfectly below the screen.
                const startY = isInitialLaunch ? anime.random(-50, 120) : 120;
                const endY = -150;

                // We must calculate a proportional duration for the first launch.
                // If a balloon starts halfway up the screen, it should only take half the time to reach the top!
                const distanceRatio = (startY - endY) / (120 - endY);
                const actualDuration = isInitialLaunch ? fullDuration * distanceRatio : fullDuration;

                // Instantly teleport to the calculated starting height
                anime.set(el, { translateY: `${startY}vh`, rotate: anime.random(-15, 15) });

                anime({
                    targets: el,
                    translateY: [`${startY}vh`, `${endY}vh`],
                    // Horizontal sway and tilt
                    translateX: () => anime.random(-60, 60),
                    rotate: () => anime.random(-15, 15),
                    duration: actualDuration,
                    easing: "linear",
                    // Loop it back to the bottom when it hits the top
                    complete: () => launchBalloon(false),
                });
            };

            launchBalloon(true);
        });

        return () => anime.remove(".floating-balloon");
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
            {/* Define SVG filters and gradients once to optimize performance */}
            <svg width="0" height="0" className="absolute hidden">
                <defs>
                    {/* The soft, ambient light reflection */}
                    <radialGradient id="balloon-shine" cx="30%" cy="30%" r="60%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>

                    {/* The shadow for 3D volume (anchored bottom right) */}
                    <radialGradient id="balloon-shadow" cx="70%" cy="70%" r="70%">
                        <stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>

                    {/* Subtle blur for the sharp latex reflection */}
                    <filter id="blur-filter" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" />
                    </filter>
                </defs>
            </svg>

            {balloons.map(b => (
                <div
                    key={b.id}
                    className="floating-balloon absolute top-0"
                    style={{ left: b.left, transform: `scale(${b.scale})` }}
                >
                    {/* Opacity lowered slightly to mimic latex translucency */}
                    <svg viewBox="0 0 100 180" className="w-16 h-28 drop-shadow-xl opacity-90">
                        {/* 1. Base Latex Color */}
                        <path
                            d="M50,10 C20,10 10,40 10,65 C10,95 35,115 50,130 C65,115 90,95 90,65 C90,40 80,10 50,10 Z"
                            fill={b.color}
                        />

                        {/* 2. Inner Volume Shadow */}
                        <path
                            d="M50,10 C20,10 10,40 10,65 C10,95 35,115 50,130 C65,115 90,95 90,65 C90,40 80,10 50,10 Z"
                            fill="url(#balloon-shadow)"
                            style={{ mixBlendMode: "multiply" }}
                        />

                        {/* 3. Soft Gradient Shine */}
                        <path
                            d="M50,10 C20,10 10,40 10,65 C10,95 35,115 50,130 C65,115 90,95 90,65 C90,40 80,10 50,10 Z"
                            fill="url(#balloon-shine)"
                        />

                        {/* 4. Sharp Curved Specular Highlight (The "Latex" Look) */}
                        <path
                            d="M 22,35 C 15,50 18,70 25,85"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="4"
                            strokeLinecap="round"
                            opacity="0.6"
                            filter="url(#blur-filter)"
                        />

                        {/* 5. The Tied Knot */}
                        <path d="M45,130 L55,130 L58,138 L42,138 Z" fill={b.color} />

                        {/* Soft Shadow under the knot for depth */}
                        <path d="M45,130 Q50,133 55,130" stroke="rgba(0,0,0,0.4)" strokeWidth="2" fill="none" />

                        {/* 6. Organic Wavy String */}
                        <path
                            d="M50,138 Q 65,148 45,158 T 55,178"
                            stroke="rgba(200,200,200,0.8)"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            ))}
        </div>
    );
}
