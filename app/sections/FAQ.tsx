"use client"

import { motion } from "framer-motion"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "¿Cuánto tiempo tarda la fabricación e instalación?",
        answer: "El tiempo promedio es de 15 días hábiles desde la aprobación del presupuesto. Esto incluye la medición, fabricación en nuestra planta y la instalación final en tu domicilio.",
    },
    {
        question: "¿Cómo se realiza el presupuesto?",
        answer: "Podés visitar nuestra planta en Valle Hermoso para ver los materiales o enviarnos las medidas por WhatsApp. Realizamos visitas de medición sin cargo en Córdoba capital y alrededores.",
    },
    {
        question: "¿Qué garantía tienen los trabajos?",
        answer: "Ofrecemos garantía de por vida en el sellado de las juntas y 5 años en la estructura. Todos nuestros materiales son de primera calidad con certificación.",
    },
    {
        question: "¿Trabajan con materiales importados?",
        answer: "Sí, contamos con mármol de Italia, granito de Brasil y cuarzo Silestone importado. También trabajamos materiales nacionales de excelente calidad a menor costo.",
    },
    {
        question: "¿Realizan trabajos fuera de Córdoba?",
        answer: "Principalmente trabajamos en Córdoba capital y zonas cercanas (Valle de Punilla, Calamuchita, Sierras Chicas). Para proyectos grandes podemos evaluar otras zonas.",
    },
    {
        question: "¿Qué formas de pago aceptan?",
        answer: "Aceptamos efectivo, transferencia bancaria, tarjetas de crédito (hasta 6 cuotas sin interés) y cheques. Para proyectos grandes ofrecemos facilidades de pago.",
    },
]

export default function FAQ() {
    return (
        <section id="faq" className="py-24 bg-stone-950">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                        Preguntas Frecuentes
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white">
                        Resolvemos tus dudas
                    </h3>
                </motion.div>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <AccordionItem value={`item-${idx}`}>
                                <AccordionTrigger className="text-left text-white hover:text-amber-500 text-lg">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-stone-400 leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        </motion.div>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}