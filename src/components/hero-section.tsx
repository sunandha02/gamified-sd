import TypingAnimation from "./typing-animation";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative flex items-center justify-center min-h-screen p-4 md:p-8">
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
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <Button asChild size="lg">
                        <Link href="/login">
                            Login <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary">
                        <Link href="/login">
                            Register
                        </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="/login">
                            Sign Up
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
