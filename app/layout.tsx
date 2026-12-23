import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

import { Header } from "@/components/common/header";

import "./globals.css";
import { Footer } from "@/components/common/footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Mohamadou Bassirou | Municipales 2027 à Ngaoundéré 3e",
    template: "%s | Mohamadou Bassirou, Ngaoundéré 3e",
  },
  description:
    "Découvrez le bilan et le programme de Mohamadou Bassirou, maire de Ngaoundéré 3e, pour les élections municipales du 7 février 2027.",
  openGraph: {
    type: "website",
    locale: "fr_CM",
    siteName: "Mohamadou Bassirou, Ngaoundéré 3e",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        {children}
        <Footer/>
      </body>
    </html>
  );
}