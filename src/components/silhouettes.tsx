"use client";

import { useEffect, useState } from 'react';

const BranchSVG = ({ className, children, ...props }: React.SVGProps<SVGSVGElement> & { children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

export default function Silhouettes() {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="silhouette-container">
      {/* Far Layer (Static, Blurred) */}
      <div className="parallax-layer" style={{ filter: 'blur(3px)', opacity: 0.4 }}>
        <BranchSVG className="absolute top-[-5%] left-[-10%] w-[40%] h-auto text-primary" style={{ transform: 'rotate(-15deg)' }}>
          <path d="M100,200 C100,100 0,150 50,50 S150,0 100,0" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <circle cx="70" cy="90" r="4" fill="currentColor" />
        </BranchSVG>
        <BranchSVG className="absolute top-[-10%] right-[-15%] w-[50%] h-auto text-primary" style={{ transform: 'rotate(20deg) scaleX(-1)' }}>
          <path d="M100,200 C100,100 200,150 150,50 S50,0 100,0" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="150" cy="50" r="6" fill="currentColor" />
          <circle cx="130" cy="100" r="3" fill="currentColor" />
        </BranchSVG>
      </div>

      {/* Mid Layer (Scroll Parallax) */}
      <div className="parallax-layer" style={{ transform: `translateY(${offsetY * 0.2}px)`, opacity: 0.6 }}>
        <BranchSVG className="absolute top-[5%] right-[-5%] w-[35%] h-auto text-primary" style={{ transform: 'rotate(10deg) scaleX(-1)' }}>
          <path d="M100,200 C50,150 150,100 100,0" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M100,100 Q 120,80 140,90" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="140" cy="90" r="4" fill="currentColor" />
        </BranchSVG>
        <BranchSVG className="absolute top-[2%] left-[5%] w-[30%] h-auto text-secondary" style={{ transform: 'rotate(-5deg)' }}>
          <path d="M100,0 C150,50 50,150 100,200" fill="none" stroke="currentColor" strokeWidth="2" />
        </BranchSVG>
      </div>

      {/* Near Layer (Swaying) */}
      <div className="parallax-layer swing-animation" style={{ opacity: 0.8 }}>
        <BranchSVG className="absolute top-[-8%] left-[15%] w-[60%] h-auto text-primary" style={{ transform: 'rotate(5deg)' }}>
          <path d="M50,200 C 80,100, 10,40, 100,0" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M80,120 C 60,100, 70,70, 50,60" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="60" r="8" fill="currentColor" />
        </BranchSVG>
         <BranchSVG className="absolute top-[-5%] right-[10%] w-[45%] h-auto text-accent" style={{ transform: 'rotate(-8deg) scaleX(-1)' }}>
          <path d="M150,200 C 120,100, 190,40, 100,0" fill="none" stroke="currentColor" strokeWidth="3" />
           <circle cx="120" cy="80" r="6" fill="currentColor" />
        </BranchSVG>
      </div>
    </div>
  );
}
