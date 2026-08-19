import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import ClientProviders from "./ClientProviders";
import "react-toastify/dist/ReactToastify.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Template App Const",
  description: "Next.js app with Public Sans font, Tailwind CSS and Material-UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${publicSans.variable} antialiased`}
        suppressHydrationWarning
      >
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
