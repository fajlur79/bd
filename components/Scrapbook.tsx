"use client";

import anime from "animejs";
import { useEffect, useRef } from "react";

// Asset Data Structure Template (Using high-quality placeholders for testing)
const memories = [
    {
        id: 1,
        imagePath: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
        caption: "The day we got completely lost in the city. Best mistake ever!",
        initialRotation: -5,
    },
    {
        id: 2,
        imagePath: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop",
        caption: "Midnight coffee runs and endless conversations.",
        initialRotation: 4,
    },
    {
        id: 3,
        imagePath: "https://images.unsplash.com/photo-1533174000220-db6fce47072c?q=80&w=800&auto=format&fit=crop",
        caption: "Concert nights! My ears were ringing for a week.",
        initialRotation: -3,
    },
    {
        id: 4,
        imagePath: "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?q=80&w=800&auto=format&fit=crop",
        caption: "To many more adventures together. Happy 23rd!",
        initialRotation: 6,
    },
];

export default function Scrapbook({ onComplete }: { onComplete: () => void }) {
    // We use an array of refs to track each polaroid in the DOM
    const polaroidRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // Intersection Observer to trigger Anime.js when a photo enters the screen
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target as HTMLElement;
                        const initialAngle = parseFloat(target.dataset.angle || "0");

                        anime({
                            targets: target,
                            opacity: [0, 1],
                            translateY: [80, 0],
                            rotateZ: [initialAngle, 0],
                            duration: 1500,
                            easing: "easeOutElastic(1, .6)",
                        });

                        // Stop observing once animated
                        observer.unobserve(target);
                    }
                });
            },
            {
                threshold: 0.15, // Trigger when 15% of the element is visible
                rootMargin: "0px 0px -50px 0px",
            },
        );

        polaroidRefs.current.forEach(ref => {
            if (ref) {
                // Set initial state before animation
                ref.style.opacity = "0";
                observer.observe(ref);
            }
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="w-full max-w-2xl mx-auto py-24 px-6 flex flex-col items-center gap-20">
            <div className="text-center mb-10">
                <h2
                    className="text-5xl md:text-7xl text-[#2D2323] mb-4 drop-shadow-sm"
                    style={{ fontFamily: "var(--font-dancing)" }}
                >
                    Memory Lane
                </h2>
                <p
                    className="text-[#2D2323]/60 tracking-widest uppercase text-sm"
                    style={{ fontFamily: "var(--font-quicksand)" }}
                >
                    Scroll to reminisce
                </p>
            </div>

            {memories.map((memory, index) => (
                <div
                    key={memory.id}
                    ref={el => {
                        polaroidRefs.current[index] = el;
                    }}
                    data-angle={memory.initialRotation}
                    className="relative bg-white p-4 pb-12 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-sm w-full max-w-md group"
                    // We add a subtle bouncy hover effect purely via CSS for performance
                    style={{ willChange: "transform, opacity" }}
                >
                    {/* Tape/Sticker Placeholder */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/40 backdrop-blur-md border border-white/50 shadow-sm transform -rotate-2 z-10" />

                    <div className="w-full aspect-square overflow-hidden bg-gray-100">
                        {/* Using standard img tag for simplicity, can upgrade to next/image later */}
                        <img
                            src={memory.imagePath}
                            alt={memory.caption}
                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                        />
                    </div>

                    <p
                        className="absolute bottom-4 left-0 w-full text-center text-xl md:text-2xl text-[#2D2323] px-6 leading-relaxed"
                        style={{ fontFamily: "var(--font-dancing)" }}
                    >
                        {memory.caption}
                    </p>
                </div>
            ))}

            {/* Button to unlock Phase 4 */}
            <div className="mt-20 text-center">
                <button
                    onClick={onComplete}
                    className="px-8 py-4 bg-[#FFB7B2] text-white rounded-full shadow-lg hover:bg-[#ffa39e] hover:-translate-y-1 transition-all duration-300 font-semibold tracking-wide"
                    style={{ fontFamily: "var(--font-quicksand)" }}
                >
                    Unlock My Letter
                </button>
            </div>
        </div>
    );
}
