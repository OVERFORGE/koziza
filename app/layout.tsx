import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";
import { MainLayout } from "@/components/MainLayout";

export const metadata: Metadata = {
  title: "Koziza | Digital & Traditional Artist",
  description: "Cute, earthy things for cozy souls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en">
      <body
        className="antialiased text-stone-700 bg-stone-50"
      >
        <ToastProvider>
          <AppContextProvider>
            <MainLayout>
              {children}
            </MainLayout>
          </AppContextProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
