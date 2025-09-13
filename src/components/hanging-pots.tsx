"use client";

import React from 'react';

const pots = [
  {
    id: 1,
    position: { left: '10%', top: '0px' },
    potColor: '#F5E6D3', // light beige
    animationDelay: '0s',
    scale: 0.8,
  },
  {
    id: 2,
    position: { right: '12%', top: '20px' },
    potColor: '#D4E9E2', // mint
    animationDelay: '1.5s',
    scale: 0.9,
  },
  {
    id: 3,
    position: { left: '25%', top: '40px' },
    potColor: '#F5DDDD', // soft pink
    animationDelay: '3s',
    scale: 0.7,
  },
  {
    id: 4,
    position: { right: '28%', top: '10px' },
    potColor: '#E2EAF5', // soft blue
    animationDelay: '4.5s',
    scale: 0.85,
  },
];

const Pot = ({ potColor, scale }: { potColor: string; scale: number }) => (
  <svg
    width={100 * scale}
    height={200 * scale}
    viewBox="0 0 100 200"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Rope */}
    <line x1="50" y1="0" x2="50" y2="70" stroke="#8B5A2B" strokeWidth="2" />

    {/* Pot */}
    <path
      d="M20 70 Q50 80 80 70 L90 120 Q50 140 10 120 Z"
      fill={potColor}
      stroke="#C19A6B"
      strokeWidth="2"
    />

    {/* Plants */}
    <g fill="#6B8E23">
      {/* Plant 1 */}
      <path d="M50 70 C40 50, 30 60, 35 40" stroke="#556B2F" strokeWidth="2" fill="none" />
      <circle cx="35" cy="40" r="8" />
      <circle cx="38" cy="48" r="7" />
      
      {/* Plant 2 */}
      <path d="M50 70 C60 55, 70 65, 65 45" stroke="#556B2F" strokeWidth="2" fill="none" />
      <circle cx="65" cy="45" r="8" />
      <circle cx="68" cy="53" r="7" />
      
      {/* Vine */}
      <path d="M20 100 C10 120, 25 140, 15 160" stroke="#556B2F" strokeWidth="2" fill="none" />
      <circle cx="18" cy="115" r="5" />
      <circle cx="20" cy="135" r="5" />
      <circle cx="15" cy="160" r="5" />
    </g>
  </svg>
);


export default function HangingPots() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
      {pots.map(pot => (
        <div
          key={pot.id}
          className="hanging-pot"
          style={{
            ...pot.position,
            animationDuration: `${Math.random() * 5 + 5}s`, // 5-10s
            animationDelay: pot.animationDelay,
          }}
        >
          <Pot potColor={pot.potColor} scale={pot.scale} />
        </div>
      ))}
    </div>
  );
}
