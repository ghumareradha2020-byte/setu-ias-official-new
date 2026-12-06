import React, { useEffect, useRef } from 'react';

export default function CosmicGoldDustBackground() {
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

    // Ambient cosmic starfield particles
    const starCount = Math.min(180, Math.max(90, Math.floor((width * height) / 9500)));
    const stars = Array.from({ length: starCount }, () => {
      const isWarmGold = Math.random() < 0.38;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.35,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(Math.random() * 0.22 + 0.04),
        twinkleSpeed: Math.random() * 0.04 + 0.015,
        twinkleOffset: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.65 + 0.2,
        color: isWarmGold ? '255, 210, 140' : '240, 244, 255',
        depth: Math.random() * 0.8 + 0.2,
      };
    });

    // Upper-right diagonal cosmic dust stream (matching reference image)
    const streamCount = Math.min(260, Math.max(140, Math.floor((width * height) / 6500)));
    const dustStream = Array.from({ length: streamCount }, () => {
      const progress = Math.random();
      const spread = (Math.random() - 0.5) * 260;
      return {
        progress,
        spread,
        speed: Math.random() * 0.00055 + 0.00018,
        size: Math.random() * 1.4 + 0.4,
        alpha: Math.random() * 0.55 + 0.12,
        isAmber: Math.random() < 0.32,
        twinkleOffset: Math.random() * Math.PI * 2,
      };
    });

    // Moving luminous light orbs / golden sparks
    const orbCount = 14;
    const orbs = Array.from({ length: orbCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3.2 + 1.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.3 + 0.12),
      alpha: Math.random() * 0.5 + 0.25,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const render = () => {
      time += 0.016;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle warm amber cosmic haze near top-right & center horizon
      const topHaze = ctx.createRadialGradient(
        width * 0.68,
        height * 0.14,
        10,
        width * 0.68,
        height * 0.18,
        Math.max(width, height) * 0.52
      );
      topHaze.addColorStop(0, 'rgba(255, 224, 178, 0.07)');
      topHaze.addColorStop(0.5, 'rgba(180, 120, 60, 0.025)');
      topHaze.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = topHaze;
      ctx.fillRect(0, 0, width, height);

      const centerHaze = ctx.createRadialGradient(
        width * 0.52,
        height * 0.5,
        10,
        width * 0.52,
        height * 0.5,
        width * 0.42
      );
      centerHaze.addColorStop(0, 'rgba(245, 158, 11, 0.09)');
      centerHaze.addColorStop(0.55, 'rgba(180, 83, 9, 0.03)');
      centerHaze.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = centerHaze;
      ctx.fillRect(0, 0, width, height);

      const parallaxX = ((mouse.x - width / 2) / width) * 28;
      const parallaxY = ((mouse.y - height / 2) / height) * 20;

      // Render diagonal stardust cluster flowing from top-right toward center
      for (let i = 0; i < dustStream.length; i++) {
        const d = dustStream[i];
        d.progress += d.speed;
        if (d.progress > 1) d.progress = 0;

        const baseX = width * (0.86 - d.progress * 0.42) + d.spread * (0.45 + d.progress * 0.65);
        const baseY = height * (-0.05 + d.progress * 0.68) + d.spread * 0.35;
        const driftX = Math.sin(time * 0.8 + d.twinkleOffset) * 8 + parallaxX * 0.5;
        const driftY = Math.cos(time * 0.6 + d.twinkleOffset) * 6 + parallaxY * 0.5;

        const twinkle = 0.6 + 0.4 * Math.sin(time * 2.4 + d.twinkleOffset);
        const alpha = d.alpha * twinkle * (1 - Math.abs(d.progress - 0.45) * 0.7);

        if (alpha > 0.01) {
          ctx.fillStyle = d.isAmber
            ? `rgba(253, 186, 116, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(baseX + driftX, baseY + driftY, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render ambient drifting stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < -5) s.y = height + 5;
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;

        const px = s.x + parallaxX * s.depth;
        const py = s.y + parallaxY * s.depth;
        const twinkle = 0.55 + 0.45 * Math.sin(time * 60 * s.twinkleSpeed + s.twinkleOffset);

        ctx.fillStyle = `rgba(${s.color}, ${s.baseAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render soft glowing golden bokeh sparks
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        o.x += o.vx;
        o.y += o.vy;
        if (o.y < -20) {
          o.y = height + 20;
          o.x = Math.random() * width;
        }

        const px = o.x + parallaxX * 0.9;
        const py = o.y + parallaxY * 0.9;
        const pulse = 0.65 + 0.35 * Math.sin(time * 1.8 + o.pulseOffset);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, o.radius * 4.5);
        grad.addColorStop(0, `rgba(255, 237, 213, ${o.alpha * pulse})`);
        grad.addColorStop(0.4, `rgba(245, 158, 11, ${o.alpha * 0.45 * pulse})`);
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, o.radius * 4.5, 0, Math.PI * 2);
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
