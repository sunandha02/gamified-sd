"use client";

import React, { useState, useEffect } from 'react';

const Silhouettes = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Responsive scaling factor based on viewport width
  const getScale = () => {
    if (typeof window === 'undefined') return 1;
    return window.innerWidth < 768 ? 0.6 : 1;
  };

  const scale = getScale();

  const parallaxStyle = (factor: number) => ({
    transform: `translateY(${scrollY * factor}px) scale(${scale})`,
  });

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10">
      {/* Layer 3: Rearmost (Static, Blurred) */}
      <div className="silhouette-layer opacity-40" style={{ filter: 'blur(3px)', transform: `scale(${scale})` }}>
        <svg viewBox="0 0 1440 400" className="w-full h-auto" preserveAspectRatio="xMidYMin slice">
          <path d="M-50,300 Q250,150 550,250 T1150,200 T1490,280" stroke="hsl(var(--accent))" fill="none" strokeWidth="2" />
          <circle cx="200" cy="220" r="30" fill="hsl(var(--accent) / 0.5)" />
          <circle cx="800" cy="180" r="40" fill="hsl(var(--accent) / 0.5)" />
        </svg>
      </div>

      {/* Layer 2: Middle (Subtle Scroll Parallax) */}
      <div className="silhouette-layer opacity-60 scroll-animation" style={parallaxStyle(0.1)}>
        <svg viewBox="0 0 1440 400" className="w-full h-auto" preserveAspectRatio="xMidYMin slice">
          <path d="M-40,150 C200,50 400,180 600,120 S900,50 1100,150 S1480,100 1480,100" stroke="hsl(var(--primary))" fill="none" strokeWidth="3" />
          <path d="M100,120 L110,90 M110,90 L120,120 M110,90 L115,70" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" />
          <path d="M700,100 L710,70 M710,70 L720,100 M710,70 L715,50" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" />
        </svg>
      </div>

      {/* Layer 1: Foremost (Swinging) */}
      <div className="silhouette-layer swing-animation" style={{ transform: `scale(${scale})` }}>
        <svg viewBox="0 0 1440 400" className="w-full h-auto" preserveAspectRatio="xMidYMin slice">
          {/* Branch 1 */}
          <path d="M1200,0 V150 C1200,200 1100,200 1100,150 S1000,150 950,200" stroke="hsl(var(--foreground))" fill="none" strokeWidth="4" />
          {/* Leaves for Branch 1 */}
          <g fill="hsl(var(--foreground))">
            <circle cx="1150" cy="120" r="10" />
            <ellipse cx="1050" cy="130" rx="12" ry="8" />
            <circle cx="980" cy="180" r="10" />
          </g>

          {/* Branch 2 */}
          <path d="M200,0 V120 C200,180 300,180 300,120 S400,120 450,180" stroke="hsl(var(--foreground))" fill="none" strokeWidth="4" />
          {/* Leaves for Branch 2 */}
          <g fill="hsl(var(--foreground))">
            <circle cx="250" cy="90" r="10" />
            <ellipse cx="350" cy="100" rx="12" ry="8" />
            <circle cx="420" cy="160" r="10" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Silhouettes;
