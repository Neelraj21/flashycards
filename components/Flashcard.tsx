"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";

interface FlashcardProps {
  topic: string;
  hint: string;
  backContent: string;
}

export default function Flashcard({ topic, hint, backContent }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-md h-80 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full text-center transition-all duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <Card className="absolute backface-hidden w-full h-full flex flex-col items-center justify-center p-8 border-2 border-primary rounded-2xl bg-card shadow-lg">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Topic: {topic}</h3>
          <p className="text-xl font-bold mb-8">{topic}</p>
          <div className="mt-auto text-center">
            <p className="text-sm text-muted-foreground italic mb-2">Hint: {hint}</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Tap to flip</p>
          </div>
        </Card>

        {/* Back */}
        <Card 
          className="absolute backface-hidden w-full h-full flex items-center justify-center p-8 border-2 border-primary rounded-2xl bg-primary text-primary-foreground shadow-lg"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="text-center">
            <p className="text-xl font-medium">{backContent}</p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
