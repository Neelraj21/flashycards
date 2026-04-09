"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  History, 
  Library, 
  Trophy, 
  UserCircle, 
  Menu,
  Sparkles
} from "lucide-react";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: History, label: "History", href: "/history" },
  { icon: Library, label: "My Saved Decks", href: "/decks" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
];

export default function Sidebar() {
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full py-8 px-4 bg-card border-r-2 border-border shadow-sm">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="p-2 bg-primary rounded-xl">
          <Sparkles className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">FlashyCards AI</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button
              variant={pathname === item.href ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-4 h-14 text-base font-semibold border-2 border-transparent transition-all",
                pathname === item.href && "border-primary/20 bg-primary/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      <div className="mt-auto border-t-2 border-border pt-6 px-2">
        <Button variant="ghost" className="w-full justify-start gap-4 h-14 font-bold">
          <UserCircle className="w-6 h-6 text-muted-foreground" />
          <span>My Account</span>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile Trigger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="border-2 rounded-xl bg-card shadow-sm">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
