import { Card, CardContent } from "@/components/ui/card";
import LoginForm from "./login-form";
import TypingAnimation from "./typing-animation";
import { useState } from "react";

export default function HeroSection() {
    const [showConfetti, setShowConfetti] = useState(false);

    const handleLoginSuccess = () => {
      setShowConfetti(true);
    };

    return (
        <section className="relative flex items-center justify-center min-h-screen p-4 md:p-8">
             {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {[...Array(150)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-yellow-400 w-2 h-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `fall ${Math.random() * 2 + 3}s linear ${Math.random() * 5}s infinite`,
                animationFillMode: 'forwards',
                opacity: Math.random(),
              }}
            />
          ))}
        </div>
      )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">
                <div className="flex flex-col justify-center text-left">
                    <TypingAnimation
                        texts={[
                            "Welcome to GameX.",
                            "Explore new worlds.",
                            "Challenge your skills.",
                            "Join the community."
                        ]}
                    />
                    <p className="text-lg text-gray-600 mt-4">
                        Your adventure starts here. Discover, play, and connect with gamers from around the world.
                    </p>
                </div>
                <div>
                    <Card className="w-full bg-white/10 backdrop-blur-lg border-white/20 text-white shadow-2xl">
                        <CardContent className="p-6">
                            <LoginForm onLoginSuccess={handleLoginSuccess} />
                        </CardContent>
                    </Card>
                </div>
            </div>
            <style jsx>{`
                @keyframes fall {
                from {
                    transform: translateY(-10vh) rotate(0deg);
                }
                to {
                    transform: translateY(110vh) rotate(720deg);
                }
                }
            `}</style>
        </section>
    )
}
