"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
    {
        id: 1,
        name: "María González",
        role: "Casa en Valle Escondido",
        content: "Excelente atención y calidad. La mesada de mármol quedó perfecta, superó nuestras expectativas. El equipo muy profesional en la instalación.",
        rating: 5,
    },
    {
        id: 2,
        name: "Carlos Rodríguez",
        role: "Departamento en Nueva Córdoba",
        content: "Segunda vez que trabajo con ellos. Puntualidad y precio justo. Recomiendo ampliamente para proyectos de cocina moderna.",
        rating: 5,
    },
    {
        id: 3,
        name: "Laura Martínez",
        role: "Casa en Villa Allende",
        content: "Nos guiaron en la selección del material perfecto para nuestro baño. El resultado es espectacular, muy contentos con la elección.",
        rating: 5,
    },
    {
        id: 4,
        name: "Juan Pérez",
        role: "Local comercial en Córdoba",
        content: "Hicieron la barra de mi restaurante en tiempo récord. Material de primera calidad y acabado impecable.",
        rating: 5,
    },
]

export default function Testimonials() {
    const [emblaRef] = useEmblaCarousel({ loop: true }, [
        Autoplay({ delay: 5000, stopOnInteraction: false })
    ])

    return (
        <section className="py-24 bg-stone-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                        Testimonios
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white">
                        Lo que dicen nuestros clientes
                    </h3>
                </motion.div>

                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-4 first:pl-0"
                            >
                                <div className="glass p-8 rounded-2xl h-full mx-2">
                                    <Quote className="text-amber-600/30 mb-4" size={40} />
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
                                        ))}
                                    </div>
                                    <p className="text-stone-300 mb-6 leading-relaxed">
                                        "{testimonial.content}"
                                    </p>
                                    <div>
                                        <p className="text-white font-medium">{testimonial.name}</p>
                                        <p className="text-stone-500 text-sm">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}