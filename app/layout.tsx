import type { Metadata } from "next";
import { Archivo, Cinzel } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Patriarca Barbearia | Garanta sua melhor versão",
  description:
    "Barbearia em Estância Velha/RS com mais de 8 anos de casa. Degradê, barba, freestyle, corte infantil e agendamento pelo WhatsApp.",
  keywords: [
    "barbearia Estância Velha",
    "degradê",
    "barba",
    "Patriarca Barbearia",
    "agendamento barbearia",
  ],
  openGraph: {
    title: "Patriarca Barbearia",
    description: "Garanta sua melhor versão. Agende seu horário em Estância Velha/RS.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
