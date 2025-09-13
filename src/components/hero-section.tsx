import TypingAnimation from "./typing-animation";

export default function HeroSection() {
    return (
        <section className="relative flex items-center justify-center min-h-[calc(100vh-80px)] p-4 md:p-8 pt-20">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto w-full">
                <TypingAnimation
                    texts={[
                        "Welcome to GameX.",
                        "Explore new worlds.",
                        "Challenge your skills.",
                        "Join the community."
                    ]}
                />
                <p className="text-lg text-gray-600 mt-4 max-w-2xl">
                    Your adventure starts here. Discover, play, and connect with gamers from around the world.
                </p>
            </div>
        </section>
    )
}
