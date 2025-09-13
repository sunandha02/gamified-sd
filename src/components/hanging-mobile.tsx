"use client";

import React from 'react';

const MobileElement = ({ children, duration, delay }: { children: React.ReactNode, duration: string, delay: string }) => (
    <div
        className="absolute top-0 swing-animation"
        style={{
            animationDuration: duration,
            animationDelay: delay,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
        }}
    >
        {children}
    </div>
);

const Leaf = ({ color, path, size, style }: { color: string, path: string, size: string, style?: React.CSSProperties }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
        <path d={path} fill={color} />
    </svg>
);

const Flower = ({ color, style }: { color: string, style?: React.CSSProperties }) => (
    <svg width="40" height="40" viewBox="0 0 100 100" style={style}>
        <circle cx="50" cy="50" r="20" fill={color} />
        <circle cx="50" cy="30" r="12" fill="white" />
        <circle cx="50" cy="70" r="12" fill="white" />
        <circle cx="30" cy="50" r="12" fill="white" />
        <circle cx="70" cy="50" r="12" fill="white" />
        <circle cx="50" cy="50" r="10" fill="yellow" />
    </svg>
);


const HangingMobile = () => {
    const elements = [
        // Left side
        { type: 'leaf', color: '#A8D8B9', path: "M50 0 C0 20, 0 80, 50 100 C100 80, 100 20, 50 0 Z", size: "60", x: '15%', y: '10%', duration: '5s', delay: '0s' },
        { type: 'flower', color: '#F7C5CC', x: '25%', y: '30%', duration: '7s', delay: '1s' },
        { type: 'leaf', color: '#F9E4A6', path: "M50 0 C10 50, 10 50, 50 100 C90 50, 90 50, 50 0 Z", size: "50", x: '10%', y: '50%', duration: '6s', delay: '0.5s' },

        // Right side
        { type: 'leaf', color: '#A8D8B9', path: "M50 0 C100 50, 0 50, 50 100 C0 50, 100 50, 50 0 Z", size: "70", x: '80%', y: '15%', duration: '8s', delay: '0.2s' },
        { type: 'flower', color: '#F9E4A6', x: '70%', y: '40%', duration: '5.5s', delay: '1.5s' },
        { type: 'leaf', color: '#F7C5CC', path: "M50 0 Q 80 40 50 100 Q 20 40 50 0", size: "60", x: '85%', y: '60%', duration: '6.5s', delay: '0.8s' },
    ];

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10">
            {elements.map((el, i) => (
                <MobileElement key={i} duration={el.duration} delay={el.delay}>
                    <div style={{ position: 'absolute', left: el.x, top: el.y }}>
                        <svg width="2" height="150" style={{ position: 'absolute', top: '-140px', left: '50%', transform: 'translateX(-50%)' }}>
                            <line x1="1" y1="0" x2="1" y2="150" stroke="#ccc" strokeWidth="1" />
                        </svg>
                        {el.type === 'leaf' && el.path && el.size && <Leaf color={el.color} path={el.path} size={el.size} />}
                        {el.type === 'flower' && <Flower color={el.color} />}
                    </div>
                </MobileElement>
            ))}
        </div>
    );
};

export default HangingMobile;
