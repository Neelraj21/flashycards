import { Skeleton } from "@/components/ui/skeleton";
import { Brain } from "lucide-react";

export default function LoadingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-pulse">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <Brain className="w-24 h-24 text-primary relative z-10" />
      </div>
      
      <div className="space-y-4 w-full max-w-md text-center">
        <Skeleton className="h-10 w-3/4 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-1/2 mx-auto rounded-lg" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <Skeleton className="h-48 rounded-3xl" />
        <div className="space-y-4">
          <Skeleton className="h-14 rounded-xl" />
          <Skeleton className="h-14 rounded-xl" />
          <div className="flex justify-end pt-4">
            <Skeleton className="h-12 w-12 rounded-full" />
          </div>
        </div>
      </div>

      <Skeleton className="h-20 w-80 rounded-3xl mt-8" />
      
      <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest animate-bounce">
        Consulting the AI Genie...
      </p>
    </div>
  );
}
