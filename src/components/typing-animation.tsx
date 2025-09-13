"use client";

export default function TypingAnimation() {
  return (
    <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
      <span
        className="overflow-hidden whitespace-nowrap border-r-4 border-r-primary pr-2"
        style={{
          animation: "typing 2s steps(40, end), blink-caret .75s step-end infinite",
          animationFillMode: "forwards"
        }}
      >
        Welcome to GameX
      </span>
    </h1>
  );
}
