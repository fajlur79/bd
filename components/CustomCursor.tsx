"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const moveCursor = (e: MouseEvent | TouchEvent) => {
            if (!cursorRef.current) return;

            let clientX = 0;
            let clientY = 0;

            // Detect if it's a touch event
            if ("touches" in e) {
                if (e.touches.length > 0) {
                    clientX = e.touches[0].clientX;
                    clientY = e.touches[0].clientY;
                }
            } else {
                // Otherwise, it's a mouse event
                clientX = (e as MouseEvent).clientX;
                clientY = (e as MouseEvent).clientY;
            }

            // Hardware accelerated 3D translation
            cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
        };

        window.addEventListener("mousemove", moveCursor, { passive: true });
        window.addEventListener("touchmove", moveCursor, { passive: true });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("touchmove", moveCursor);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[9999] mix-blend-difference will-change-transform flex items-center justify-center"
            style={{
                background: "radial-gradient(circle, rgba(255, 225, 148, 0.4) 0%, transparent 60%)",
            }}
        >
            <div className="w-1.5 h-1.5 bg-[#FFE194] rounded-full shadow-[0_0_12px_#FFE194]"></div>
        </div>
    );
}
