"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
    { name: "Inicio", href: "#" },
    { name: "Proceso", href: "#proceso" },
    { name: "Catálogo", href: "#catalogo" },
    { name: "Proyectos", href: "#portfolio" },
    { name: "FAQ", href: "#faq" },
    { name: "Contacto", href: "#contacto" },
]

export default function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <motion.nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-stone-950/95 backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-6"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <motion.a
                    href="#"
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.02 }}
                >
                    <img
                        src="/images/logo.png?v=3"
                        alt="Marmolería Santa Catalina"
                        className="h-14 w-auto object-contain"
                    />
                </motion.a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-stone-300 hover:text-amber-500 transition-colors text-sm tracking-wide uppercase font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button asChild className="gap-2">
                        <a href="https://wa.me/5493543540831?text=Hola,%20quiero%20cotizar%20mi%20mesada">
                            <MessageCircle size={18} />
                            Cotizar Ahora
                        </a>
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-white p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-stone-900 border-t border-stone-800 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-stone-300 hover:text-amber-500 py-3 text-lg border-b border-stone-800 last:border-0"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Button asChild className="w-full mt-4 gap-2">
                                <a href="https://wa.me/5493543540831?text=Hola,%20quiero%20cotizar%20mi%20mesada">
                                    <MessageCircle size={20} />
                                    Cotizar Ahora
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}