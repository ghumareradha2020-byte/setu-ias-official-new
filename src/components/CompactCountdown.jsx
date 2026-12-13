import React, { useEffect, useState } from 'react';

export default function CompactCountdown() {
  // 👇 PUNE - PROPER - LAUNCH DATE
  // 15 Jan 2027 - Sakali 10:00 AM - Pune Time (Asia/Kolkata +05:30)
  // 17 Days pahije asel tar hi Date badal: "2026-12-30T10:00:00+05:30"
  const LAUNCH_DATE_STR = "2027-01-15T10:00:00+05:30";

  const getPuneNow = () => {
    // Phone USA / UK / kuthehi aso - Pune chach Time ghenar
    const now = new Date();
    const puneTimeStr = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    return new Date(puneTimeStr).getTime();
  };

  const getTimeLeft = () => {
    const launch = new Date(LAUNCH_DATE_STR).getTime();
    const now = getPuneNow();
    const diff = Math.max(0, launch - now);
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
