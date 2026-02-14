"use client"

import { motion } from "framer-motion"
import { ArrowRight, Award, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <section className="relative min-h-screen bg-stone-950 overflow-hidden flex items-center">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-950" />
                <div className="absolute inset-0 bg-marble-pattern opacity-50" />
                <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-gradient-radial from-amber-900/20 via-transparent to-transparent blur-3xl" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-stone-800/30 via-transparent to-transparent blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 bg-stone-800/50 border border-stone-700 rounded-full px-4 py-2 mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                            <span className="text-stone-300 text-sm">Planta Fabril en Valle Hermoso</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] mb-6">
                            La naturaleza <br />
                            <span className="text-gradient">esculpida</span> <br />
                            para tu hogar
                        </h1>

                        <p className="text-stone-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                            Más de 30 años transformando mármol, granito y cuarzo en superficies que
                            definen espacios únicos. Desde la cantera hasta tu cocina.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button size="lg" className="gap-2 text-lg" asChild>
                                <a href="https://wa.me/5493543540831?text=Hola,%20quiero%20cotizar%20mi%20mesada">
                                    Cotizá en 24hs
                                    <ArrowRight size={20} />
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <a href="#portfolio">Ver proyectos</a>
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-3 text-stone-400">
                                <Award className="text-amber-500" size={24} />
                                <span className="text-sm">Garantía de<br />por vida</span>
                            </div>
                            <div className="flex items-center gap-3 text-stone-400">
                                <Clock className="text-amber-500" size={24} />
                                <span className="text-sm">Entrega en<br />15 días</span>
                            </div>
                            <div className="flex items-center gap-3 text-stone-400">
                                <MapPin className="text-amber-500" size={24} />
                                <span className="text-sm">Córdoba y<br />alrededores</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hidden lg:block relative"
                    >
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Rotating Circles */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border border-stone-700/30 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 border border-amber-900/20 rounded-full"
                            />

                            {/* Main Image */}
                            <div className="absolute inset-8 rounded-2xl overflow-hidden shadow-2xl bg-stone-800">
                                <div className="w-full h-full relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-stone-300 via-stone-400 to-stone-500" />
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80')] bg-cover bg-center" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <p className="text-white font-serif text-2xl">Cocina en Calacatta</p>
                                        <p className="text-stone-300 text-sm">Proyecto reciente • Valle Escondido</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -right-4 top-1/4 glass p-4 rounded-xl shadow-xl"
                            >
                                <p className="text-amber-500 font-bold text-2xl">+500</p>
                                <p className="text-stone-400 text-xs">Proyectos<br />entregados</p>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -left-4 bottom-1/4 glass p-4 rounded-xl shadow-xl"
                            >
                                <p className="text-amber-500 font-bold text-2xl">30+</p>
                                <p className="text-stone-400 text-xs">Años de<br />experiencia</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-500"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-stone-600 rounded-full flex justify-center p-2">
                    <motion.div
                        className="w-1 h-2 bg-amber-500 rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    )
}