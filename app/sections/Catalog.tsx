"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import MaterialCard from "../components/MaterialCard"

const materials = [
    {
        name: "Granito Negro Brasil",
        type: "Granito Importado",
        price: "desde $45.000/m²",
        color: "from-stone-800 via-stone-900 to-black"
    },
    {
        name: "Mármol Calacatta",
        type: "Mármol Italiano",
        price: "desde $89.000/m²",
        color: "from-stone-100 via-stone-200 to-stone-300"
    },
    {
        name: "Cuarzo Silestone",
        type: "Cuarzo Engineered",
        price: "desde $67.000/m²",
        color: "from-stone-200 via-stone-300 to-stone-400"
    },
    {
        name: "Granito Gris Mara",
        type: "Granito Nacional",
        price: "desde $52.000/m²",
        color: "from-stone-500 via-stone-600 to-stone-700"
    },
    {
        name: "Mármol Carrara",
        type: "Mármol Clásico",
        price: "desde $78.000/m²",
        color: "from-stone-50 via-stone-100 to-stone-200"
    },
    {
        name: "Dekton Aura",
        type: "Porcelánico",
        price: "desde $95.000/m²",
        color: "from-stone-300 via-stone-400 to-stone-500"
    },
    {
        name: "Granito Blanco Dallas",
        type: "Granito Importado",
        price: "desde $58.000/m²",
        color: "from-stone-100 via-stone-50 to-white"
    },
    {
        name: "Cuarzo Caesarstone",
        type: "Cuarzo Premium",
        price: "desde $72.000/m²",
        color: "from-stone-200 via-stone-300 to-stone-200"
    },
]

export default function Catalog() {
    return (
        <section id="catalogo" className="py-24 bg-stone-900">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                            Catálogo
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-white">
                            Materiales disponibles
                        </h3>
                    </div>
                    <motion.a
                        href="https://wa.me/5493543540831?text=Hola,%20quiero%20ver%20el%20catálogo%20completo"
                        className="text-amber-500 hover:text-amber-400 flex items-center gap-2 font-medium"
                        whileHover={{ x: 5 }}
                    >
                        Ver catálogo completo <ArrowRight size={20} />
                    </motion.a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {materials.map((material, idx) => (
                        <MaterialCard
                            key={material.name}
                            {...material}
                            delay={idx * 0.1}
                        />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <p className="text-stone-500 mb-4">
                        ¿No encontrás lo que buscás? Tenemos más de 50 variedades en stock.
                    </p>
                    <a
                        href="https://wa.me/5493543540831?text=Hola,%20quiero%20consultar%20por%20otros%20materiales"
                        className="text-amber-500 hover:text-amber-400 underline underline-offset-4"
                    >
                        Consultar por otros materiales
                    </a>
                </motion.div>
            </div>
        </section>
    )
}