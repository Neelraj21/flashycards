"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  ArrowRight, 
  Lightbulb, 
  ChevronLeft,
  LayoutGrid
} from "lucide-react";
import Flashcard from "@/components/Flashcard";
import Link from "next/link";
import { FlashcardItem } from "@/lib/ai";

function FlashcardContent() {
  const searchParams = useSearchParams();
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [currentCard, setCurrentCard] = useState(0);

  useEffect(() => {
    const data = searchParams.get("data");
    if (data) {
      try {
        setCards(JSON.parse(data));
      } catch (e) {
        console.error("Failed to parse flashcard data", e);
      }
    }
  }, [searchParams]);

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <p className="text-xl font-bold">No flashcard data found.</p>
        <Link href="/">
          <Button variant="outline">Go Back Home</Button>
        </Link>
      </div>
    );
  }

  const totalCards = cards.length;
  const current = cards[currentCard];

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-12 h-full flex flex-col">
      {/* Navigation & Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
             <Button variant="ghost" size="icon" className="rounded-xl hover:bg-muted border-2 border-transparent hover:border-border">
                <ChevronLeft className="w-6 h-6" />
             </Button>
          </Link>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold">AI Generated Deck</h2>
            <div className="flex gap-1.5 mt-1">
              {cards.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-8 h-1.5 rounded-full transition-all ${
                    i === currentCard ? "bg-primary w-12" : "bg-muted hover:bg-muted/80 cursor-pointer"
                  }`}
                  onClick={() => setCurrentCard(i)}
                />
              ))}
            </div>
          </div>
        </div>
        
        <Link href="/">
          <Button variant="outline" className="h-12 border-2 font-bold rounded-xl flex gap-2">
            <LayoutGrid className="w-4 h-4" /> Back to My Decks
          </Button>
        </Link>
      </div>

      {/* Flashcard Area */}
      <div className="flex-1 flex items-center justify-center relative py-20 px-4">
        {/* Previous Card Suggestion */}
        {currentCard > 0 && (
          <div className="hidden lg:block absolute left-4 transform -rotate-6 scale-90 opacity-10 select-none pointer-events-none">
             <Flashcard 
                topic={cards[currentCard - 1].front} 
                hint={cards[currentCard - 1].hint} 
                backContent={cards[currentCard - 1].back} 
              />
          </div>
        )}

        {/* Next Card Suggestion */}
        {currentCard < totalCards - 1 && (
          <div className="hidden lg:block absolute right-4 transform rotate-6 scale-90 opacity-10 select-none pointer-events-none">
             <Flashcard 
                topic={cards[currentCard + 1].front} 
                hint={cards[currentCard + 1].hint} 
                backContent={cards[currentCard + 1].back} 
              />
          </div>
        )}

        {/* Main Central Card */}
        <div className="relative z-10 w-full flex justify-center animate-in zoom-in-95 duration-500">
          <Flashcard 
            topic={current.front} 
            hint={current.hint} 
            backContent={current.back} 
          />
          
          <div className="absolute -top-4 w-4 h-4 bg-primary rounded-full shadow-lg border-2 border-background" />
          <div className="absolute -bottom-4 w-4 h-4 bg-primary rounded-full shadow-lg border-2 border-background" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-8">
        <div className="flex items-center justify-center gap-4 w-full max-w-lg">
            <Button 
              variant="outline" 
              disabled={currentCard === 0}
              className="h-16 flex-1 border-2 rounded-2xl font-black text-lg gap-3 hover:bg-muted active:translate-y-1 transition-all"
              onClick={() => setCurrentCard(Math.max(0, currentCard - 1))}
            >
              <ArrowLeft className="w-5 h-5" /> Previous
            </Button>

            <Button 
                variant="secondary" 
                className="h-16 px-10 border-2 border-transparent rounded-2xl font-black text-lg gap-3 hover:border-primary/30 active:translate-y-1 transition-all"
                onClick={() => alert(`Hint: ${current.hint}`)}
            >
                <Lightbulb className="w-6 h-6 text-yellow-500" />
                Show Hint
            </Button>

            <Button 
                className="h-16 flex-1 rounded-2xl font-black text-lg gap-3 group active:translate-y-1 transition-all"
                onClick={() => {
                  if (currentCard < totalCards - 1) {
                    setCurrentCard(currentCard + 1);
                  } else {
                    window.location.href = "/results";
                  }
                }}
            >
                {currentCard === totalCards - 1 ? "Finish" : "Next"} <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
        </div>

        <div className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em]">
            Card {currentCard + 1} of {totalCards}
        </div>
      </div>
    </div>
  );
}

export default function FlashcardPage() {
  return (
    <Suspense fallback={<div>Loading cards...</div>}>
      <FlashcardContent />
    </Suspense>
  );
}
