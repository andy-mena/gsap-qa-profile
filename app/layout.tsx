import type { Metadata } from "next";
import {
  Archivo_Black,
  Caveat,
  Pixelify_Sans,
  Plus_Jakarta_Sans,
  Space_Mono,
} from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const display = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

const mono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const pixel = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
  weight: ["700"],
});

const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Andy · QA Engineer — Portafolio",
  description:
    "Andy, QA Engineer de automatización y pruebas manuales con conocimientos de desarrollo web. Nicaragua.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${mono.variable} ${pixel.variable} ${hand.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-mono">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
