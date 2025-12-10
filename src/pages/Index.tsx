import { useState, useRef } from "react";
import { Hero } from "@/components/landing/Hero";
import { AboutSection } from "@/components/landing/AboutSection";
import { ValueSection } from "@/components/landing/ValueSection";
import { ChallengeDays } from "@/components/landing/ChallengeDays";
import { ForWhoSection } from "@/components/landing/ForWhoSection";
import { CreatorSection } from "@/components/landing/CreatorSection";
import { CtaBanner } from "@/components/landing/CtaBanner";
import { QuizModal } from "@/components/landing/QuizModal";
import { Footer } from "@/components/landing/Footer";

const CHECKOUT_URL = "https://pay.kiwify.com.br/mRbijgS";

const Index = () => {
  const [quizOpen, setQuizOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const openQuiz = () => setQuizOpen(true);
  const closeQuiz = () => setQuizOpen(false);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Hero onStartQuiz={openQuiz} onScrollToContent={scrollToContent} />
      
      <div ref={contentRef}>
        <AboutSection />
      </div>
      
      <ValueSection />
      <ChallengeDays onStartQuiz={openQuiz} />
      <ForWhoSection />
      <CreatorSection />
      <CtaBanner onStartQuiz={openQuiz} />
      <Footer />

      <QuizModal 
        isOpen={quizOpen} 
        onClose={closeQuiz} 
        checkoutUrl={CHECKOUT_URL}
      />
    </div>
  );
};

export default Index;
