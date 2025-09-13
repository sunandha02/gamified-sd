"use client";

import { useEffect, useState } from 'react';

const Leaf = ({ className, style, ...props }: React.SVGProps<SVGSVGElement> & { style: React.CSSProperties }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    className={className}
    style={style}
    {...props}
  >
    <path
      d="M50 0 C20 20, 20 80, 50 100 C80 80, 80 20, 50 0 Z"
      fill="currentColor"
      transform="rotate(30 50 50)"
    />
  </svg>
);

const Flower = ({ className, style, ...props }: React.SVGProps<SVGSVGElement> & { style: React.CSSProperties }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    className={className}
    style={style}
    {...props}
  >
    {[0, 72, 144, 216, 288].map(angle => (
      <ellipse
        key={angle}
        cx="50"
        cy="50"
        rx="20"
        ry="45"
        fill="currentColor"
        transform={`rotate(${angle} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="15" fill="hsl(50, 100%, 80%)" />
  </svg>
);


const MobileElement = ({
  children,
  top,
  left,
  animationDuration,
  animationDelay,
}: {
  children: React.ReactNode;
  top: string;
  left: string;
  animationDuration: string;
  animationDelay: string;
}) => {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) return null;

  return (
    <div
      className="absolute"
      style={{
        top,
        left,
        animation: `float ${animationDuration} ease-in-out infinite alternate ${animationDelay}`,
      }}
    >
      <div className="sway-animation" style={{ animationDuration: '6s', animationDelay }}>
        {children}
      </div>
    </div>
  );
};


export default function HangingMobile() {
  const elements = [
    { type: Leaf, color: 'text-green-200', size: 'w-12 h-12', top: '5%', left: '15%', duration: '5s', delay: '0s' },
    { type: Flower, color: 'text-pink-200', size: 'w-10 h-10', top: '15%', left: '30%', duration: '7s', delay: '1s' },
    { type: Leaf, color: 'text-yellow-100', size: 'w-8 h-8', top: '10%', left: '50%', duration: '4s', delay: '0.5s' },
    { type: Flower, color: 'text-pink-300', size: 'w-14 h-14', top: '2%', left: '70%', duration: '8s', delay: '2s' },
    { type: Leaf, color: 'text-green-300', size: 'w-10 h-10', top: '20%', left: '85%', duration: '6s', delay: '1.5s' },
  ];

  return (
    <div className="decorative-container">
      {elements.map((el, i) => (
        <MobileElement
          key={i}
          top={el.top}
          left={el.left}
          animationDuration={el.duration}
          animationDelay={el.delay}
        >
          <el.type className={`${el.size} ${el.color}`} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }} />
        </MobileElement>
      ))}
    </div>
  );
}
