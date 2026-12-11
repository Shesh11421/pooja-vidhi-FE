import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { CatalogProvider } from "@/context/CatalogContext";
import { PanditsProvider } from "@/context/PanditsContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Pooja Vidhi — Book trusted Pandits",
    template: "%s · Pooja Vidhi",
  },
  description:
    "Discover poojas and book verified pandits near you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased atmosphere">
        <AuthProvider>
          <CatalogProvider>
            <PanditsProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </PanditsProvider>
          </CatalogProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
