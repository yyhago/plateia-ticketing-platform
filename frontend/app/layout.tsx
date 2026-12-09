import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Navbar from "./components/navbar/navbar";
import icon from "../assets/images/icon.png";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Plateia Ticketing | Ingressos é aqui!",
  description: "Encontre e compre ingressos para shows, festas e eventos perto de você.",
  icons: { icon: icon.src },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip" suppressHydrationWarning>
        <Navbar />
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-6">{children}</main>
      </body>
    </html>
  );
}
