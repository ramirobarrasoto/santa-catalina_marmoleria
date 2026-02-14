"use client"

import { motion } from "framer-motion"
import { ChevronRight, Gem, Ruler, Cog, Sparkles } from "lucide-react"

const steps = [
    {
        num: "01",
        title: "Selección",
        desc: "Visitá nuestra planta en Valle Hermoso y elegí tu material entre más de 50 variedades nacionales e importadas.",
        icon: Gem,
    },
    {
        num: "02",
        title: "Medición",
        desc: "Nuestros técnicos toman medidas exactas en tu domicilio sin costo. Precisión milimétrica garantizada.",
        icon: Ruler,
    },
    {
        num: "03",
        title: "Fabricación",
        desc: "Corte digital CNC y acabado artesanal en nuestra planta propia. Control de calidad en cada etapa.",
        icon: Cog,
    },
    {
        num: "04",
        title: "Instalación",
        desc: "Colocación profesional con garantía de sellado y terminación. Tu cocina lista para usar.",
        icon: Sparkles,
    },
]

export default function Process() {
    return (
        <section id="proceso" className="py-24 bg-stone-950 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                        Nuestro Proceso
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white">
                        De la cantera a tu cocina
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.num}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative group"
                        >
                            <div className="text-7xl font-serif text-stone-800/50 absolute -top-6 -left-2 select-none group-hover:text-amber-900/20 transition-colors">
                                {step.num}
                            </div>
                            <div className="relative glass p-8 rounded-2xl hover:border-amber-600/50 transition-all hover:-translate-y-2 h-full">
                                <div className="w-14 h-14 bg-amber-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-600/20 transition-colors">
                                    <step.icon className="text-amber-500" size={28} />
                                </div>
                                <h4 className="text-xl font-serif text-white mb-3">{step.title}</h4>
                                <p className="text-stone-400 leading-relaxed text-sm">{step.desc}</p>
                            </div>
                            {idx < 3 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 text-stone-700">
                                    <ChevronRight size={24} />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}