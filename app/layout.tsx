import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Inditex Analytics — DW & Forecast",
  description: "Análisis financiero y modelos predictivos para el Grupo Inditex",
    generator: 'Sofia Castellanos Lobo',
    applicationName: 'Inditex Analytics',
    keywords: ['Inditex', 'Data Warehouse', 'Forecast', 'Análisis Financiero', 'Dividendos', 'OLAP', 'Predicción'],
    authors: [{ name: 'Sofia Castellanos Lobo' }],
    colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
