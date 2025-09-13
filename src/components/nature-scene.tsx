"use client";

import { useEffect, useState } from 'react';

const Tree = () => (
  <svg className="absolute top-0 right-0 h-full w-auto nature-scene-tree" viewBox="0 0 400 600" preserveAspectRatio="xMaxYMid slice">
    <g transform="translate(150 0)">
      {/* Trunk */}
      <path d="M200,600 v-200 c-20,-20 -40,-40 -80,-60" stroke="#8B5A2B" strokeWidth="20" fill="none" />
      {/* Branches */}
      <path d="M120,340 q40,-60 100,-80" stroke="#8B5A2B" strokeWidth="15" fill="none" id="branch1" />
      <path d="M165,260 q-50,-30 -80,-80" stroke="#8B5A2B" strokeWidth="12" fill="none" id="branch2" />
      <path d="M95,180 q30,-50 80,-60" stroke="#8B5A2B" strokeWidth="10" fill="none" id="branch3" />
    </g>
  </svg>
);

const Leaf = ({ style, ...props }: { style: React.CSSProperties }) => (
  <svg width="20" height="20" viewBox="0 0 100 100" className="absolute nature-scene-leaf" style={style} {...props}>
    <path d="M50 0 C20 20, 20 80, 50 100 C80 80, 80 20, 50 0 Z" fill="#60A561" transform="rotate(30 50 50)" />
  </svg>
);

const Flower = ({ style, ...props }: { style: React.CSSProperties }) => (
  <svg width="25" height="25" viewBox="0 0 100 100" className="absolute nature-scene-flower" style={style} {...props}>
    {[0, 72, 144, 216, 288].map(angle => (
      <ellipse key={angle} cx="50" cy="50" rx="20" ry="45" fill="#F4C2D7" transform={`rotate(${angle} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="15" fill="#FFDB58" />
  </svg>
);

const Bird = ({ className, style }: { className: string; style: React.CSSProperties }) => (
  <svg width="40" height="30" viewBox="0 0 100 75" className={`nature-scene-bird ${className}`} style={style}>
    <path d="M0,25 Q25,0 50,25 T100,25" stroke="#87CEEB" strokeWidth="8" fill="none" />
    <path d="M25,25 Q50,50 75,25" stroke="#87CEEB" strokeWidth="8" fill="none" />
  </svg>
);

export default function NatureScene() {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

  // Branch positions (approximate from SVG)
  const branches = [
    { x: '75%', y: '45%' }, // branch1 end
    { x: '60%', y: '30%' }, // branch2 end
    { x: '70%', y: '20%' }, // branch3 end
  ];

  return (
    <div className="nature-scene-container nature-scene-animation">
      <Tree />

      {/* Falling Leaves */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Leaf key={`leaf-${i}`} style={{
          left: `${Math.random() * 40 + 55}%`,
          top: `${Math.random() * 40}%`,
          animationDuration: `${Math.random() * 5 + 7}s`,
          animationDelay: `${Math.random() * 5 + 2}s`, // Start after tree slides in
        }}/>
      ))}

      {/* Blossoming Flowers */}
      {branches.flatMap((branch, bIndex) => 
        Array.from({ length: 3 }).map((_, fIndex) => {
            const offsetX = (Math.random() - 0.5) * 10;
            const offsetY = (Math.random() - 0.5) * 10;
            return (
                <Flower key={`flower-${bIndex}-${fIndex}`} style={{
                    left: `calc(${branch.x} + ${offsetX}%)`,
                    top: `calc(${branch.y} + ${offsetY}%)`,
                    animationDelay: `${Math.random() * 2 + 3}s`, // Start after leaves start falling
                }} />
            )
        })
      )}

      {/* Flying Birds */}
      <Bird className="bird-1" style={{ animationDuration: '10s', animationDelay: '2.5s' }} />
      <Bird className="bird-2" style={{ animationDuration: '12s', animationDelay: '4s' }} />
    </div>
  );
}
