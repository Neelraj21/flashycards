"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizOptionProps {
  label: string;
  text: string;
  isSelected?: boolean;
  status?: "correct" | "incorrect" | "default";
  onClick?: () => void;
}

export default function QuizOption({ label, text, isSelected, status = "default", onClick }: QuizOptionProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className={cn(
        "h-20 w-full justify-start gap-4 px-6 text-lg border-2 rounded-2xl transition-all duration-200",
        isSelected && "border-primary bg-primary/5 ring-2 ring-primary ring-offset-2",
        status === "correct" && "border-green-500 bg-green-50 text-green-700 hover:bg-green-100",
        status === "incorrect" && "border-red-500 bg-red-50 text-red-700 hover:bg-red-100",
        !isSelected && status === "default" && "hover:border-primary/50 hover:bg-muted/50"
      )}
    >
      <span className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold",
        isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30 text-muted-foreground"
      )}>
        {label}
      </span>
      <span className="font-medium">{text}</span>
    </Button>
  );
}
