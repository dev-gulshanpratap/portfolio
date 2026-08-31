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

        const isDark = theme === "dark";

        // Interactive mouse state with smooth spring interpolation
        const mouse = {
            x: width / 2,
            y: height / 2,
            targetX: width / 2,
            targetY: height / 2,
            radius: 200,
            isHovered: false
        };

        // Shockwave / click particle bursts
        const clickBursts = [];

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

        const handleClick = (e) => {
            const burstCount = 18;
            for (let i = 0; i < burstCount; i++) {
                const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.4;
                const speed = Math.random() * 4 + 2;
                clickBursts.push({
                    x: e.clientX,
                    y: e.clientY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    radius: Math.random() * 3 + 1.5,
                    life: 1,
                    decay: Math.random() * 0.02 + 0.015,
                    color: i % 2 === 0 ? "16, 185, 129" : "6, 182, 212"
                });
            }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("click", handleClick);
        document.addEventListener("mouseleave", handleMouseLeave);

        // Generate 3D Constellation Particles
        const particleCount = Math.min(Math.floor((width * height) / 11000), 110);
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                z: Math.random() * 0.85 + 0.15, // Depth perception 0.15 - 1.0
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                radius: Math.random() * 2.2 + 0.8,
                baseRadius: Math.random() * 2.2 + 0.8,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.03 + 0.01,
                colorType: Math.random() > 0.45 ? "emerald" : Math.random() > 0.5 ? "cyan" : "violet"
            });
        }

        let time = 0;

        const render = () => {
            time += 0.015;

            // Interpolate mouse smoothly
            mouse.x += (mouse.targetX - mouse.x) * 0.06;
            mouse.y += (mouse.targetY - mouse.y) * 0.06;

            ctx.clearRect(0, 0, width, height);

            // 1. Draw Dynamic Aurora Glows in Background
            const aurora1X = width * 0.25 + Math.sin(time * 0.6) * 120;
            const aurora1Y = height * 0.3 + Math.cos(time * 0.5) * 100;
            const radGrad1 = ctx.createRadialGradient(aurora1X, aurora1Y, 0, aurora1X, aurora1Y, 400);
            radGrad1.addColorStop(0, isDark ? "rgba(16, 185, 129, 0.09)" : "rgba(16, 185, 129, 0.05)");
            radGrad1.addColorStop(0.5, isDark ? "rgba(6, 182, 212, 0.04)" : "rgba(6, 182, 212, 0.02)");
            radGrad1.addColorStop(1, "transparent");
            ctx.fillStyle = radGrad1;
            ctx.fillRect(0, 0, width, height);

            const aurora2X = width * 0.75 + Math.cos(time * 0.4) * 140;
            const aurora2Y = height * 0.65 + Math.sin(time * 0.5) * 110;
            const radGrad2 = ctx.createRadialGradient(aurora2X, aurora2Y, 0, aurora2X, aurora2Y, 450);
            radGrad2.addColorStop(0, isDark ? "rgba(99, 102, 241, 0.07)" : "rgba(99, 102, 241, 0.04)");
            radGrad2.addColorStop(0.5, isDark ? "rgba(16, 185, 129, 0.03)" : "rgba(16, 185, 129, 0.02)");
            radGrad2.addColorStop(1, "transparent");
            ctx.fillStyle = radGrad2;
            ctx.fillRect(0, 0, width, height);

            // 2. Draw Interactive Mouse Spotlight
            if (mouse.isHovered) {
                const mouseGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius * 1.6);
                mouseGrad.addColorStop(0, isDark ? "rgba(16, 185, 129, 0.12)" : "rgba(16, 185, 129, 0.07)");
                mouseGrad.addColorStop(0.4, isDark ? "rgba(6, 182, 212, 0.06)" : "rgba(6, 182, 212, 0.03)");
                mouseGrad.addColorStop(1, "transparent");
                ctx.fillStyle = mouseGrad;
                ctx.fillRect(0, 0, width, height);
            }

            // 3. Render Click Bursts
            for (let i = clickBursts.length - 1; i >= 0; i--) {
                const burst = clickBursts[i];
                burst.x += burst.vx;
                burst.y += burst.vy;
                burst.vx *= 0.96;
                burst.vy *= 0.96;
                burst.life -= burst.decay;

                if (burst.life <= 0) {
                    clickBursts.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(burst.x, burst.y, burst.radius * burst.life, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${burst.color}, ${burst.life * (isDark ? 0.8 : 0.6)})`;
                ctx.fill();
            }

            // 4. Render 3D Network Particles with depth & connecting lasers
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                p.pulse += p.pulseSpeed;
                const pulseFactor = Math.sin(p.pulse) * 0.35 + 1;

                p.x += p.vx * p.z;
                p.y += p.vy * p.z;

                // Screen boundary wrapping
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                // 3D Parallax offset based on depth (z)
                const parallaxX = (mouse.x - width / 2) * 0.025 * p.z;
                const parallaxY = (mouse.y - height / 2) * 0.025 * p.z;

                let drawX = p.x + parallaxX;
                let drawY = p.y + parallaxY;

                // Mouse repulsion/attraction physics
                const dx = mouse.x - drawX;
                const dy = mouse.y - drawY;
                const dist = Math.sqrt(dx * dx + dy * dy);

                let alpha = p.z * (isDark ? 0.7 : 0.45);

                if (dist < mouse.radius && mouse.isHovered) {
                    const force = (1 - dist / mouse.radius) * 14;
                    drawX -= (dx / dist) * force;
                    drawY -= (dy / dist) * force;
                    alpha = Math.min(alpha + 0.4, 0.95);
                }

                // Choose particle color
                let rgb = "16, 185, 129";
                if (p.colorType === "cyan") rgb = "6, 182, 212";
                if (p.colorType === "violet") rgb = "139, 92, 246";

                // Draw Particle Core
                ctx.beginPath();
                ctx.arc(drawX, drawY, p.radius * p.z * pulseFactor, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
                ctx.fill();

                // Draw Outer Halo for close depth particles
                if (p.z > 0.65) {
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, p.radius * p.z * pulseFactor * 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.2})`;
                    ctx.fill();
                }

                // Connect particles with neural lasers
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const p2ParallaxX = (mouse.x - width / 2) * 0.025 * p2.z;
                    const p2ParallaxY = (mouse.y - height / 2) * 0.025 * p2.z;
                    const p2DrawX = p2.x + p2ParallaxX;
                    const p2DrawY = p2.y + p2ParallaxY;

                    const lineDx = drawX - p2DrawX;
                    const lineDy = drawY - p2DrawY;
                    const lineDist = Math.sqrt(lineDx * lineDx + lineDy * lineDy);

                    const maxDist = 140;
                    if (lineDist < maxDist) {
                        const lineAlpha = (1 - lineDist / maxDist) * (isDark ? 0.22 : 0.12) * p.z * p2.z;
                        ctx.beginPath();
                        ctx.moveTo(drawX, drawY);
                        ctx.lineTo(p2DrawX, p2DrawY);
                        ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha})`;
                        ctx.lineWidth = 0.85 * Math.min(p.z, p2.z);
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
            window.removeEventListener("click", handleClick);
            document.removeEventListener("mouseleave", handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80 transition-opacity duration-700"
        />
    );
}
