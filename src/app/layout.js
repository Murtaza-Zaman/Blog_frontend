import { Geist } from "next/font/google";
import "./globals.css";
import { lora, dmSans } from "@/shared/lib/fonts";
import Toast from "@/shared/components/ui/Toast";

const kumbhSans = Geist({
  subsets: ["latin"],
  variable: "--font-kumbh-sans",
});

// importing shared layout components but from index.js to avoid circular imports
import { Navbar, Footer } from "./shared/layout";  

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full ${lora.variable} ${dmSans.variable}`} suppressHydrationWarning>

      <body className={`min-h-screen flex flex-col ${kumbhSans.variable} font-sans bg-zinc-50`}>
        <Navbar />
        
        {/* flex 1 means that  */}
        <main className="flex-1"> 
          {children}
        </main>

        <Footer />
        <Toast />
      </body>
    </html>
  );
}
