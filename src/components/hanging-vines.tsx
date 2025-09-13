"use client";

import { useEffect, useState } from 'react';

const VINE_CONFIG = [
  { left: '10%', animationDelay: '0s' },
  { left: '25%', animationDelay: '-2s' },
  { left: '75%', animationDelay: '-5s' },
  { left: '90%', animationDelay: '-8s' },
];

const LEAF_CONFIG = [
  { top: '20%', left: '-10px', animationDelay: '-1s' },
  { top: '40%', left: '5px', animationDelay: '-3s' },
  { top: '60%', left: '-15px', animationDelay: '-5s' },
  { top: '80%', left: '2px', animationDelay: '-7s' },
];

const FLOWER_CONFIG = [
  { top: '30%', left: '8px', animationDelay: '-2.5s' },
  { top: '70%', left: '-12px', animationDelay: '-6s' },
];

export default function HangingVines() {
  const [vines, setVines] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generatedVines = VINE_CONFIG.map((vineStyle, vineIndex) => (
      <div key={`vine-${vineIndex}`} className="vine" style={vineStyle}>
        {LEAF_CONFIG.map((leafStyle, leafIndex) => (
          <div key={`leaf-${vineIndex}-${leafIndex}`} className="leaf" style={leafStyle} />
        ))}
        {FLOWER_CONFIG.map((flowerStyle, flowerIndex) => (
          <div key={`flower-${vineIndex}-${flowerIndex}`} className="flower" style={flowerStyle} />
        ))}
      </div>
    ));
    setVines(generatedVines);
  }, []);

  return <div className="hanging-vines-container">{vines}</div>;
}
