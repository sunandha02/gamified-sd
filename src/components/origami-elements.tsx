"use client";

import { useEffect, useState } from 'react';

const OrigamiBird = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    className={className}
    {...props}
  >
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10 50 L50 10 L90 50 L50 40 Z" fill="hsl(var(--primary) / 0.8)" />
      <path d="M50 40 L50 90 L10 50" fill="hsl(var(--primary) / 0.6)" />
      <path d="M50 40 L50 90 L90 50" fill="hsl(var(--primary) / 0.9)" />
    </g>
  </svg>
);

const OrigamiLantern = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 150"
    className={className}
    {...props}
  >
    <line x1="50" y1="0" x2="50" y2="30" stroke="currentColor" strokeWidth="1" />
    <g transform="translate(0, 30)">
      <path d="M20 0 C0 10, 0 80, 20 90 L80 90 C100 80, 100 10, 80 0 Z" fill="hsl(var(--accent) / 0.6)" stroke="currentColor" strokeWidth="1.5" />
      <rect x="20" y="0" width="60" height="90" fill="hsl(var(--accent) / 0.2)" />
      <line x1="35" y1="0" x2="35" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="65" y1="0" x2="65" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
    </g>
  </svg>
);

export default function OrigamiElements() {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="decorative-container">
      {/* Background Birds Layer (slowest) */}
      <div className="parallax-layer" style={{ transform: `translateY(${offsetY * 0.1}px)`, opacity: 0.7 }}>
        <OrigamiBird className="fly-animation w-20 h-20 text-secondary" style={{ animationDuration: '30s', animationDelay: '5s', top: '15%' }} />
        <OrigamiBird className="fly-animation w-16 h-16 text-secondary" style={{ animationDuration: '35s', animationDelay: '15s', top: '25%' }} />
      </div>

      {/* Midground Birds Layer */}
      <div className="parallax-layer" style={{ transform: `translateY(${offsetY * 0.3}px)`, opacity: 0.9 }}>
        <OrigamiBird className="fly-animation w-24 h-24 text-primary" style={{ animationDuration: '25s', animationDelay: '0s', top: '10%' }} />
        <OrigamiBird className="fly-animation w-12 h-12 text-primary" style={{ animationDuration: '28s', animationDelay: '10s', top: '20%' }} />
      </div>

      {/* Lanterns Layer (gentle sway) */}
      <div className="parallax-layer" style={{ transform: `translateY(${offsetY * 0.2}px)` }}>
        <div className="relative w-full h-full">
            <div className="absolute top-[-20px] left-[10%] w-24 h-auto sway-animation" style={{ animationDuration: '10s' }}>
                <OrigamiLantern className="w-full h-full text-accent bloom-animation" />
            </div>
            <div className="absolute top-[-10px] left-[30%] w-20 h-auto sway-animation" style={{ animationDuration: '8s', animationDelay: '-2s' }}>
                <OrigamiLantern className="w-full h-full text-accent bloom-animation" style={{ animationDelay: '-1s' }} />
            </div>
            <div className="absolute top-[-15px] right-[30%] w-20 h-auto sway-animation" style={{ animationDuration: '9s', animationDelay: '-1s' }}>
                <OrigamiLantern className="w-full h-full text-accent bloom-animation" style={{ animationDelay: '-2s' }}/>
            </div>
            <div className="absolute top-[-25px] right-[10%] w-24 h-auto sway-animation" style={{ animationDuration: '11s', animationDelay: '-3s' }}>
                <OrigamiLantern className="w-full h-full text-accent bloom-animation" style={{ animationDelay: '-0.5s' }} />
            </div>
        </div>
      </div>
    </div>
  );
}
