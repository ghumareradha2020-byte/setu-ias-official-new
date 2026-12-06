import React, { useEffect, useState } from 'react';

export default function CompactCountdown({ days = 30 }) {
  const [targetTime] = useState(() => Date.now() + days * 24 * 60 * 60 * 1000);
  const [timeLeft, setTimeLeft] = useState({
    days: days,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const diff = Math.max(0, targetTime - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const items = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="inline-flex items-center gap-3 sm:gap-5 px-5 py-2.5 rounded-full bg-white/[0.03] border border-amber-400/25 backdrop-blur-md shadow-[0_0_28px_rgba(245,158,11,0.14)] animate-float-subtle">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          <div className="flex flex-col items-center min-w-[42px] sm:min-w-[50px]">
            <span className="text-base sm:text-xl font-bold tracking-wider text-white tabular-nums">
              {item.value}
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] text-amber-300/80 uppercase mt-0.5">
              {item.label}
            </span>
          </div>
          {idx < items.length - 1 && (
            <span className="text-amber-400/45 font-light text-sm select-none">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
