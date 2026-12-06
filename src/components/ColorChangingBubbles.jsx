import React, { useEffect, useRef } from 'react';

export default function ColorChangingBubbles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const paletteHues = [195, 255, 315, 42, 162];

    const createBubble = (initialY = null) => {
      const radius = Math.random() * 42 + 10;
      return {
        x: Math.random() * width,
        y: initialY !== null ? initialY : height + radius + Math.random() * 120,
        radius,
        speedY: Math.random() * 0.85 + 0.25,
        wobbleSpeed: Math.random() * 0.02 + 0.008,
        wobbleOffset: Math.random() * Math.PI * 2,
        wobbleAmp: Math.random() * 28 + 10,
        hueOffset: Math.random() * 65 - 32,
        opacity: Math.random() * 0.42 + 0.16,
        depth: radius / 52,
      };
    };

    const bubbleCount = Math.min(48, Math.max(24, Math.floor((width * height) / 34000)));
    const bubbles = Array.from({ length: bubbleCount }, () =>
      createBubble(Math.random() * height)
    );

    let time = 0;

    const getInterpolatedHue = (t) => {
      const cycleDuration = 24; // seconds, synced with CSS hueCycle
      const progress = ((t % cycleDuration) / cycleDuration) * paletteHues.length;
      const index = Math.floor(progress) % paletteHues.length;
      const nextIndex = (index + 1) % paletteHues.length;
      const frac = progress - Math.floor(progress);
      const smoothFrac = frac * frac * (3 - 2 * frac);

      let h1 = paletteHues[index];
      let h2 = paletteHues[nextIndex];
      let diff = h2 - h1;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      return (h1 + diff * smoothFrac + 360) % 360;
    };

    const render = () => {
      time += 0.016;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const baseHue = getInterpolatedHue(time);

      // Ambient radial studio glow
      const ambientGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65
      );
      ambientGrad.addColorStop(0, `hsla(${baseHue}, 85%, 45%, 0.12)`);
      ambientGrad.addColorStop(0.55, `hsla(${(baseHue + 35) % 360}, 75%, 25%, 0.05)`);
      ambientGrad.addColorStop(1, 'rgba(2, 3, 7, 0)');
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      const parallaxX = ((mouse.x - width / 2) / width) * 36;
      const parallaxY = ((mouse.y - height / 2) / height) * 24;

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.speedY;
        const currentX =
          b.x +
          Math.sin(time * 60 * b.wobbleSpeed + b.wobbleOffset) * b.wobbleAmp +
          parallaxX * b.depth;
        const currentY = b.y + parallaxY * b.depth;

        if (b.y < -b.radius * 2) {
          Object.assign(b, createBubble());
          continue;
        }

        const hue = (baseHue + b.hueOffset + 360) % 360;

        // Outer soft neon halo
        const glowGrad = ctx.createRadialGradient(
          currentX,
          currentY,
          b.radius * 0.1,
          currentX,
          currentY,
          b.radius * 1.45
        );
        glowGrad.addColorStop(0, `hsla(${hue}, 95%, 65%, ${b.opacity * 0.25})`);
        glowGrad.addColorStop(0.7, `hsla(${hue}, 90%, 55%, ${b.opacity * 0.14})`);
        glowGrad.addColorStop(1, `hsla(${hue}, 90%, 50%, 0)`);
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(currentX, currentY, b.radius * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Glass sphere body
        const bodyGrad = ctx.createRadialGradient(
          currentX - b.radius * 0.3,
          currentY - b.radius * 0.3,
          b.radius * 0.08,
          currentX,
          currentY,
          b.radius
        );
        bodyGrad.addColorStop(0, `hsla(${hue}, 100%, 88%, ${b.opacity * 0.45})`);
        bodyGrad.addColorStop(0.55, `hsla(${hue}, 85%, 52%, ${b.opacity * 0.14})`);
        bodyGrad.addColorStop(0.88, `hsla(${hue}, 95%, 62%, ${b.opacity * 0.55})`);
        bodyGrad.addColorStop(1, `hsla(${(hue + 25) % 360}, 100%, 76%, ${b.opacity * 0.85})`);

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(currentX, currentY, b.radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp luminous rim
        ctx.strokeStyle = `hsla(${hue}, 100%, 78%, ${b.opacity * 0.7})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(currentX, currentY, b.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Glossy specular highlight
        ctx.fillStyle = `rgba(255, 255, 255, ${b.opacity * 0.85})`;
        ctx.beginPath();
        ctx.ellipse(
          currentX - b.radius * 0.34,
          currentY - b.radius * 0.34,
          b.radius * 0.22,
          b.radius * 0.12,
          -Math.PI / 4,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
