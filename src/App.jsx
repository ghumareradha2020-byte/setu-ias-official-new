import React from 'react';
import CosmicGoldDustBackground from './components/CosmicGoldDustBackground';
import CompactCountdown from './components/CompactCountdown';

export default function App() {
  return (
    <div className="relative w-screen h-screen bg-[#030305] text-white overflow-hidden select-none flex flex-col justify-between">
      {/* Moving Cosmic Starfield & Golden Dust Background */}
      <CosmicGoldDustBackground />

      {/* Top Spacer */}
      <div className="h-8 sm:h-12" />

      {/* Centerpiece: Metallic "COMING SOON" + Cinematic Golden Lens Flare */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4 text-center my-auto">
        <div className="relative inline-flex flex-col items-center justify-center">
          {/* Metallic Wide-Tracked Heading */}
          <h1
            className="cinematic-chrome-text animate-title-entrance text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-[0.34em] pl-[0.34em] leading-tight relative z-10"
            aria-label="COMING SOON"
          >
            COMING SOON
          </h1>

          {/* Cinematic Golden-Amber Anamorphic Lens Flare & Horizon Streak */}
          <div className="relative w-[124%] h-6 -mt-3 sm:-mt-4 pointer-events-none z-20 flex items-center justify-center">
            {/* Primary Sharp Anamorphic Light Beam */}
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_2px_rgba(251,191,36,0.9)] animate-flare-sweep" />

            {/* Secondary Fine Gold Underscore Streak */}
            <div className="absolute top-[15px] w-[72%] h-[1px] bg-gradient-to-r from-transparent via-amber-500/75 to-transparent" />

            {/* Bright Sunburst Core Glow (positioned slightly right of center like reference) */}
            <div
              className="absolute left-[58%] top-1/2 w-24 h-10 rounded-full blur-md animate-core-pulse"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(253,224,71,0.85) 25%, rgba(245,158,11,0.45) 55%, transparent 78%)',
              }}
            />

            {/* Soft Warm Amber Ambient Bloom */}
            <div
              className="absolute left-[54%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-96 h-16 rounded-full blur-xl opacity-80"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(245,158,11,0.35) 0%, rgba(217,119,6,0.12) 55%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </main>

      {/* Bottom Section: Compact 30-Day Countdown + Exact Corner Placements */}
      <footer className="relative z-10 w-full px-6 sm:px-10 pb-6 sm:pb-8 flex flex-col items-center gap-6 sm:gap-8">
        {/* Compact 30-Day Countdown */}
        <CompactCountdown days={30} />

        {/* Bottom-Left & Bottom-Right Exact Text */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.2em] text-stone-200/90 uppercase">
            WE ARE LAUNCHING OUR WEBSITE COMING SOON
          </p>

          <div className="flex items-center gap-2.5">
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
