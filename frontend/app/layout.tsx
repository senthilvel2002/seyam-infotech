import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Seyam Infotech | AI-Powered ERP Software Solutions",
  description:
    "Seyam Infotech delivers next-generation AI-powered ERP software to automate your business operations — Finance, CRM, HCM, Supply Chain, Manufacturing and more.",
  keywords:
    "ERP software, AI ERP, cloud ERP, CRM, HCM, supply chain, financial management, Seyam Infotech",
  openGraph: {
    title: "Seyam Infotech | AI-Powered ERP Software Solutions",
    description:
      "Next-generation AI-powered ERP software for every business — automate, accelerate, and innovate.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
