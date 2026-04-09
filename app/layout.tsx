import { Roboto } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import Sidebar from "@/components/Sidebar"

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-sans'
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", roboto.variable)}
    >
      <body className="font-sans">
        <ThemeProvider>
          <div className="flex min-h-screen bg-background">
            <Sidebar />
            <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden">
              <div className="max-w-7xl mx-auto h-full text-foreground">
                {children}
              </div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
