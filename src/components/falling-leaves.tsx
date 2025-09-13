"use client";

import { useEffect, useState } from 'react';

export default function FallingLeaves() {
  const [leaves, setLeaves] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const createLeaf = (id: number) => {
      const style = {
        left: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 5 + 5}s`, // 5 to 10 seconds
        animationDelay: `${Math.random() * 5}s`,
        transform: `scale(${Math.random() * 0.5 + 0.5})`,
      };
      return <div key={id} className="leaf" style={style}></div>;
    };

    const generatedLeaves = Array.from({ length: 20 }).map((_, i) => createLeaf(i));
    setLeaves(generatedLeaves);
  }, []);

  return <div className="leaf-container">{leaves}</div>;
}
