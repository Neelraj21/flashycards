"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sparkles, 
  Brain, 
  ArrowRight, 
  Palette, 
  BookOpen,
  Send,
  Upload,
  FileText,
  Loader2,
  Zap
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { processAndGenerate } from "@/app/actions";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"quiz" | "flashcard">("flashcard");
  const [count, setCount] = useState("10");
  const [isLoading, setIsLoading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!text && !file) return;
    
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("text", text);
      if (file) formData.append("file", file);
      formData.append("mode", mode);
      formData.append("count", count);

      await processAndGenerate(formData);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to generate content. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top duration-700">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Brain className="w-12 h-12 text-primary" />
          <h1 className="text-5xl font-black tracking-tighter lg:text-6xl">
            FlashyCards <span className="text-primary">AI</span>
          </h1>
          <Sparkles className="w-10 h-10 text-yellow-500 animate-pulse" />
        </div>
        <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
          Create stunning flashcards with AI instantly. Turn any text or URL into a complete study deck in seconds.
        </p>
      </div>

      {/* Main Generation Card */}
      <Card className="w-full max-w-4xl p-8 border-2 border-border rounded-3xl shadow-xl transition-all hover:shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column: Textarea & File */}
          <div className="lg:col-span-3 space-y-4">
            <div className="relative group">
              <Textarea 
                placeholder="Paste your text or URL here to create cards..." 
                className="min-h-[220px] text-lg p-6 rounded-2xl border-2 border-muted focus-visible:border-primary transition-all resize-none bg-muted/5 group-hover:bg-card"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                {file && (
                  <Badge variant="secondary" className="px-3 py-1 rounded-lg border-2 border-primary/20 flex gap-2 items-center">
                    <FileText className="w-3 h-3" />
                    {file.name}
                    <button onClick={() => setFile(null)} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
                <div className="text-xs font-semibold text-muted-foreground bg-background px-2 py-1 rounded-md border shadow-sm">
                  {text.length} chars
                </div>
              </div>
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden" 
              accept=".pdf,.docx,.txt"
            />
            
            <Button 
              variant="outline" 
              className="w-full h-14 border-2 border-dashed rounded-xl font-bold flex gap-2 hover:bg-primary/5 hover:border-primary/50 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-5 h-5" />
              {file ? "Change File" : "Upload Document (PDF, DOCX, TXT)"}
            </Button>
          </div>

          {/* Right Column: Options */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground pl-1 flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Generation Mode
                </label>
                <Select value={mode} onValueChange={(v) => setMode(v as any)}>
                  <SelectTrigger className="h-14 border-2 rounded-xl font-semibold">
                    <SelectValue placeholder="Choose Mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flashcard">Interactive Flashcards</SelectItem>
                    <SelectItem value="quiz">Multiple Choice Quiz</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground pl-1 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Card Count
                </label>
                <Select value={count} onValueChange={setCount}>
                  <SelectTrigger className="h-14 border-2 rounded-xl font-semibold">
                    <SelectValue placeholder="How many cards?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 Cards (Quick Burst)</SelectItem>
                    <SelectItem value="10">10 Cards (Standard)</SelectItem>
                    <SelectItem value="20">20 Cards (Deep Dive)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end pr-2 pt-4">
              <div className="p-3 bg-muted/30 rounded-full border-2 border-dashed border-muted transition-transform animate-bounce">
                <ArrowRight className="w-8 h-8 text-muted" />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Action Button */}
      <div className="mt-12 w-full max-w-4xl flex justify-center">
        <Button 
          size="lg" 
          disabled={(!text && !file) || isLoading}
          onClick={handleGenerate}
          className="h-24 px-16 text-3xl font-black rounded-[2rem] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_32px_-10px_rgba(0,0,0,0.4)] hover:-translate-y-1 active:translate-y-1 transition-all flex gap-4 group bg-primary"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-10 h-10 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              AI Flashcard Genie
              <ArrowRight className="w-10 h-10 group-hover:translate-x-2 transition-transform" />
            </>
          )}
        </Button>
      </div>

      {/* Hidden Tip */}
      <div className="mt-8 text-sm font-semibold text-muted-foreground flex items-center gap-2 opacity-50">
        <Send className="w-4 h-4" /> All data is processed securely by Llama 3.3
      </div>
    </div>
  );
}
