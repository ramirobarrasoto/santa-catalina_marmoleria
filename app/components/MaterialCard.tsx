"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

interface MaterialCardProps {
    name: string
    type: string
    price: string
    color: string
    delay?: number
}

export default function MaterialCard({ name, type, price, color, delay = 0 }: MaterialCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="group cursor-pointer"
        >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-stone-800">
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${color} opacity-80 group-hover:scale-110 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/marble.png')]" />

                <div className="absolute top-4 left-4">
                    <span className="bg-stone-950/80 backdrop-blur text-stone-300 px-3 py-1 rounded-full text-xs font-medium">
                        {type}
                    </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <p className="text-amber-400 font-medium text-sm">{price}</p>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white/20 backdrop-blur p-2 rounded-full">
                        <ArrowUpRight size={20} className="text-white" />
                    </div>
                </div>
            </div>

            <h4 className="text-white font-serif text-xl group-hover:text-amber-500 transition-colors">
                {name}
            </h4>
            <p className="text-stone-500 text-sm mt-1">Disponible en stock</p>
        </motion.div>
    )
}