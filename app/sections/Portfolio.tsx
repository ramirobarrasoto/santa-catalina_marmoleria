"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const categories = ["Todos", "Cocinas", "Baños", "Escaleras", "Mesas"]

const projects = [
    { id: 1, category: "Cocinas", title: "Cocina Moderna Calacatta", location: "Valle Escondido" },
    { id: 2, category: "Baños", title: "Baño Principal Negro Brasil", location: "Córdoba Capital" },
    { id: 3, category: "Cocinas", title: "Isla Central Granito Gris", location: "La Calera" },
    { id: 4, category: "Escaleras", title: "Escalera Volada Mármol", location: "Villa Allende" },
    { id: 5, category: "Mesas", title: "Mesa Comedor Silestone", location: "Río Ceballos" },
    { id: 6, category: "Baños", title: "Vanitory Doble Cuarzo", location: "Unquillo" },
]

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("Todos")

    const filteredProjects = activeCategory === "Todos"
        ? projects
        : projects.filter(p => p.category === activeCategory)

    return (
        <section id="portfolio" className="py-24 bg-stone-950">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                        Proyectos
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-8">
                        Trabajos realizados
                    </h3>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                        ? "bg-amber-600 text-white"
                                        : "bg-stone-800 text-stone-400 hover:bg-stone-700"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-stone-700 via-stone-600 to-stone-800" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80')] bg-cover bg-center opacity-60 group-hover:scale-110 transition-transform duration-700" />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <span className="text-amber-500 text-xs uppercase tracking-wider font-medium">
                                    {project.category}
                                </span>
                                <h4 className="text-white font-serif text-xl mt-1 group-hover:text-amber-500 transition-colors">
                                    {project.title}
                                </h4>
                                <p className="text-stone-400 text-sm mt-1">{project.location}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}