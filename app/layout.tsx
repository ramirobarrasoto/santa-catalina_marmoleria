import type { Metadata } from "next"
import "./globals.css"
import { Playfair_Display, Inter } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "Marmolería Santa Catalina | Mesadas de Granito, Mármol y Cuarzo en Córdoba",
  description: "Más de 30 años de experiencia en mesadas de cocina y baño. Planta fabril en Valle Hermoso. Granito, mármol, cuarzo y silestone. Cotización en 24hs.",
  keywords: "marmolería, mesadas de cocina, granito, mármol, cuarzo, silestone, Córdoba, Valle Hermoso",
  authors: [{ name: "Marmolería Santa Catalina" }],
  openGraph: {
    title: "Marmolería Santa Catalina",
    description: "Mesadas de granito, mármol y cuarzo en Córdoba. Planta fabril propia.",
    type: "website",
    locale: "es_AR",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} bg-stone-950 text-stone-300 antialiased font-sans`}>
        {children}
      </body>
    </html>
  )
}
