import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { AuthProvider } from "@/components/AuthProvider";
import ProtectedRoute from "@/components/ProtectedRoute";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Waseem Family",
  description: "A private family archive for memories and milestones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable}`}>
        <AuthProvider>
          <ProtectedRoute>
            <Header />
            <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', width: '100%' }}>
              {children}
            </main>
          </ProtectedRoute>
        </AuthProvider>
      </body>
    </html>
  );
}
