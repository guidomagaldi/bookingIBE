import type { Metadata } from "next";
import { Inter, Lexend, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vuelos y Pasajes en Avión Baratos | Flyware Chile",
  description:
    "Encuentra vuelos baratos y pasajes en avión a destinos nacionales e internacionales. Compara precios, encuentra ofertas exclusivas y reserva con Flyware. ¡Ahorra ahora!",
  themeColor: "#0118D8",
  icons: {
    icon: "/images/flyware/fav-1-300.png",
    apple: "/images/flyware/fav-1-150.png",
  },
  openGraph: {
    title: "Flyware – Vuela SMART, Vuela a tu manera",
    description:
      "Encuentra vuelos baratos y pasajes en avión a destinos nacionales e internacionales. Compara precios, encuentra ofertas exclusivas y reserva con Flyware.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-cl"
      className={`${inter.variable} ${lexend.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F2F2F2] text-[#111111] font-light">{children}</body>
    </html>
  );
}
