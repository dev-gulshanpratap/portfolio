"use client"

import { useState, useRef } from "react";

export default function TiltCard({
    children,
    className = "",
    maxTilt = 8,
    scale = 1.02,
    glare = true
}) {
    const cardRef = useRef(null);
    const [style, setStyle] = useState({
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
    });
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -((y - centerY) / centerY) * maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        setStyle({
            transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
            transition: "transform 0.1s ease-out"
        });

        if (glare) {
            setGlarePosition({
                x: (x / rect.width) * 100,
                y: (y / rect.height) * 100,
                opacity: 0.15
            });
        }
    };

    const handleMouseLeave = () => {
        setStyle({
            transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
            transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
        });
        if (glare) {
            setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
        }
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={style}
            className={`relative transform-gpu will-change-transform ${className}`}
        >
            {children}

            {glare && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 -z-0 overflow-hidden"
                    style={{
                        background: `radial-gradient(circle 240px at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.25), transparent 70%)`,
                        opacity: glarePosition.opacity
                    }}
                />
            )}
        </div>
    );
}
