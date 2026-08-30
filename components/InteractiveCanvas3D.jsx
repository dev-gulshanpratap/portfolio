"use client"

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export default function InteractiveCanvas3D() {
    const canvasRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let animationFrameId;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const mouse = {
            x: width / 2,
            y: height / 2,
            targetX: width / 2,
            targetY: height / 2,
            radius: 180,
            isHovered: false
        };

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouse.targetX = e.clientX;
            mouse.targetY = e.clientY;
            mouse.isHovered = true;
        };

        const handleMouseLeave = () => {
            mouse.isHovered = false;
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);

        // Generate dynamic 3D-like particle grid nodes //
        const particleCount = Math.min(Math.floor((width * height) / 14000), 85);
        const particles = [];

        const isDark = theme === "dark";

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                z: Math.random() * 0.8 + 0.2, // Depth factor
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                baseRadius: Math.random() * 2 + 1,
                color: isDark
                    ? Math.random() > 0.4
                        ? "rgba(16, 185, 129, " // Emerald
                        : "rgba(14, 165, 233, " // Sky cyan
                    : Math.random() > 0.4
                        ? "rgba(5, 150, 105, "
                        : "rgba(2, 132, 199, "
            });
        }

        const render = () => {
            // Smooth mouse interpolation //
            mouse.x += (mouse.targetX - mouse.x) * 0.08;
            mouse.y += (mouse.targetY - mouse.y) * 0.08;

            ctx.clearRect(0, 0, width, height);

            // Draw subtle ambient glow near mouse //
            if (mouse.isHovered) {
                const gradient = ctx.createRadialGradient(
                    mouse.x,
                    mouse.y,
                    0,
                    mouse.x,
                    mouse.y,
                    mouse.radius * 1.5
                );
                gradient.addColorStop(
                    0,
                    isDark ? "rgba(16, 185, 129, 0.07)" : "rgba(16, 185, 129, 0.04)"
                );
                gradient.addColorStop(
                    0.5,
                    isDark ? "rgba(14, 165, 233, 0.03)" : "rgba(14, 165, 233, 0.02)"
                );
                gradient.addColorStop(1, "transparent");
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, width, height);
            }

            // Update and draw particles //
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                p.x += p.vx * p.z;
                p.y += p.vy * p.z;

                // Wrap boundaries
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                // Mouse interaction physics
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                let parallaxX = (mouse.x - width / 2) * 0.02 * p.z;
                let parallaxY = (mouse.y - height / 2) * 0.02 * p.z;

                let drawX = p.x + parallaxX;
                let drawY = p.y + parallaxY;

                let alpha = p.z * (isDark ? 0.6 : 0.4);

                if (dist < mouse.radius && mouse.isHovered) {
                    const force = (1 - dist / mouse.radius) * 12;
                    drawX -= (dx / dist) * force;
                    drawY -= (dy / dist) * force;
                    alpha = Math.min(alpha + 0.35, 0.9);
                }

                // Draw Particle
                ctx.beginPath();
                ctx.arc(drawX, drawY, p.radius * p.z, 0, Math.PI * 2);
                ctx.fillStyle = p.color + `${alpha})`;
                ctx.fill();

                // Connect particles with network lines
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const p2ParallaxX = (mouse.x - width / 2) * 0.02 * p2.z;
                    const p2ParallaxY = (mouse.y - height / 2) * 0.02 * p2.z;
                    const p2DrawX = p2.x + p2ParallaxX;
                    const p2DrawY = p2.y + p2ParallaxY;

                    const lineDx = drawX - p2DrawX;
                    const lineDy = drawY - p2DrawY;
                    const lineDist = Math.sqrt(lineDx * lineDx + lineDy * lineDy);

                    const maxDist = 130;
                    if (lineDist < maxDist) {
                        const lineAlpha = (1 - lineDist / maxDist) * (isDark ? 0.18 : 0.1) * p.z * p2.z;
                        ctx.beginPath();
                        ctx.moveTo(drawX, drawY);
                        ctx.lineTo(p2DrawX, p2DrawY);
                        ctx.strokeStyle = isDark
                            ? `rgba(16, 185, 129, ${lineAlpha})`
                            : `rgba(5, 150, 105, ${lineAlpha})`;
                        ctx.lineWidth = 0.75 * p.z;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70 transition-opacity duration-700"
        />
    );
}
