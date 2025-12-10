import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ConvexClientProvider } from "@/components/providers/convex-provider";

const inter = Inter({
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "Demon",
   description: "The workspace custom for my own desired",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en" suppressHydrationWarning>
         <body
            className={`${inter.className} h-full antialiased`}
         >
            <ConvexClientProvider>
               <ThemeProvider
                  attribute="class"
                  defaultTheme="system"
                  enableSystem
                  disableTransitionOnChange
                  storageKey="demon-theme">
                  {children}
               </ThemeProvider>
            </ConvexClientProvider>

         </body>
      </html>
   );
}
