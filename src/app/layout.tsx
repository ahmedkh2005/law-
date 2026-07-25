import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { DarkModeProvider } from "@/context/DarkModeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "فاطمة الخالدي | Fatema AL_Khalidy",
  description: "تمثيل قانوني. الثقة، والنجاح في القضايا المدنية والجنائية والشركات والتحكيم الدولي.",
  metadataBase: new URL("https://aldeen-lawfirm.com"),
  openGraph: {
    title: "فاطمة الخالدي | Fatema AL_Khalidy",
    description: "نقدم استشارات قانونية متطورة.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "ar_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "فاطمة الخالدي | Fatema AL_Khalidy",
    description: "استشارات قانونية متطورة.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /*
     * suppressHydrationWarning is required because DarkModeProvider
     * dynamically adds/removes the "dark" class on the <html> element client-side,
     * which would otherwise cause a hydration mismatch warning.
     */
    <html
      lang="ar"
      dir="rtl"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col transition-colors duration-500"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <DarkModeProvider>
            <AuthProvider>
              <Navbar />
              <main className="flex-grow flex flex-col pt-16" id="main-content">
                {children}
              </main>
              <Footer />
              <FloatingContact />
            </AuthProvider>
          </DarkModeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
