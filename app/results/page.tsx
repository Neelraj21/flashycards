"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  RotateCcw, 
  PlusCircle, 
  CheckCircle2, 
  XCircle,
  ExternalLink
} from "lucide-react";
import ScoreCircle from "@/components/ScoreCircle";
import Link from "next/link";

export default function ResultsPage() {
  const reviews = [
    {
      id: 1,
      type: "correct",
      question: "Describe DNA replication",
      answer: "5' to 3' direction, template strands, polymerase.",
    },
    {
      id: 2,
      type: "incorrect",
      question: "What is the capital of France?",
      answer: "Correct: Paris. You said: Lyon.",
    },
    {
        id: 3,
        type: "correct",
        question: "Explain Osmosis",
        answer: "Movement of water through semi-permeable membrane.",
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      {/* Header */}
      <div className="flex justify-start">
        <Link href="/decks">
          <Button variant="outline" className="h-12 border-2 font-bold rounded-xl flex gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to My Decks
          </Button>
        </Link>
      </div>

      {/* Score Section */}
      <div className="flex flex-col items-center gap-4 animate-in zoom-in-50 duration-700">
        <ScoreCircle score={8} total={10} />
        <h2 className="text-3xl font-black mt-4">You're a Sparkle! ✨</h2>
        <p className="text-muted-foreground font-medium text-center max-w-md">
            Excellent work! You've mastered most of this deck. Review the missed cards to reach 100%.
        </p>
      </div>

      {/* Review List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-black uppercase tracking-wider">Review your cards:</h3>
          <Badge variant="secondary" className="font-bold py-1 px-3 rounded-lg border-2">
            3 Cards Reviewed
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((card) => (
            <Card 
              key={card.id} 
              className={`p-6 border-2 rounded-2xl shadow-sm transition-all hover:shadow-md ${
                card.type === "correct" 
                  ? "border-green-500/20 bg-green-50/50 dark:bg-green-500/5 group" 
                  : "border-red-500/20 bg-red-50/50 dark:bg-red-500/5 group"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`mt-1 p-1 rounded-full ${
                  card.type === "correct" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                }`}>
                  {card.type === "correct" ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                </div>
                <div className="flex-1 space-y-3">
                  <div className="space-y-1">
                    <p className="font-bold text-lg">Q: {card.question}</p>
                    <p className="text-sm font-medium text-muted-foreground">{card.answer}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-between h-10 border-2 border-transparent group-hover:border-current transition-all font-bold rounded-xl"
                  >
                    Study this card <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col md:flex-row gap-4 justify-center py-10 border-t-2 border-border/50 border-dashed">
        <Link href="/quiz">
          <Button size="lg" className="h-16 px-10 text-xl font-black rounded-2xl gap-3 flex w-full md:w-auto">
            <RotateCcw className="w-6 h-6" /> Try Quiz Again
          </Button>
        </Link>
        <Link href="/">
          <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold border-2 rounded-2xl gap-3 flex w-full md:w-auto">
            <PlusCircle className="w-6 h-6" /> Generate More Cards
          </Button>
        </Link>
      </div>
    </div>
  );
}
