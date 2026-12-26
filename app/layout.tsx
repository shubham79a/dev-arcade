import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevArcade — Interactive Coding & Interview Prep",
  description:
    "Master programming and interview fundamentals through structured lessons, in-browser web sandboxes, and multi-language code execution.",
};

const clerkAppearance = {
  variables: {
    colorPrimary: "#fbbf24",
    colorPrimaryForeground: "#09090b",
    colorBackground: "#111115",
    colorForeground: "#f4f4f5",
    colorMutedForeground: "#a1a1aa",
    colorInput: "#09090b",
    colorInputForeground: "#f4f4f5",
    colorBorder: "#27272a",
    colorRing: "#fbbf24",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-inter), sans-serif",
  },
  elements: {
    card: "bg-zinc-900/90 border border-zinc-800 shadow-2xl",
    headerTitle: "text-zinc-50 font-bold tracking-tight",
    headerSubtitle: "text-zinc-400",
    socialButtonsBlockButton:
      "border border-zinc-800 bg-zinc-950 text-zinc-100 hover:bg-zinc-800/80 cursor-pointer",
    formFieldInput:
      "bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-amber-400",
    formFieldLabel: "text-zinc-300",
    formButtonPrimary:
      "bg-amber-400 text-zinc-950 font-semibold hover:bg-amber-300 cursor-pointer shadow-none",
    footerActionLink: "text-amber-400 hover:text-amber-300",
    dividerLine: "bg-zinc-800",
    dividerText: "text-zinc-500",
    userButtonPopoverCard: "bg-zinc-900 border border-zinc-800 text-zinc-100",
    userButtonPopoverActionButton:
      "text-zinc-200 hover:bg-zinc-800 cursor-pointer",
    pricingTableCard: "bg-zinc-900/70 border border-zinc-800",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html
        lang="en"
        suppressHydrationWarning
        className={`dark ${inter.variable} ${geistMono.variable}`}
      >
        <body className="antialiased min-h-screen bg-zinc-950 font-sans text-zinc-100">
          <Provider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            {children}
            <Toaster richColors position="bottom-right" />
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
