import type { Metadata } from "next";
import "./globals.css";
import ScrollToTop from "../components/scrolltotop";

export const metadata: Metadata = {
  title: "DeGrace — Tsado Mana Paul",
  description:
    "Multidisciplinary creative specialised in Video Editing, Visual Arts & Graphic Design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}
      <ScrollToTop /> 
      </body>
    </html>
  );
}
