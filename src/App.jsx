import React, { useEffect, useState } from "react";

export default function App() {
  const [time, setTime] = useState({ d: 30, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 30);
    const targetTime = target.getTime();

    const timer = setInterval(() => {
      const diff = targetTime - new Date().getTime();
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
      setTime({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nums = [
    { v: time.d, label: "DAYS" },
    { v: time.h, label: "HOURS" },
    { v: time.m, label: "MINUTES" },
    { v: time.s, label: "SECONDS" },
  ];

  return (
    <div className="relative w-full min-h-[100dvh] bg-[#030305] text-white overflow-hidden select-none flex flex-col justify-between">
      {/* ===== BACKGROUND - Golden Dust ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.15)_0%,transparent_60%)]" />
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="absolute w-[2px] h-[2px] bg-amber-300 rounded-full opacity-70"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              boxShadow: "0 0 8px #fbbf24",
            }}
          />
        ))}
      </div>

      {/* ===== TOP SPACER ===== */}
      <div className="h-8 sm:h-12 relative z-10" />

      {/* ===== CENTER - COMING SOON ===== */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4 text-center my-auto">
        <div className="relative inline-flex flex-col items-center justify-center">
          <h1 className="font-bold uppercase leading-tight relative z-10 whitespace-nowrap text-[26px] tracking-[0.18em] pl-[0.18em] sm:text-5xl sm:tracking-[0.34em] sm:pl-[0.34em] md:text-6xl lg:text-7xl bg-gradient-to-b from-white via-amber-100 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.4)]">
            COMING SOON
          </h1>

          {/* Golden Flare Line */}
          <div className="relative w-[100%] sm:w-[124%] h-6 -mt-3 sm:-mt-4 pointer-events-none z-20 flex items-center justify-center">
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_2px_rgba(251,191,36,0.9)]" />
            <div className="absolute top-[15px] w-[72%] h-[1px] bg-gradient-to-r from-transparent via-amber-500/75 to-transparent" />
            <div
              className="absolute left-[58%] top-1/2 w-24 h-10 rounded-full blur-md"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(253,224,71,0.85) 25%, rgba(245,158,11,0.45) 55%, transparent 78%)",
              }}
            />
          </div>

          <p className="mt-5 text-[11px] sm:text-sm tracking-[0.35em] text-white/60 uppercase">
            Something Big Is Coming
          </p>
        </div>
      </main>

      {/* ===== BOTTOM - COUNTDOWN + FOOTER ===== */}
      <footer className="relative z-10 w-full px-4 sm:px-10 pb-4 sm:pb-8 flex flex-col items-center gap-3 sm:gap-8">
        {/* Countdown */}
        <div className="flex justify-center items-start gap-5 sm:gap-10">
          {nums.map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl font-light tabular-nums">
                {String(item.v).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.3em] mt-2 opacity-70">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Text - DONI MADHE DISNAR */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.2em] text-stone-200/90 uppercase leading-relaxed">
            WE ARE LAUNCHING OUR WEBSITE COMING SOON
          </p>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="h-4 w-[2px] bg-amber-400 shadow-[0_0_10px_#fbbf24]" />
            <span className="text-sm sm:text-base md:text-lg font-extrabold tracking-[0.26em] text-white uppercase">
              SETU IAS
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
