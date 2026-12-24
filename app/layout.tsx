
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/templates/Header";
import Footer from "@/templates/Footer";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EthiDog | Comprendre, respecter, protéger",
    template: "%s | EthiDog",
  },
  description:
    "EthiDog est une plateforme de sensibilisation au bien-être canin, à l'adoption responsable et à la prévention de la maltraitance animale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geist.className} flex min-h-screen flex-col antialiased`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
