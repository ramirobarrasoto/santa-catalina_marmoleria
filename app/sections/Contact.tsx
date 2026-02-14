"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Contact() {
    return (
        <section id="contacto" className="py-24 bg-stone-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/10 to-stone-900" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                            Contacto
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            Visitá nuestra planta
                        </h3>
                        <p className="text-stone-400 text-lg mb-8 leading-relaxed">
                            Te esperamos en Valle Hermoso para que veas nuestros materiales y
                            charlemos sobre tu proyecto. También podés escribirnos por WhatsApp
                            para una atención inmediata.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <MapPin className="text-amber-500" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Dirección</h4>
                                    <p className="text-stone-400">Ruta Provincial E-98 (Camino del Cuadrado)</p>
                                    <p className="text-stone-500 text-sm">Valle Hermoso, Córdoba</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Phone className="text-amber-500" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Teléfono</h4>
                                    <p className="text-stone-400">+54 9 3543 54-0831</p>
                                    <p className="text-stone-500 text-sm">WhatsApp disponible</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Clock className="text-amber-500" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Horarios</h4>
                                    <p className="text-stone-400">Lunes a Viernes: 8:00 - 17:00</p>
                                    <p className="text-stone-400">Sábados: 8:00 - 12:00</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Mail className="text-amber-500" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Email</h4>
                                    <p className="text-stone-400">info@marmoleriasantacatalina.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mt-8">
                            <Button size="lg" className="gap-2" asChild>
                                <a href="https://wa.me/5493543540831?text=Hola,%20quiero%20visitar%20la%20planta">
                                    <MessageCircle size={20} />
                                    Agendar visita
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <a href="tel:+5493543540831">Llamar ahora</a>
                            </Button>
                        </div>
                    </motion.div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[500px] rounded-2xl overflow-hidden glass"
                    >
                        <div className="absolute inset-0 bg-stone-800 flex items-center justify-center">
                            <div className="text-center">
                                <MapPin size={48} className="text-amber-600 mx-auto mb-4" />
                                <p className="text-white font-serif text-xl mb-2">Marmolería Santa Catalina</p>
                                <p className="text-stone-400">Valle Hermoso, Córdoba</p>
                                <a
                                    href="https://maps.google.com/?q=Valle+Hermoso+Cordoba"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-amber-500 hover:text-amber-400 underline underline-offset-4 mt-4 inline-block"
                                >
                                    Ver en Google Maps
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}