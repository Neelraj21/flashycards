"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ArrowLeft, 
  ArrowRight, 
  Info, 
} from "lucide-react";
import QuizOption from "@/components/QuizOption";
import Link from "next/link";
import { QuizItem } from "@/lib/ai";

function QuizContent() {
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    const data = searchParams.get("data");
    if (data) {
      try {
        setQuestions(JSON.parse(data));
      } catch (e) {
        console.error("Failed to parse quiz data", e);
      }
    }
  }, [searchParams]);

  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <p className="text-xl font-bold">No quiz data found.</p>
        <Link href="/">
          <Button variant="outline">Go Back Home</Button>
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];
  const totalSteps = questions.length;

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      {/* Header */}
      <div className="flex items-center gap-8">
        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-sm font-bold uppercase tracking-wider text-muted-foreground pl-1">
            <span>Quiz Progress</span>
            <span>{currentStep + 1} / {totalSteps}</span>
          </div>
          <div className="flex gap-1 h-3">
            {questions.map((_, i) => (
              <div 
                key={i} 
                className={`flex-1 rounded-full transition-all duration-500 ${
                  i <= currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
        <Link href="/results">
          <Button variant="outline" className="h-12 px-6 border-2 font-bold rounded-xl flex gap-2 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all">
            Finish Quiz
          </Button>
        </Link>
      </div>

      {/* Question Card */}
      <Card className="p-12 border-2 border-border rounded-[2rem] shadow-xl bg-card transition-all relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[4rem] flex items-center justify-center">
            <span className="text-4xl font-black text-primary/20">Q{currentStep + 1}</span>
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold leading-tight max-w-[90%]">
            Q: {currentQuestion.question}
          </h2>
        </div>
      </Card>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((opt, idx) => (
          <QuizOption 
            key={idx}
            label={String.fromCharCode(65 + idx)} 
            text={opt.replace(/^[A-D]\.\s*/, "")} 
            isSelected={selectedOption === idx}
            onClick={() => setSelectedOption(idx)}
          />
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between pt-8">
        <Button 
          variant="outline" 
          disabled={currentStep === 0}
          className="h-14 px-8 border-2 rounded-2xl font-bold flex gap-3 hover:bg-muted"
          onClick={() => {
            setCurrentStep(Math.max(0, currentStep - 1));
            setSelectedOption(null);
          }}
        >
          <ArrowLeft className="w-5 h-5" /> Previous
        </Button>

        <Button 
          variant="secondary" 
          className="h-14 px-8 border-2 border-transparent rounded-2xl font-bold flex gap-3 hover:border-primary/50"
          onClick={() => alert(currentQuestion.explanation)}
        >
          <Info className="w-5 h-5" /> Explain this Card
        </Button>

        <Button 
          className="h-14 px-10 rounded-2xl font-black text-lg flex gap-3 group"
          onClick={() => {
            if (currentStep < totalSteps - 1) {
              setCurrentStep(currentStep + 1);
              setSelectedOption(null);
            } else {
              window.location.href = "/results";
            }
          }}
        >
          {currentStep === totalSteps - 1 ? "Finish" : "Next"} <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div>Loading quiz...</div>}>
      <QuizContent />
    </Suspense>
  );
}
