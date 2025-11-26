import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barbearia dos Hermanos",
  description: "Sistema de agendamento para barbearia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}