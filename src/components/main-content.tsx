'use client';
import { useState } from 'react';
import Footer from './footer';
import LectureSlideshow from './lecture-slideshow';
import GameSection from './game-section';
import EnvironmentalPictures from './environmental-pictures';
import HeroSection from './hero-section';
import ContactForm from './contact-form';
import { AuthModal } from './auth-modal';

export default function MainContent() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleProtectedClick = (e: React.MouseEvent) => {
    // This function will stop the default link behavior and open the modal instead.
    // We attach it to the parent container of protected sections.
    e.preventDefault();
    setIsAuthModalOpen(true);
  };

  return (
    <>
      <div className="flex flex-col min-h-screen text-foreground animate-fade-in duration-1000">
        <div className="flex-grow">
          <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="space-y-12">
              <HeroSection />
              <div onClickCapture={handleProtectedClick}>
                <EnvironmentalPictures />
              </div>
              <div onClickCapture={handleProtectedClick}>
                <GameSection />
              </div>
              <div onClickCapture={handleProtectedClick}>
                <LectureSlideshow />
              </div>
              <div onClickCapture={handleProtectedClick}>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
        <div onClickCapture={handleProtectedClick}>
          <Footer />
        </div>
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
}
