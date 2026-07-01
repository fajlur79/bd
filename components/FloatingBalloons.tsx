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
            const launchBalloon = (isInitialLaunch = false) => {
                // Instantly teleport below screen and reset rotation
                anime.set(el, { translateY: "120vh", rotate: 0 });

                anime({
                    targets: el,
                    translateY: ["120vh", "-150vh"],
                    // Add horizontal sway AND a slight tilt to mimic wind resistance
                    translateX: () => anime.random(-60, 60),
                    rotate: () => anime.random(-15, 15),
                    duration: anime.random(5000, 9000),
                    easing: "linear",
                    delay: isInitialLaunch ? anime.random(0, 4000) : 0,
                    complete: () => launchBalloon(false),
                });
            };

            launchBalloon(true);
        });

        return () => anime.remove(".floating-balloon");
    }, []);

    return (
        // Z-50 guarantees they float over the scrapbook and text!
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
            {/* Define SVG filters and gradients once to optimize performance */}
            <svg width="0" height="0" className="absolute hidden">
                <defs>
                    {/* The shiny 3D reflection highlight */}
                    <radialGradient id="balloon-shine" cx="30%" cy="30%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                </defs>
            </svg>

            {balloons.map(b => (
                <div
                    key={b.id}
                    className="floating-balloon absolute top-0"
                    style={{ left: b.left, transform: `scale(${b.scale})` }}
                >
                    {/* Hyper-realistic SVG Balloon */}
                    <svg viewBox="0 0 100 180" className="w-16 h-28 drop-shadow-xl opacity-95">
                        {/* Base Latex Color */}
                        <path
                            d="M50,10 C20,10 10,40 10,65 C10,95 35,115 50,130 C65,115 90,95 90,65 C90,40 80,10 50,10 Z"
                            fill={b.color}
                        />

                        {/* Specular Highlight (The 3D curve reflection) */}
                        <path
                            d="M50,10 C20,10 10,40 10,65 C10,95 35,115 50,130 C65,115 90,95 90,65 C90,40 80,10 50,10 Z"
                            fill="url(#balloon-shine)"
                        />

                        {/* The Tied Knot */}
                        <path d="M45,130 L55,130 L58,138 L42,138 Z" fill={b.color} />

                        {/* Soft Shadow under the knot for depth */}
                        <path d="M45,130 Q50,133 55,130" stroke="rgba(0,0,0,0.3)" strokeWidth="2" fill="none" />

                        {/* Wavy/Curly String */}
                        <path
                            d="M50,138 Q 65,148 50,158 T 50,178"
                            stroke="rgba(255,255,255,0.6)"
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
